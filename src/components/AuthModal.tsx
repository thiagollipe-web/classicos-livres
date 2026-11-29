"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  signUpEmail,
  confirmEmail,
  resendCode,
  signInEmail,
  startResetPassword,
  finishResetPassword,
} from "@/lib/auth";
import { AUTH_CONFIGURED } from "@/lib/auth-config";

type Mode = "login" | "signup" | "verify" | "forgot" | "reset";

const input = "w-full rounded-full border border-line bg-card px-4 py-3";
const primary = "w-full rounded-full bg-accent px-5 py-3 font-medium text-white transition hover:opacity-90 disabled:opacity-50";
const ghost = "w-full rounded-full border border-line px-5 py-3 text-sm transition hover:border-accent hover:text-accent";

export function AuthModal({ onClose, onDone }: { onClose: () => void; onDone: () => Promise<void> }) {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [code, setCode] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  if (!AUTH_CONFIGURED) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" role="dialog" aria-modal="true" aria-label="Entrar">
        <div className="w-full max-w-md rounded-3xl bg-card p-6 shadow-xl">
          <h2 className="font-serif text-2xl font-bold">Conta em breve</h2>
          <p className="mt-2 text-muted">O cadastro por e-mail ainda está sendo ativado. Volte em breve.</p>
          <button className={ghost + " mt-5"} onClick={onClose}>Fechar</button>
        </div>
      </div>
    );
  }

  function resetMessages() {
    setError("");
    setInfo("");
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    resetMessages();
    const mail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      setError("Digite um e-mail válido.");
      return;
    }
    setBusy(true);
    try {
      if (mode === "login") {
        await signInEmail(mail, password);
        await onDone();
      } else if (mode === "signup") {
        if (password.length < 8) {
          setError("A senha precisa ter ao menos 8 caracteres.");
          return;
        }
        if (password !== password2) {
          setError("As senhas não são iguais.");
          return;
        }
        if (!consent) {
          setError("Para criar a conta, confirme que leu a Política de Privacidade.");
          return;
        }
        await signUpEmail(mail, password);
        setInfo("Enviamos um código de 6 dígitos para o seu e-mail.");
        setMode("verify");
      } else if (mode === "verify") {
        await confirmEmail(mail, code.trim());
        await onDone();
      } else if (mode === "forgot") {
        await startResetPassword(mail);
        setInfo("Enviamos um código de 6 dígitos para o seu e-mail.");
        setMode("reset");
      } else if (mode === "reset") {
        if (password.length < 8) {
          setError("A nova senha precisa ter ao menos 8 caracteres.");
          return;
        }
        await finishResetPassword(mail, code.trim(), password);
        setInfo("Senha alterada. Entre com a nova senha.");
        setPassword("");
        setMode("login");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Algo deu errado. Tente de novo.";
      setError(msg);
      // conta criada mas e-mail ainda não confirmado -> ir para a verificação
      if (msg.startsWith("Confirme seu e-mail")) {
        try {
          await resendCode(mail);
        } catch {
          /* o código anterior pode ainda valer */
        }
        setMode("verify");
      }
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    resetMessages();
    setBusy(true);
    try {
      await resendCode(email.trim().toLowerCase());
      setInfo("Enviamos um novo código para o seu e-mail.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível reenviar o código.");
    } finally {
      setBusy(false);
    }
  }

  const titles: Record<Mode, string> = {
    login: "Entrar",
    signup: "Criar conta gratuita",
    verify: "Confirme seu e-mail",
    forgot: "Esqueci a senha",
    reset: "Criar nova senha",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" role="dialog" aria-modal="true" aria-label={titles[mode]}>
      <div className="w-full max-w-md rounded-3xl bg-card p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold">{titles[mode]}</h2>
            {mode === "signup" && (
              <p className="mt-1 text-sm text-muted">A conta é grátis e libera os downloads em PDF, EPUB e TXT e o modo offline.</p>
            )}
            {mode === "verify" && (
              <p className="mt-1 text-sm text-muted">Digite o código de 6 dígitos enviado para <strong>{email.trim().toLowerCase()}</strong>.</p>
            )}
          </div>
          <button onClick={onClose} aria-label="Fechar" className="rounded-full border border-line px-3 py-1 text-sm">✕</button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-3">
          {(mode === "login" || mode === "signup" || mode === "forgot") && (
            <label className="block">
              <span className="text-sm font-medium">E-mail</span>
              <input className={input + " mt-1"} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
          )}
          {(mode === "login" || mode === "signup") && (
            <label className="block">
              <span className="text-sm font-medium">Senha</span>
              <input className={input + " mt-1"} type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
              {mode === "signup" && (
                <span className="mt-1 block text-xs text-muted">Mínimo 8 caracteres, com maiúscula, minúscula, número e caractere especial.</span>
              )}
            </label>
          )}
          {mode === "signup" && (
            <>
              <label className="block">
                <span className="text-sm font-medium">Repita a senha</span>
                <input className={input + " mt-1"} type="password" autoComplete="new-password" value={password2} onChange={(e) => setPassword2(e.target.value)} required minLength={8} />
              </label>
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="mt-1" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>
                  Li e concordo com a <Link href="/privacidade" className="underline" onClick={onClose}>Política de Privacidade</Link> e
                  autorizo o uso do meu e-mail para criar e manter minha conta.
                </span>
              </label>
            </>
          )}
          {(mode === "verify" || mode === "reset") && (
            <label className="block">
              <span className="text-sm font-medium">Código de 6 dígitos</span>
              <input className={input + " mt-1"} type="text" inputMode="numeric" autoComplete="one-time-code" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} required minLength={6} maxLength={6} />
            </label>
          )}
          {mode === "reset" && (
            <label className="block">
              <span className="text-sm font-medium">Nova senha</span>
              <input className={input + " mt-1"} type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
            </label>
          )}

          {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
          {info && <p className="text-sm text-brand" role="status">{info}</p>}

          <button className={primary} type="submit" disabled={busy}>
            {busy
              ? "Aguarde…"
              : mode === "login"
                ? "Entrar"
                : mode === "signup"
                  ? "Criar minha conta"
                  : mode === "verify"
                    ? "Confirmar e entrar"
                    : mode === "forgot"
                      ? "Enviar código"
                      : "Salvar nova senha"}
          </button>
        </form>

        <div className="mt-4 space-y-2 text-center text-sm">
          {mode === "login" && (
            <>
              <p><button className="underline" onClick={() => { resetMessages(); setMode("forgot"); }}>Esqueci a senha</button></p>
              <p>Não tem conta? <button className="underline" onClick={() => { resetMessages(); setMode("signup"); }}>Criar conta gratuita</button></p>
            </>
          )}
          {mode === "signup" && (
            <p>Já tem conta? <button className="underline" onClick={() => { resetMessages(); setMode("login"); }}>Entrar</button></p>
          )}
          {mode === "verify" && (
            <p>Não chegou? <button className="underline" onClick={resend} disabled={busy}>Enviar um novo código</button></p>
          )}
          {mode === "forgot" && (
            <p><button className="underline" onClick={() => { resetMessages(); setMode("login"); }}>Voltar para o login</button></p>
          )}
          {mode === "reset" && (
            <p><button className="underline" onClick={() => { resetMessages(); setMode("login"); }}>Voltar para o login</button></p>
          )}
        </div>
      </div>
    </div>
  );
}
