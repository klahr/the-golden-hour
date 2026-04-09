const canVibrate = typeof navigator !== 'undefined' && 'vibrate' in navigator;

export function vibrate(pattern: number | number[]): void {
  if (canVibrate) {
    navigator.vibrate(pattern);
  }
}

export function vibrateShort(): void {
  vibrate(30);
}

export function vibrateError(): void {
  vibrate([100, 50, 100]);
}

export function vibrateSuccess(): void {
  vibrate([50, 30, 50, 30, 100]);
}

export function vibrateGlitch(): void {
  vibrate([10, 5, 20]);
}

export function vibrateCrack(): void {
  vibrate([5, 10, 5, 10, 5]);
}
