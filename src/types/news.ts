export type NewsCategory = 'all' | 'update' | 'event' | 'cards' | 'maintenance' | 'esports';

export type SortOrder = 'newest' | 'pinned';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleChangeRow {
  item: string;
  before: string;
  after: string;
  note: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  category: Exclude<NewsCategory, 'all'>;
  categoryLabel: string;
  publishedAt: string; // ISO date string YYYY-MM-DD
  dateLabel: string;
  readMinutes: number;
  patchCode?: string;
  imageUrl?: string;
  imageAlt: string;
  isFeatured?: boolean;
  isPinned?: boolean;
  author: string;
  sections: ArticleSection[];
  changesTable?: {
    caption: string;
    columns: [string, string, string, string];
    rows: ArticleChangeRow[];
  };
}

export interface ScheduleNotice {
  id: string;
  title: string;
  timeframe: string;
  category: Exclude<NewsCategory, 'all'>;
  categoryLabel: string;
  statusText: string;
  linkedArticleId: string;
}

export interface NotificationPreferences {
  email: string;
  channels: {
    browser: boolean;
    emailDigest: boolean;
  };
  topics: Array<Exclude<NewsCategory, 'all'>>;
  updatedAt: string;
}
