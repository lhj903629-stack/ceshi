// 链灵·唤醒 - Local Storage Utilities
// All wallet data stays local - self-custodial principle

import { SpiritState, WalletState, ChatMessage, ResonanceRecord } from '@/types';

const STORAGE_KEYS = {
  WALLET: 'chainspirit_wallet',
  SPIRIT: 'chainspirit_spirit',
  CHAT_HISTORY: 'chainspirit_chat',
  RESONANCE: 'chainspirit_resonance',
  ENCRYPTED_KEY: 'chainspirit_encrypted_key',
  SETTINGS: 'chainspirit_settings',
} as const;

// Safe JSON parse
function safeParse<T>(data: string | null, fallback: T): T {
  if (!data) return fallback;
  try {
    return JSON.parse(data) as T;
  } catch {
    return fallback;
  }
}

// Wallet State
export function saveWalletState(state: WalletState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.WALLET, JSON.stringify(state));
}

export function loadWalletState(): WalletState | null {
  if (typeof window === 'undefined') return null;
  return safeParse<WalletState | null>(
    localStorage.getItem(STORAGE_KEYS.WALLET),
    null
  );
}

export function clearWalletState(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.WALLET);
  localStorage.removeItem(STORAGE_KEYS.ENCRYPTED_KEY);
}

// Spirit State
export function saveSpiritState(state: SpiritState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.SPIRIT, JSON.stringify(state));
}

export function loadSpiritState(): SpiritState | null {
  if (typeof window === 'undefined') return null;
  return safeParse<SpiritState | null>(
    localStorage.getItem(STORAGE_KEYS.SPIRIT),
    null
  );
}

// Chat History
export function saveChatHistory(messages: ChatMessage[]): void {
  if (typeof window === 'undefined') return;
  // Keep last 100 messages
  const trimmed = messages.slice(-100);
  localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(trimmed));
}

export function loadChatHistory(): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  return safeParse<ChatMessage[]>(
    localStorage.getItem(STORAGE_KEYS.CHAT_HISTORY),
    []
  );
}

// Resonance Records
export function saveResonanceRecords(records: ResonanceRecord[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.RESONANCE, JSON.stringify(records));
}

export function loadResonanceRecords(): ResonanceRecord[] {
  if (typeof window === 'undefined') return [];
  return safeParse<ResonanceRecord[]>(
    localStorage.getItem(STORAGE_KEYS.RESONANCE),
    []
  );
}

// Encrypted Key Store (simulated - in production use proper encryption)
export function saveEncryptedKey(encryptedJson: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.ENCRYPTED_KEY, encryptedJson);
}

export function loadEncryptedKey(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(STORAGE_KEYS.ENCRYPTED_KEY);
}

// Clear all data
export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  Object.values(STORAGE_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
}
