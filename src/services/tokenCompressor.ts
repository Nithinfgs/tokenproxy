export interface CompressionResult {
  originalText: string;
  compressedText: string;
  originalTokens: number;
  compressedTokens: number;
  savingsPct: number;
}

export function compressPromptContext(prompt: string): CompressionResult {
  // Rough token estimation: ~4 chars per token
  const originalTokens = Math.ceil(prompt.length / 4);

  // AST Compression pipeline:
  // 1. Remove single-line and multi-line comments
  let compressed = prompt.replace(/\/\*[\s\S]*?\*\/|([^\\:]|^)\/\/.*/g, '');

  // 2. Collapse multiple spaces and blank lines
  compressed = compressed.replace(/\n\s*\n/g, '\n');
  compressed = compressed.replace(/[ \t]+/g, ' ');

  // 3. Trim outer margins
  compressed = compressed.trim();

  const compressedTokens = Math.ceil(compressed.length / 4);
  const savingsPct = originalTokens > 0
    ? parseFloat((((originalTokens - compressedTokens) / originalTokens) * 100).toFixed(1))
    : 0;

  return {
    originalText: prompt,
    compressedText: compressed,
    originalTokens,
    compressedTokens: Math.max(1, compressedTokens),
    savingsPct: Math.max(0, savingsPct)
  };
}
