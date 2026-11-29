"use client";
import { useAuth } from "./AuthProvider";

export function AuthButton() {
  const { user, loading, openAuth, signOut } = useAuth();

  if (loading) {
    return <span className="py-2 text-sm text-muted">…</span>;
  }
  if (!user) {
    return (
      <button
        onClick={openAuth}
        className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
      >
        Entrar
      </button>
    );
  }
  const initial = user.email.charAt(0).toUpperCase();
  return (
    <span className="flex items-center gap-2">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full bg-brand font-serif font-bold text-white"
        title={user.email}
        aria-label={`Conta de ${user.email}`}
      >
        {initial}
      </span>
      <button onClick={signOut} className="py-2 text-sm underline-offset-8 hover:text-brand hover:underline">
        Sair
      </button>
    </span>
  );
}
