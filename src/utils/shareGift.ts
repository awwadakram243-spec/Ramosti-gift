import { DEFAULT_GIFT_CONFIG } from '../data/defaultGift';
import type { GiftConfig } from '../types/gift';

const STORAGE_KEY = 'ny_gift_config_v4';
const PROGRESS_KEY = 'ny_gift_progress_v4';
const UNLOCK_SESSION_KEY = 'ny_gift_unlocked_v4';
const HASH_PREFIX = '#gift=';

export interface GiftProgress {
  revealedFavorites: string[];
  revealedReasons: number;
  claimedVouchers: string[];
  letterOpened: boolean;
}

export const DEFAULT_PROGRESS: GiftProgress = {
  revealedFavorites: [],
  revealedReasons: 1,
  claimedVouchers: [],
  letterOpened: false,
};

function utf8ToBase64(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64ToUtf8(input: string): string {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const padding = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  const binary = atob(normalized + padding);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function sanitizeConfig(raw: unknown): GiftConfig {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_GIFT_CONFIG;
  }
  const obj = raw as Partial<GiftConfig>;
  return {
    recipientName: typeof obj.recipientName === 'string' && obj.recipientName.trim() ? obj.recipientName : DEFAULT_GIFT_CONFIG.recipientName,
    senderName: typeof obj.senderName === 'string' && obj.senderName.trim() ? obj.senderName : DEFAULT_GIFT_CONFIG.senderName,
    targetYear: typeof obj.targetYear === 'number' && Number.isFinite(obj.targetYear) ? obj.targetYear : DEFAULT_GIFT_CONFIG.targetYear,
    heroTitle: typeof obj.heroTitle === 'string' && obj.heroTitle.trim() ? obj.heroTitle : DEFAULT_GIFT_CONFIG.heroTitle,
    heroSubtitle: typeof obj.heroSubtitle === 'string' && obj.heroSubtitle.trim() ? obj.heroSubtitle : DEFAULT_GIFT_CONFIG.heroSubtitle,
    letterSalutation: typeof obj.letterSalutation === 'string' ? obj.letterSalutation : DEFAULT_GIFT_CONFIG.letterSalutation,
    letterBody: typeof obj.letterBody === 'string' ? obj.letterBody : DEFAULT_GIFT_CONFIG.letterBody,
    letterClosing: typeof obj.letterClosing === 'string' ? obj.letterClosing : DEFAULT_GIFT_CONFIG.letterClosing,
    favorites: Array.isArray(obj.favorites) && obj.favorites.length > 0 ? obj.favorites : DEFAULT_GIFT_CONFIG.favorites,
    reasons: Array.isArray(obj.reasons) && obj.reasons.length > 0 ? obj.reasons : DEFAULT_GIFT_CONFIG.reasons,
    memories: Array.isArray(obj.memories) && obj.memories.length > 0 ? obj.memories : DEFAULT_GIFT_CONFIG.memories,
    vouchers: Array.isArray(obj.vouchers) && obj.vouchers.length > 0 ? obj.vouchers : DEFAULT_GIFT_CONFIG.vouchers,
    finaleTitle: typeof obj.finaleTitle === 'string' && obj.finaleTitle.trim() ? obj.finaleTitle : DEFAULT_GIFT_CONFIG.finaleTitle,
    finaleMessage: typeof obj.finaleMessage === 'string' && obj.finaleMessage.trim() ? obj.finaleMessage : DEFAULT_GIFT_CONFIG.finaleMessage,
    songTitle: typeof obj.songTitle === 'string' && obj.songTitle.trim() ? obj.songTitle : DEFAULT_GIFT_CONFIG.songTitle,
    songArtist: typeof obj.songArtist === 'string' && obj.songArtist.trim() ? obj.songArtist : DEFAULT_GIFT_CONFIG.songArtist,
    songLyric: typeof obj.songLyric === 'string' && obj.songLyric.trim() ? obj.songLyric : DEFAULT_GIFT_CONFIG.songLyric,
    songUrl:
      typeof obj.songUrl === 'string' && /^https?:\/\//i.test(obj.songUrl.trim())
        ? obj.songUrl.trim()
        : DEFAULT_GIFT_CONFIG.songUrl,
    accessPasscode:
      typeof obj.accessPasscode === 'string' && obj.accessPasscode.trim()
        ? obj.accessPasscode.trim()
        : DEFAULT_GIFT_CONFIG.accessPasscode,
  };
}

export function loadInitialGiftConfig(): { config: GiftConfig; fromSharedLink: boolean } {
  try {
    const hash = window.location.hash;
    if (hash && hash.startsWith(HASH_PREFIX)) {
      const encoded = hash.slice(HASH_PREFIX.length);
      if (encoded.length > 0) {
        const decoded = base64ToUtf8(encoded);
        const parsed = JSON.parse(decoded);
        return { config: sanitizeConfig(parsed), fromSharedLink: true };
      }
    }
  } catch {
    // Fall back gracefully if URL hash is malformed
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { config: sanitizeConfig(JSON.parse(saved)), fromSharedLink: false };
    }
  } catch {
    // Ignore storage access errors
  }

  return { config: DEFAULT_GIFT_CONFIG, fromSharedLink: false };
}

export function saveGiftConfig(config: GiftConfig): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearGiftConfig(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    if (window.location.hash.startsWith(HASH_PREFIX)) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  } catch {
    // Ignore
  }
}

export function buildShareableGiftUrl(config: GiftConfig): string {
  const json = JSON.stringify(config);
  const encoded = utf8ToBase64(json);
  return `${window.location.origin}${window.location.pathname}${window.location.search}${HASH_PREFIX}${encoded}`;
}

export function loadProgress(): GiftProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<GiftProgress>;
    return {
      revealedFavorites: Array.isArray(parsed.revealedFavorites) ? parsed.revealedFavorites : [],
      revealedReasons: typeof parsed.revealedReasons === 'number' && parsed.revealedReasons >= 1 ? parsed.revealedReasons : 1,
      claimedVouchers: Array.isArray(parsed.claimedVouchers) ? parsed.claimedVouchers : [],
      letterOpened: Boolean(parsed.letterOpened),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: GiftProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore
  }
}

export function resetProgress(): void {
  try {
    window.localStorage.removeItem(PROGRESS_KEY);
  } catch {
    // Ignore
  }
}

export function isSessionUnlocked(): boolean {
  try {
    return window.sessionStorage.getItem(UNLOCK_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setSessionUnlocked(unlocked: boolean): void {
  try {
    if (unlocked) {
      window.sessionStorage.setItem(UNLOCK_SESSION_KEY, 'true');
    } else {
      window.sessionStorage.removeItem(UNLOCK_SESSION_KEY);
    }
  } catch {
    // Ignore
  }
}
