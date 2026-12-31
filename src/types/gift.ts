export type FavoriteImageKey = 'eyes' | 'hands' | 'stars' | 'roses' | 'sunset' | 'custom';

export interface FavoriteItem {
  id: string;
  title: string;
  clue: string;
  note: string;
  detailLabel: string;
  imageKey: FavoriteImageKey;
  customImageUrl?: string;
}

export interface ReasonItem {
  id: string;
  text: string;
  whisper: string;
}

export interface MemoryItem {
  id: string;
  period: string;
  title: string;
  description: string;
}

export interface VoucherItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  validFor: string;
}

export interface GiftConfig {
  recipientName: string;
  senderName: string;
  targetYear: number;
  heroTitle: string;
  heroSubtitle: string;
  letterSalutation: string;
  letterBody: string;
  letterClosing: string;
  favorites: FavoriteItem[];
  reasons: ReasonItem[];
  memories: MemoryItem[];
  vouchers: VoucherItem[];
  finaleTitle: string;
  finaleMessage: string;
  songTitle: string;
  songArtist: string;
  songLyric: string;
  songUrl: string;
  accessPasscode: string;
}

export type GiftStepId =
  | 'welcome'
  | 'letter'
  | 'favorites'
  | 'reasons'
  | 'memories'
  | 'vouchers'
  | 'finale';

export interface StepDefinition {
  id: GiftStepId;
  shortLabel: string;
  numberLabel: string;
}
