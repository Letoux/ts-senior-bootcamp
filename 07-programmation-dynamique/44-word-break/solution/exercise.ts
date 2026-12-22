// 44 — Word Break : solution type.
export function wordBreak(s: string, words: string[]): boolean {
  const reachable = new Array<boolean>(s.length + 1).fill(false); // s.slice(0, i) est découpable
  reachable[0] = true;
  for (let i = 0; i < s.length; i++) {
    if (!reachable[i]) continue;
    for (const word of words) {
      if (s.startsWith(word, i)) reachable[i + word.length] = true;
    }
  }
  return reachable[s.length];
}
