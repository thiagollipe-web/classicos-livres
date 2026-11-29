"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Book } from "@/data/types";
import { catalog } from "@/data/catalog";
import { addListened, getDownload, getProgress, patchProgress } from "@/lib/store";
import { withBase } from "@/lib/site";

type Mode = "mp3" | "speech";
type Ctx = {
  book: Book | null; playing: boolean; pos: number; dur: number; rate: number; mode: Mode; block: number;
  next: Book | null; sleepLeft: number | null;
  play: (b: Book, opts?: { block?: number; mode?: Mode }) => Promise<void>;
  toggle: () => void; seek: (s: number) => void; skip: (d: number) => void;
  setRate: (r: number) => void; setSleep: (min: number | "end" | null) => void; sleepEnd: boolean;
};
const PlayerCtx = createContext<Ctx | null>(null);
export const usePlayer = () => {
  const c = useContext(PlayerCtx);
  if (!c) throw new Error("usePlayer fora do PlayerProvider");
  return c;
};

const words = (t: string) => t.split(/\s+/).length;
const WPS = 2.5; // palavras por segundo na voz do aparelho em 1x
const blockStarts = (b: Book) => { let a = 0; return b.summary.map((s) => { const r = a; a += words(s.text) + 10; return r; }); };

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const blobUrl = useRef<string | null>(null);
  const sleepTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sleepTick = useRef<ReturnType<typeof setInterval> | null>(null);
  const [book, setBook] = useState<Book | null>(null);
  const [mode, setMode] = useState<Mode>("mp3");
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [dur, setDur] = useState(0);
  const [rate, setRateState] = useState(1);
  const [block, setBlock] = useState(0);
  const [sleepLeft, setSleepLeft] = useState<number | null>(null);
  const [sleepEnd, setSleepEnd] = useState(false);
  const speechIdx = useRef(0);
  const rateRef = useRef(1);
  const sleepEndRef = useRef(false);

  const next = useMemo(() => {
    if (!book) return null;
    return catalog[(catalog.findIndex((b) => b.slug === book.slug) + 1) % catalog.length];
  }, [book]);

  const stopSpeech = () => typeof speechSynthesis !== "undefined" && speechSynthesis.cancel();

  const speakFrom = useCallback((b: Book, i: number) => {
    stopSpeech();
    if (i >= b.summary.length) { setPlaying(false); return; }
    speechIdx.current = i;
    setBlock(i);
    const u = new SpeechSynthesisUtterance(`${b.summary[i].title}. ${b.summary[i].text}`);
    u.lang = "pt-BR";
    u.rate = rateRef.current;
    const voice = speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("pt-br"));
    if (voice) u.voice = voice;
    u.onend = () => {
      if (sleepEndRef.current) { sleepEndRef.current = false; setSleepEnd(false); setPlaying(false); return; }
      speakFrom(b, i + 1);
    };
    speechSynthesis.speak(u);
    setPlaying(true);
  }, []);

  const clearSleep = () => {
    if (sleepTimer.current) clearTimeout(sleepTimer.current);
    if (sleepTick.current) clearInterval(sleepTick.current);
    sleepTimer.current = sleepTick.current = null;
    setSleepLeft(null);
  };

  const pause = useCallback(() => {
    audio.current?.pause();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    setPlaying(false);
  }, []);

  const play: Ctx["play"] = useCallback(async (b, opts) => {
    const a = audio.current!;
    stopSpeech();
    a.pause();
    const useMp3 = !!b.audio.summaryMp3Url && opts?.mode !== "speech";
    setBook(b);
    setMode(useMp3 ? "mp3" : "speech");
    const prog = await getProgress(b.slug);
    if (useMp3) {
      if (blobUrl.current) URL.revokeObjectURL(blobUrl.current);
      const dl = await getDownload(b.slug);
      blobUrl.current = dl?.mp3 ? URL.createObjectURL(dl.mp3) : null;
      a.src = blobUrl.current ?? b.audio.summaryMp3Url!;
      const starts = blockStarts(b);
      const total = starts[starts.length - 1] + words(b.summary[b.summary.length - 1].text);
      const startAt = opts?.block != null ? (starts[opts.block] / total) * b.audio.durationSeconds : prog.audioPos;
      a.playbackRate = rateRef.current;
      a.onloadedmetadata = () => { setDur(a.duration); a.currentTime = startAt; };
      await a.play().catch(() => setPlaying(false));
    } else {
      setDur(b.audio.durationSeconds);
      speakFrom(b, opts?.block ?? (Math.floor((prog.audioPos / b.audio.durationSeconds) * b.summary.length) || 0));
    }
  }, [speakFrom]);

  const toggle = () => {
    if (!book) return;
    if (playing) return pause();
    if (mode === "mp3") audio.current?.play();
    else speakFrom(book, speechIdx.current);
    setPlaying(true);
  };

  const seek = (s: number) => {
    if (!book) return;
    if (mode === "mp3" && audio.current) audio.current.currentTime = s;
    else speakFrom(book, Math.min(book.summary.length - 1, Math.floor((s / Math.max(1, dur)) * book.summary.length)));
  };
  const skip = (d: number) => {
    if (!book) return;
    if (mode === "mp3") seek(Math.max(0, Math.min(dur, pos + d)));
    else speakFrom(book, Math.max(0, speechIdx.current + (d > 0 ? 1 : -1))); // voz do aparelho: pula de bloco
  };
  const setRate = (r: number) => {
    rateRef.current = r; setRateState(r);
    if (audio.current) audio.current.playbackRate = r;
    if (mode === "speech" && book && playing) speakFrom(book, speechIdx.current);
  };
  const setSleep = (m: number | "end" | null) => {
    clearSleep(); sleepEndRef.current = false; setSleepEnd(false);
    if (m === null) return;
    if (m === "end") { sleepEndRef.current = true; setSleepEnd(true); return; }
    const end = Date.now() + m * 60000;
    setSleepLeft(m * 60);
    sleepTick.current = setInterval(() => setSleepLeft(Math.max(0, Math.round((end - Date.now()) / 1000))), 1000);
    sleepTimer.current = setTimeout(() => { pause(); clearSleep(); }, m * 60000);
  };

  // eventos do <audio>: posição, fim, estatística, progresso salvo
  useEffect(() => {
    const a = audio.current!;
    let last = 0;
    const onTime = () => {
      setPos(a.currentTime);
      const now = Math.floor(a.currentTime);
      if (book && now - last >= 5) { addListened(now - last > 0 ? 5 : 0); patchProgress(book.slug, { audioPos: a.currentTime }); last = now; }
    };
    const onEnd = () => {
      setPlaying(false);
      if (book) patchProgress(book.slug, { audioPos: 0, done: true });
      if (sleepEndRef.current) { sleepEndRef.current = false; setSleepEnd(false); }
    };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("ended", onEnd);
    a.addEventListener("play", () => setPlaying(true));
    a.addEventListener("pause", () => setPlaying(false));
    return () => { a.removeEventListener("timeupdate", onTime); a.removeEventListener("ended", onEnd); };
  }, [book]);

  // posição aproximada na voz do aparelho (por bloco)
  useEffect(() => {
    if (mode !== "speech" || !book) return;
    const starts = blockStarts(book);
    setPos(starts[block] / WPS / rate);
    patchProgress(book.slug, { audioPos: (block / book.summary.length) * book.audio.durationSeconds });
  }, [block, mode, book, rate]);

  // Media Session
  useEffect(() => {
    if (!book || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: book.title, artist: book.author, album: "Clássicos Livres",
      artwork: [{ src: withBase("/icons/icon-512.png"), sizes: "512x512", type: "image/png" }],
    });
    navigator.mediaSession.playbackState = playing ? "playing" : "paused";
    const h = navigator.mediaSession;
    h.setActionHandler("play", () => toggle());
    h.setActionHandler("pause", () => pause());
    h.setActionHandler("seekbackward", () => skip(-15));
    h.setActionHandler("seekforward", () => skip(15));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book, playing, mode, pos]);

  const value: Ctx = { book, playing, pos, dur, rate, mode, block, next, sleepLeft, sleepEnd, play, toggle, seek, skip, setRate, setSleep };
  return (
    <PlayerCtx.Provider value={value}>
      {children}
      <audio ref={audio} preload="metadata" />
    </PlayerCtx.Provider>
  );
}
