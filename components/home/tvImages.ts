export const TV_IMAGES = [
  "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600",
  "https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=600",
  "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=600",
  "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=600",
  "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=600",
  "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600",
  "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600",
  "https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=600",
];

export function getImage(id: number): string {
  return TV_IMAGES[(id - 1) % TV_IMAGES.length];
}

export function fillProducts<T extends { id: number }>(items: T[], count: number): T[] {
  if (items.length === 0) return [];
  const result: T[] = [];
  while (result.length < count) {
    result.push(...items.slice(0, Math.min(items.length, count - result.length)));
  }
  return result;
}
