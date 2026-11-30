import { NewsArticle, NewsCategory, SortOrder } from '../types/news';

export interface FilterCriteria {
  category: NewsCategory;
  query: string;
  savedOnly: boolean;
  savedIds: string[];
  sortBy: SortOrder;
}

export interface SubscriptionValidationResult {
  valid: boolean;
  emailError?: string;
  topicsError?: string;
}

/**
 * Strips Vietnamese diacritics and normalizes case for forgiving client-side search.
 */
export function stripVietnameseDiacritics(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function filterAndSortArticles(
  articles: NewsArticle[],
  criteria: FilterCriteria
): NewsArticle[] {
  const normalizedQuery = stripVietnameseDiacritics(criteria.query);
  const savedSet = new Set(criteria.savedIds);

  const filtered = articles.filter((article) => {
    if (criteria.savedOnly && !savedSet.has(article.id)) {
      return false;
    }

    if (criteria.category !== 'all' && article.category !== criteria.category) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchable = stripVietnameseDiacritics(
        `${article.title} ${article.summary} ${article.categoryLabel} ${article.patchCode ?? ''} ${article.author}`
      );
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (criteria.sortBy === 'pinned') {
      const pinDiff = Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned));
      if (pinDiff !== 0) {
        return pinDiff;
      }
    }
    return b.publishedAt.localeCompare(a.publishedAt);
  });
}

export function countByCategory(
  articles: NewsArticle[]
): Record<NewsCategory, number> {
  const counts: Record<NewsCategory, number> = {
    all: articles.length,
    update: 0,
    event: 0,
    cards: 0,
    maintenance: 0,
    esports: 0,
  };

  for (const article of articles) {
    counts[article.category] += 1;
  }

  return counts;
}

export function validateSubscriptionForm(input: {
  email: string;
  topics: Array<Exclude<NewsCategory, 'all'>>;
}): SubscriptionValidationResult {
  const trimmedEmail = input.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  let emailError: string | undefined;
  let topicsError: string | undefined;

  if (!trimmedEmail) {
    emailError = 'Vui lòng nhập địa chỉ email nhận thông báo.';
  } else if (!emailPattern.test(trimmedEmail)) {
    emailError = 'Địa chỉ email chưa đúng định dạng (ví dụ: hlv@example.com).';
  }

  if (input.topics.length === 0) {
    topicsError = 'Chọn ít nhất một chuyên mục tin tức muốn theo dõi.';
  }

  return {
    valid: !emailError && !topicsError,
    emailError,
    topicsError,
  };
}
