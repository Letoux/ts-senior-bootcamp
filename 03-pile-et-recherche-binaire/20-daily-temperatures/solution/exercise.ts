// 20 — Daily Temperatures : solution type.
export function dailyTemperatures(temps: number[]): number[] {
  const out = new Array<number>(temps.length).fill(0);
  const waiting: number[] = []; // indices des jours sans réponse
  for (let i = 0; i < temps.length; i++) {
    while (waiting.length > 0 && temps[waiting[waiting.length - 1]] < temps[i]) {
      const day = waiting.pop()!;
      out[day] = i - day;
    }
    waiting.push(i);
  }
  return out;
}
