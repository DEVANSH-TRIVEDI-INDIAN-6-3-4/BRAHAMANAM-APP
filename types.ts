export enum Language {
  EN = 'EN',
  HI = 'HI',
}

export enum Theme {
  Light = 'light',
  Dark = 'dark',
}

export interface UserProfile {
  avatar: string;
  name: string;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  about: string;
  city: string;
  dob?: string;
  age?: number;
  preferredLanguage?: Language;
  userPhoto?: string;
  phone?: string;
  phoneVerified?: boolean;
  internetPermissionGranted?: boolean;
}


export interface AppContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (language: Language) => void;
  userProfile: UserProfile | null;
  setUserProfile: (profile: UserProfile | null) => void;
  scriptureFontSize: string; // 'sm' | 'base' | 'lg' | 'xl' | '2xl'
  setScriptureFontSize: (size: string) => void;
  sacredSoundsEnabled: boolean;
  setSacredSoundsEnabled: (enabled: boolean) => void;
}

export interface Leader {
  id: number;
  regionType: 'National' | 'State' | 'Union Territory' | 'International';
  region: string;
  leadersAndRoles: string;
  cityNames?: string;
  notes: string;
}

export interface Course {
  id: number;
  title: { [key in Language]: string };
  description: { [key in Language]: string };
}

export interface CampaignActivity {
  id: string;
  time: { [key in Language]: string };
  user: { [key in Language]: string };
  actionText: { [key in Language]: string };
  amount?: number;
}

export interface Campaign {
  id: number;
  title: { [key in Language]: string };
  goal: number;
  current: number;
  description?: { [key in Language]: string };
  recentActivity?: CampaignActivity[];
}

export interface ChatMessage {
  id: number;
  sender: 'user' | 'ai' | 'other';
  text: string;
  name?: string;
  senderId?: string;
  isOffensive?: boolean;
  reason?: string;
  timestamp?: number;
  reactions?: Record<string, string[]>;
}