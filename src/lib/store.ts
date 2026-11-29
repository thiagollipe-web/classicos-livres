"use client";
import { get, set, del, keys, update } from "idb-keyval";

export type Progress = { audioPos: number; readBlocks: string[]; done: boolean; updatedAt: number };
export type Download = { slug: string; title: string; mp3?: Blob; bytes: number; savedAt: number };

const EMPTY: Progress = { audioPos: 0, readBlocks: [], done: false, updatedAt: 0 };

export const getProgress = async (slug: string): Promise<Progress> => (await get<Progress>(`p:${slug}`)) ?? EMPTY;

export const patchProgress = (slug: string, patch: Partial<Progress>) =>
  update<Progress>(`p:${slug}`, (old) => ({ ...(old ?? EMPTY), ...patch, updatedAt: Date.now() }));

export const allProgress = async (): Promise<Record<string, Progress>> => {
  const out: Record<string, Progress> = {};
  for (const k of await keys()) if (typeof k === "string" && k.startsWith("p:")) out[k.slice(2)] = (await get<Progress>(k))!;
  return out;
};

export const getFavorites = async (): Promise<string[]> => (await get<string[]>("favs")) ?? [];
export const toggleFavorite = async (slug: string): Promise<string[]> => {
  const cur = await getFavorites();
  const next = cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug];
  await set("favs", next);
  return next;
};

export const saveDownload = (d: Omit<Download, "savedAt"> & { savedAt?: number }) =>
  set(`d:${d.slug}`, { ...d, savedAt: d.savedAt ?? Date.now() });
export const getDownload = (slug: string) => get<Download>(`d:${slug}`);
export const removeDownload = (slug: string) => del(`d:${slug}`);
export const listDownloads = async (): Promise<Download[]> => {
  const out: Download[] = [];
  for (const k of await keys()) if (typeof k === "string" && k.startsWith("d:")) out.push((await get<Download>(k))!);
  return out;
};

// Estatísticas: segundos ouvidos por dia (YYYY-MM-DD)
const day = () => new Date().toISOString().slice(0, 10);
export const addListened = (seconds: number) =>
  update<Record<string, number>>("listened", (o) => ({ ...(o ?? {}), [day()]: ((o ?? {})[day()] ?? 0) + seconds }));
export const getListened = async () => (await get<Record<string, number>>("listened")) ?? {};
