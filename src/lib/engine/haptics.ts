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

// Incoming SMS — two short buzzes like a real phone
export function vibrateNotification(): void {
  vibrate([200, 100, 200]);
}

// Incoming call — long repeated pattern
export function vibrateCall(): void {
  vibrate([400, 200, 400, 200, 400, 200, 400]);
}

// Critical / urgent message — intense triple pulse
export function vibrateUrgent(): void {
  vibrate([300, 100, 300, 100, 300]);
}
