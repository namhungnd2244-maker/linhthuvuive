export type PageId = 'garden' | 'pets' | 'explore' | 'play' | 'feedback' | 'settings';

export interface NavigationItem {
  id: PageId;
  label: string;
  emoji: string;
}

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { id: 'garden', label: 'Khu vườn', emoji: '🌿' },
  { id: 'pets', label: 'Linh thú', emoji: '🐾' },
  { id: 'explore', label: 'Khám phá', emoji: '🧭' },
  { id: 'play', label: 'Trò vui', emoji: '🎈' },
  { id: 'feedback', label: 'Góp ý', emoji: '💌' },
  { id: 'settings', label: 'Cài đặt', emoji: '⚙️' },
] as const;
