export const fmtTime = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0;
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};
export const fmtBytes = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`);

export function streakDays(listened: Record<string, number>): number {
  const d = new Date();
  if (!listened[d.toISOString().slice(0, 10)]) d.setDate(d.getDate() - 1); // hoje ainda pode contar
  let n = 0;
  while (listened[d.toISOString().slice(0, 10)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
