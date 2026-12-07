/**
 * Calcula meses completos y días restantes entre `now` y `target`.
 * Réplica de la lógica del mockup original; nunca devuelve negativos.
 */
export function countdownTo(target: Date, now: Date): { months: number; days: number } {
  if (now >= target) return { months: 0, days: 0 };
  let months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth());
  let anchor = new Date(now.getFullYear(), now.getMonth() + months, now.getDate());
  if (anchor > target) {
    months -= 1;
    anchor = new Date(now.getFullYear(), now.getMonth() + months, now.getDate());
  }
  const days = Math.max(0, Math.round((target.getTime() - anchor.getTime()) / 86400000));
  return { months: Math.max(0, months), days };
}
