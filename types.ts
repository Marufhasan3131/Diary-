
export type ThemeType = 'mint' | 'lavender' | 'peach' | 'sky';

export interface DiaryEntry {
  id: string;
  title: string;
  content: string; // HTML string for rich text
  drawing?: string; // Base64 image data
  timestamp: number;
  tags: string[];
}

export interface UserProfile {
  name: string;
  bio: string;
  avatar: string;
  pin: string;
  theme: ThemeType;
}

export interface AppState {
  isLocked: boolean;
  entries: DiaryEntry[];
  profile: UserProfile;
}
