const SWEDISH_KEYBOARD = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'å'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ö', 'ä'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

const ALL_KEYS = SWEDISH_KEYBOARD.flat();
const SYMBOLS = ['%', '&', '#', '!', '?', '*', '.', ',', '/', '='];

function findKeyPosition(key: string): [number, number] | null {
  const lower = key.toLowerCase();
  for (let row = 0; row < SWEDISH_KEYBOARD.length; row++) {
    const col = SWEDISH_KEYBOARD[row].indexOf(lower);
    if (col !== -1) return [row, col];
  }
  return null;
}

function adjacentKey(key: string): string {
  const pos = findKeyPosition(key);
  if (!pos) return key;
  const [row, col] = pos;
  const neighbors: string[] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const r = row + dr;
      const c = col + dc;
      if (r >= 0 && r < SWEDISH_KEYBOARD.length && c >= 0 && c < SWEDISH_KEYBOARD[r].length) {
        neighbors.push(SWEDISH_KEYBOARD[r][c]);
      }
    }
  }
  if (neighbors.length === 0) return key;
  const result = neighbors[Math.floor(Math.random() * neighbors.length)];
  return key === key.toUpperCase() ? result.toUpperCase() : result;
}

function randomSymbol(): string {
  return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
}

function randomKey(): string {
  const k = ALL_KEYS[Math.floor(Math.random() * ALL_KEYS.length)];
  return Math.random() > 0.5 ? k : randomSymbol();
}

export interface GlitchResult {
  output: string | null; // null = dead key
  type: 'correct' | 'adjacent' | 'dead' | 'double' | 'random' | 'symbol';
}

export function glitchKey(intended: string): GlitchResult {
  // Space and backspace have higher success rates
  if (intended === ' ') {
    return Math.random() < 0.8
      ? { output: ' ', type: 'correct' }
      : { output: null, type: 'dead' };
  }
  if (intended === 'Backspace') {
    return Math.random() < 0.9
      ? { output: 'Backspace', type: 'correct' }
      : { output: null, type: 'dead' };
  }

  const roll = Math.random();
  if (roll < 0.30) return { output: intended, type: 'correct' };
  if (roll < 0.55) return { output: adjacentKey(intended), type: 'adjacent' };
  if (roll < 0.75) return { output: null, type: 'dead' };
  if (roll < 0.90) return { output: intended.repeat(2), type: 'double' };
  return { output: randomKey(), type: 'random' };
}

export function corruptString(input: string): string {
  let result = '';
  for (const char of input) {
    const glitched = glitchKey(char);
    if (glitched.output && glitched.output !== 'Backspace') {
      result += glitched.output;
    }
  }
  return result;
}
