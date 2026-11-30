import { useState } from 'react';
import { ArrowRight, Bookmark, Check } from 'lucide-react';
import { NewsArticle } from '../types/news';

interface HeroAnnouncementProps {
  article: NewsArticle;
  isSaved: boolean;
  onOpenArticle: (article: NewsArticle) => void;
  onToggleSave: (articleId: string) => void;
}

export function HeroAnnouncement({
  article,
  isSaved,
  onOpenArticle,
  onToggleSave,
}: HeroAnnouncementProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-headline"
      className="border-b border-white/10 bg-gradient-to-b from-[#0E1624] to-[#080C12]"
    >
      <div className="mx-auto max-w-[1200px] px-4 pt-8 pb-8 sm:px-6 lg:pt-12 lg:pb-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-slate-400">
                <span className="font-semibold text-emerald-400 whitespace-nowrap">
                  Thông báo nổi bật
                </span>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">{article.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums whitespace-nowrap">{article.dateLabel}</span>
                {article.patchCode && (
                  <span className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-slate-300">
                    <span aria-hidden="true" className="text-slate-500">·</span>
                    <span>{article.patchCode}</span>
                  </span>
                )}
              </div>

              <h1
                id="hero-headline"
                className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.06]"
              >
                {article.title}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {article.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenArticle(article)}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#04120B] transition-colors duration-150 hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>Xem chi tiết bản cập nhật</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(article.id)}
                aria-pressed={isSaved}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
                  isSaved
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/20'
                    : 'border-white/15 bg-[#101722] text-slate-200 hover:border-white/30 hover:text-white'
                }`}
              >
                {isSaved ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{isSaved ? 'Đã lưu thông báo' : 'Lưu thông báo'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[230px] overflow-hidden rounded-xl border border-white/10 bg-[#101722]">
              {article.imageUrl && !imgError ? (
                <img
                  src={article.imageUrl}
                  alt={article.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover aspect-video lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[240px] flex-col items-center justify-center bg-gradient-to-br from-[#0F241B] via-[#0C1420] to-[#080C12] p-6 text-center">
                  <svg
                    viewBox="0 0 120 80"
                    className="mb-3 h-16 w-24 text-emerald-400/60"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect x="4" y="4" width="112" height="72" rx="4" stroke="currentColor" strokeWidth="2" />
                    <line x1="60" y1="4" x2="60" y2="76" stroke="currentColor" strokeWidth="2" />
                    <circle cx="60" cy="40" r="14" stroke="currentColor" strokeWidth="2" />
                    <rect x="4" y="22" width="18" height="36" stroke="currentColor" strokeWidth="2" />
                    <rect x="98" y="22" width="18" height="36" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  <p className="font-display text-lg font-bold text-slate-200">
                    {article.patchCode ?? article.categoryLabel}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C12]/80 via-transparent to-transparent"
              />
              <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between text-xs text-slate-200">
                <span className="font-medium">{article.author}</span>
                <span className="font-mono tabular-nums text-emerald-300">
                  {article.readMinutes} phút đọc
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-white/10">
          <div className="border-b border-white/10 pb-3 sm:border-b-0 sm:pb-0 sm:pr-6">
            <p className="text-xs font-medium text-slate-400">Trạng thái máy chủ</p>
            <p className="mt-1 text-sm font-semibold text-emerald-400">
              Hoạt động ổn định
            </p>
          </div>
          <div className="border-b border-white/10 pb-3 sm:border-b-0 sm:pb-0 sm:px-6">
            <p className="text-xs font-medium text-slate-400">Bảo trì kế tiếp</p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-100 tabular-nums">
              03/12 · 04:30 – 08:30
            </p>
          </div>
          <div className="sm:px-6">
            <p className="text-xs font-medium text-slate-400">Quỹ lương mùa mới</p>
            <p className="mt-1 font-mono text-sm font-semibold text-amber-400 tabular-nums">
              275 / 275 Lương
            </p>
          </div>
          <div className="sm:pl-6">
            <p className="text-xs font-medium text-slate-400">Sự kiện đang diễn ra</p>
            <p className="mt-1 text-sm font-semibold text-slate-100 truncate">
              Khởi Động Mùa Đông
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
