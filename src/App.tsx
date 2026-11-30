import { useEffect, useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import { ArticleModal } from './components/ArticleModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroAnnouncement } from './components/HeroAnnouncement';
import { NewsCard } from './components/NewsCard';
import { NewsToolbar } from './components/NewsToolbar';
import { NotificationModal } from './components/NotificationModal';
import { ScheduleSidebar } from './components/ScheduleSidebar';
import { NEWS_ARTICLES, UPCOMING_SCHEDULES } from './data/newsData';
import {
  NewsArticle,
  NewsCategory,
  NotificationPreferences,
  SortOrder,
} from './types/news';
import { countByCategory, filterAndSortArticles } from './utils/newsLogic';

const STORAGE_SAVED_KEY = 'fcpitchline_saved_ids';
const STORAGE_READ_KEY = 'fcpitchline_read_ids';
const STORAGE_PREFS_KEY = 'fcpitchline_notification_prefs';

function loadStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadPreferences(): NotificationPreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as NotificationPreferences;
  } catch {
    return null;
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOrder>('newest');

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadStringArray(STORAGE_SAVED_KEY)
  );
  const [readIds, setReadIds] = useState<string[]>(() =>
    loadStringArray(STORAGE_READ_KEY)
  );
  const [subscriptionPrefs, setSubscriptionPrefs] =
    useState<NotificationPreferences | null>(() => loadPreferences());

  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [subscribeModalOpen, setSubscribeModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_READ_KEY, JSON.stringify(readIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [readIds]);

  const handleSavePreferences = (prefs: NotificationPreferences) => {
    setSubscriptionPrefs(prefs);
    try {
      window.localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota issues
    }
  };

  // Support deep link ?tin=<id> on initial load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const linkedId = params.get('tin');
    if (linkedId) {
      const match = NEWS_ARTICLES.find((a) => a.id === linkedId);
      if (match) {
        setActiveArticle(match);
      }
    }
  }, []);

  const featuredArticle = useMemo(
    () => NEWS_ARTICLES.find((a) => a.isFeatured) ?? NEWS_ARTICLES[0],
    []
  );

  const iconArticle = useMemo(
    () => NEWS_ARTICLES.find((a) => a.id === 'cards-icon-the-moment-w4'),
    []
  );

  const categoryCounts = useMemo(() => countByCategory(NEWS_ARTICLES), []);

  const filteredArticles = useMemo(
    () =>
      filterAndSortArticles(NEWS_ARTICLES, {
        category: selectedCategory,
        query: searchQuery,
        savedOnly,
        savedIds,
        sortBy,
      }),
    [selectedCategory, searchQuery, savedOnly, savedIds, sortBy]
  );

  const handleOpenArticle = (article: NewsArticle) => {
    setActiveArticle(article);
    setReadIds((prev) => (prev.includes(article.id) ? prev : [...prev, article.id]));
  };

  const handleOpenById = (articleId: string) => {
    const found = NEWS_ARTICLES.find((a) => a.id === articleId);
    if (found) {
      handleOpenArticle(found);
    }
  };

  const handleToggleSave = (articleId: string) => {
    setSavedIds((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId]
    );
  };

  const handleSelectCategoryFromNav = (category: NewsCategory) => {
    setSavedOnly(false);
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen bg-[#080C12] text-slate-100">
      <Header
        onSelectCategory={handleSelectCategoryFromNav}
        onOpenSubscribe={() => setSubscribeModalOpen(true)}
        hasSubscription={Boolean(subscriptionPrefs)}
      />

      <main>
        <HeroAnnouncement
          article={featuredArticle}
          isSaved={savedIds.includes(featuredArticle.id)}
          onOpenArticle={handleOpenArticle}
          onToggleSave={handleToggleSave}
        />

        <section
          id="news-feed"
          aria-labelledby="feed-heading"
          className="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-10 sm:px-6 lg:py-12"
        >
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="feed-heading"
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Tin tức &amp; Thông báo mới nhất
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Tổng hợp chi tiết bản vá lối chơi, sự kiện tặng quà, mùa thẻ mới và lịch bảo trì máy chủ.
              </p>
            </div>
          </div>

          <NewsToolbar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            savedOnly={savedOnly}
            onToggleSavedOnly={() => setSavedOnly((prev) => !prev)}
            savedCount={savedIds.length}
            sortBy={sortBy}
            onSortChange={setSortBy}
            categoryCounts={categoryCounts}
            resultCount={filteredArticles.length}
          />

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              {filteredArticles.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#101722] px-6 py-14 text-center">
                  <SearchX
                    className="mb-3 h-10 w-10 text-slate-500"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl font-bold text-white">
                    Không tìm thấy thông báo phù hợp
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-400">
                    {savedOnly
                      ? 'Bạn chưa lưu thông báo nào hoặc không có tin đã lưu khớp với bộ lọc hiện tại.'
                      : 'Thử thay đổi từ khóa tìm kiếm hoặc chọn lại chuyên mục Tất cả.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                      setSavedOnly(false);
                    }}
                    className="mt-5 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-[#04120B] hover:bg-emerald-300 cursor-pointer min-h-[40px]"
                  >
                    Hiển thị tất cả tin
                  </button>
                </div>
              ) : (
                <div
                  data-testid="news-grid"
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2"
                >
                  {filteredArticles.map((article) => (
                    <NewsCard
                      key={article.id}
                      article={article}
                      isSaved={savedIds.includes(article.id)}
                      isRead={readIds.includes(article.id)}
                      onOpen={handleOpenArticle}
                      onToggleSave={handleToggleSave}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-4">
              <ScheduleSidebar
                schedules={UPCOMING_SCHEDULES}
                onOpenById={handleOpenById}
                iconArticle={iconArticle}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer onSelectCategory={handleSelectCategoryFromNav} />

      <ArticleModal
        article={activeArticle}
        isSaved={activeArticle ? savedIds.includes(activeArticle.id) : false}
        onClose={() => setActiveArticle(null)}
        onToggleSave={handleToggleSave}
      />

      <NotificationModal
        open={subscribeModalOpen}
        initialPreferences={subscriptionPrefs}
        onClose={() => setSubscribeModalOpen(false)}
        onSavePreferences={handleSavePreferences}
      />
    </div>
  );
}
