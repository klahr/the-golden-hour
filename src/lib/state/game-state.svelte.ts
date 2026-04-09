export type AppId = 'home' | 'messages' | 'gallery' | 'health' | 'notes' | 'maps' | 'settings' | 'conversation';
export type Phase = 'intro' | 'boot' | 'pattern-lock' | 'phone' | 'poweroff' | 'gameover';

export interface GameState {
  version: number;
  phase: Phase;
  startedAt: number | null;
  surgeryTime: number | null;
  patternSolved: boolean;
  currentApp: AppId;
  currentConversation: string | null;
  navStack: AppId[];
  unlockedMessages: string[];
  readMessages: string[];
  readConversations: string[];
  playerChoices: Record<string, string>;
  notificationsPermission: boolean;
  permanentlyLocked: boolean;
  timelineComplete: boolean;
}

const STORAGE_KEY = 'sista-svaret-state';
const HASH_KEY = 'sista-svaret-hash';

function defaultState(): GameState {
  return {
    version: 1,
    phase: 'intro',
    startedAt: null,
    surgeryTime: null,
    patternSolved: false,
    currentApp: 'home',
    currentConversation: null,
    navStack: ['home'],
    unlockedMessages: [],
    readMessages: [],
    readConversations: [],
    playerChoices: {},
    notificationsPermission: false,
    permanentlyLocked: false,
    timelineComplete: false,
  };
}

function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return hash.toString(36);
}

function computeHash(state: GameState): string {
  return simpleHash(`${state.startedAt}-${state.permanentlyLocked}-sista`);
}

function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as GameState;

    // Anti-tamper check
    const storedHash = localStorage.getItem(HASH_KEY);
    if (storedHash && storedHash !== computeHash(parsed)) {
      // State was tampered with - force game over
      parsed.permanentlyLocked = true;
      parsed.phase = 'gameover';
    }

    return parsed;
  } catch {
    return defaultState();
  }
}

function saveState(state: GameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(HASH_KEY, computeHash(state));
  } catch {
    // localStorage full or unavailable
  }
}

// Get speed multiplier from URL for dev/testing
function getSpeedMultiplier(): number {
  if (typeof window === 'undefined') return 1;
  const params = new URLSearchParams(window.location.search);
  const speed = params.get('speed');
  return speed ? Math.max(1, parseInt(speed, 10) || 1) : 1;
}

export const speedMultiplier = getSpeedMultiplier();

export function computeSurgeryTime(startedAt: number): number {
  const oneHourLater = startedAt + 60 * 60 * 1000;
  const date = new Date(oneHourLater);
  const mins = date.getMinutes();
  const remainder = mins % 15;
  if (remainder > 0) {
    date.setMinutes(mins + (15 - remainder), 0, 0);
  } else {
    date.setSeconds(0, 0);
  }
  return date.getTime();
}

export function getGameDurationMs(): number {
  const s = state;
  if (!s.startedAt || !s.surgeryTime) return 60 * 60 * 1000;
  return s.surgeryTime - s.startedAt;
}

let state = $state<GameState>(loadState());
let saveTimeout: ReturnType<typeof setTimeout> | null = null;
let popStateSuppressed = false;

function debouncedSave() {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => saveState(state), 300);
}

export function getState(): GameState {
  return state;
}

export function updateState(updates: Partial<GameState>): void {
  Object.assign(state, updates);
  debouncedSave();
}

export function navigateTo(app: AppId, conversationId?: string): void {
  state.navStack = [...state.navStack, app];
  state.currentApp = app;
  if (conversationId !== undefined) {
    state.currentConversation = conversationId;
  }
  if (typeof window !== 'undefined') {
    history.pushState({ navDepth: state.navStack.length }, '');
  }
  debouncedSave();
}

function navigateBackInternal(): void {
  if (state.navStack.length <= 1) return;
  state.navStack = state.navStack.slice(0, -1);
  state.currentApp = state.navStack[state.navStack.length - 1];
  if (state.currentApp !== 'conversation') {
    state.currentConversation = null;
  }
  debouncedSave();
}

export function navigateBack(): void {
  if (state.navStack.length <= 1) return;
  popStateSuppressed = true;
  history.back();
  navigateBackInternal();
}

export function navigateHome(): void {
  const stepsBack = state.navStack.length - 1;
  state.navStack = ['home'];
  state.currentApp = 'home';
  state.currentConversation = null;
  if (typeof window !== 'undefined' && stepsBack > 0) {
    popStateSuppressed = true;
    history.go(-stepsBack);
  }
  debouncedSave();
}

function handlePopState(): void {
  if (popStateSuppressed) {
    popStateSuppressed = false;
    return;
  }
  navigateBackInternal();
}

export function initBrowserHistory(): () => void {
  if (typeof window === 'undefined') return () => {};

  // Set base history entry
  history.replaceState({ navDepth: 1 }, '');

  // Push entries for each level beyond home to match restored navStack
  for (let i = 1; i < state.navStack.length; i++) {
    history.pushState({ navDepth: i + 1 }, '');
  }

  window.addEventListener('popstate', handlePopState);
  return () => window.removeEventListener('popstate', handlePopState);
}

export function markMessageRead(id: string): void {
  if (!state.readMessages.includes(id)) {
    state.readMessages = [...state.readMessages, id];
    debouncedSave();
  }
}

export function markConversationRead(conversationId: string): void {
  if (!state.readConversations.includes(conversationId)) {
    state.readConversations = [...state.readConversations, conversationId];
    debouncedSave();
  }
}

export function unlockMessage(id: string): void {
  if (!state.unlockedMessages.includes(id)) {
    state.unlockedMessages = [...state.unlockedMessages, id];
    debouncedSave();
  }
}

export function markConversationUnread(conversationId: string): void {
  if (state.readConversations.includes(conversationId)) {
    state.readConversations = state.readConversations.filter(id => id !== conversationId);
    debouncedSave();
  }
}

export function markTimelineComplete(): void {
  if (!state.timelineComplete) {
    state.timelineComplete = true;
    debouncedSave();
  }
}

export function startPowerOff(): void {
  state.phase = 'poweroff';
  saveState(state);
}

export function triggerGameOver(): void {
  state.phase = 'gameover';
  state.permanentlyLocked = true;
  saveState(state); // Immediate save, no debounce
}

export function resetGame(): void {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(HASH_KEY);
  Object.assign(state, defaultState());
}
