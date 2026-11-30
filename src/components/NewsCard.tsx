import { useState } from 'react';
import { ArrowUpRight, Bookmark, Check } from 'lucide-react';
import { NewsArticle } from '../types/news';

interface NewsCardProps {
  article: NewsArticle;
  isSaved: boolean;
  isRead: boolean;
  onOpen: (article: NewsArticle) => void;
  onToggleSave: (articleId: string) => void;
}

function getCategoryAccentClass(category: NewsArticle['category']): string {
  switch (category) {
    case 'update':
      return 'text-emerald-400';
    case 'cards':
      return 'text-amber-400';
    case 'maintenance':
      return 'text-rose-400';
    case 'esports':
      return 'text-sky-400';
    case 'event':
    default:
      return 'text-emerald-300';
  }
}

function TacticalArtworkFallback({ article }: { article: NewsArticle }) {
  const strokeHex =
    article.category === 'maintenance'
      ? '#FB7185'
      : article.category === 'cards'
        ? '#FBBF24'
        : '#10B981';
  const bgGradient =
    article.category === 'maintenance'
      ? 'from-[#22121A] via-[#131420] to-[#090D14]'
      : article.category === 'cards'
        ? 'from-[#231B0E] via-[#131722] to-[#090D14]'
        : 'from-[#11231C] via-[#0E1623] to-[#090D14]';

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${bgGradient} p-5`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <span className={getCategoryAccentClass(article.category)}>
          {article.categoryLabel}
        </span>
        {article.patchCode && <span className="tabular-nums">{article.patchCode}</span>}
      </div>

      <svg
        viewBox="0 0 240 90"
        className="mx-auto h-20 w-full max-w-[220px]"
        style={{ color: `${strokeHex}55` }}
        fill="none"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="224" height="74" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <line x1="120" y1="8" x2="120" y2="82" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="120" cy="45" r="16" stroke="currentColor" strokeWidth="1.5" />
        <rect x="8" y="25" width="26" height="40" stroke="currentColor" strokeWidth="1.5" />
        <rect x="206" y="25" width="26" height="40" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="72" cy="30" r="3" fill={strokeHex} />
        <circle cx="168" cy="58" r="3" fill={strokeHex} />
        <path
          d="M72 30 Q 120 22 168 58"
          stroke={strokeHex}
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </svg>

      <p className="font-display text-base font-semibold tracking-wide text-slate-300">
        {article.author}
      </p>
    </div>
  );
}

export function NewsCard({
  article,
  isSaved,
  isRead,
  onOpen,
  onToggleSave,
}: NewsCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      data-testid={`news-card-${article.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#101722] transition-colors duration-150 hover:border-emerald-400/45"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0C121C]">
        {article.imageUrl && !imgError ? (
          <img
            src={article.imageUrl}
            alt={article.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <TacticalArtworkFallback article={article} />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
            <span className={`font-semibold ${getCategoryAccentClass(article.category)}`}>
              {article.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{article.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{article.readMinutes} phút</span>
            {article.isPinned && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-amber-400 font-semibold">Ghim</span>
              </>
            )}
            {isRead && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-slate-400">Đã đọc</span>
              </>
            )}
          </div>

          <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-white">
            <button
              type="button"
              onClick={() => onOpen(article)}
              className="text-left transition-colors duration-150 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 cursor-pointer"
            >
              {article.title}
            </button>
          </h3>

          <p className="line-clamp-2 text-sm leading-relaxed text-slate-400">
            {article.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
          <button
            type="button"
            onClick={() => onOpen(article)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-400 transition-colors duration-150 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            <span>Xem chi tiết</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(article.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? `Bỏ lưu: ${article.title}` : `Lưu tin: ${article.title}`}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] focus-visible:outline-2 focus-visible:outline-emerald-400 ${
              isSaved
                ? 'bg-amber-400/15 text-amber-300 hover:bg-amber-400/25'
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
            }`}
          >
            {isSaved ? (
              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{isSaved ? 'Đã lưu' : 'Lưu tin'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
