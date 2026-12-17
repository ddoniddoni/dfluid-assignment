/** 원본을 건드리지 않고 순서를 무작위로 섞은 새 배열을 돌려준다 (Fisher–Yates). */
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}
