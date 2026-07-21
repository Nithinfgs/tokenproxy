const semanticCacheStore = new Map<string, string>();

export function getCachedResponse(promptHash: string): string | null {
  return semanticCacheStore.get(promptHash) || null;
}

export function setCachedResponse(promptHash: string, response: string): void {
  semanticCacheStore.set(promptHash, response);
}

export function generateSimpleHash(text: string): string {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return 'hash_' + Math.abs(hash).toString(16);
}
