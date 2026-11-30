import { useEffect, useState } from 'react';
import { Bookmark, Check, Link2, X } from 'lucide-react';
import { NewsArticle } from '../types/news';

interface ArticleModalProps {
  article: NewsArticle | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (articleId: string) => void;
}

export function ArticleModal({
  article,
  isSaved,
  onClose,
  onToggleSave,
}: ArticleModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [article, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [article?.id]);

  if (!article) return null;

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/?tin=${encodeURIComponent(article.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0D141F] shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
            <span className="font-semibold text-emerald-400">
              {article.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{article.dateLabel}</span>
            {article.patchCode && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-300">{article.patchCode}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết thông báo"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141D2C] text-slate-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-6 sm:px-7">
          <h2
            id="article-modal-title"
            className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
          >
            {article.title}
          </h2>

          <p className="mt-3 text-xs text-slate-400">
            Đăng bởi <span className="font-medium text-slate-200">{article.author}</span>
            {' · '}
            <span className="font-mono tabular-nums">{article.readMinutes} phút đọc</span>
          </p>

          {article.imageUrl && (
            <div className="mt-5 overflow-hidden rounded-lg border border-white/10 bg-[#080C12]">
              <img
                src={article.imageUrl}
                alt={article.imageAlt}
                referrerPolicy="no-referrer"
                className="aspect-video w-full object-cover"
              />
            </div>
          )}

          <p className="mt-5 text-base font-medium leading-relaxed text-slate-200">
            {article.summary}
          </p>

          <div className="mt-6 space-y-6 border-t border-white/10 pt-6">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h3 className="font-display text-2xl font-bold text-white">
                  {section.heading}
                </h3>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm leading-7 text-slate-300 sm:text-base">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 pt-1 text-sm leading-relaxed text-slate-300">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {article.changesTable && (
              <section className="space-y-3 pt-2">
                <h3 className="font-display text-2xl font-bold text-white">
                  {article.changesTable.caption}
                </h3>
                <div className="overflow-x-auto rounded-lg border border-white/10 bg-[#0A1019]">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 bg-[#121B29] text-xs font-semibold text-slate-300">
                        {article.changesTable.columns.map((col) => (
                          <th key={col} scope="col" className="px-4 py-3">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.08]">
                      {article.changesTable.rows.map((row) => (
                        <tr key={row.item}>
                          <td className="px-4 py-3 font-medium text-slate-100">
                            {row.item}
                          </td>
                          <td className="px-4 py-3 font-mono text-slate-400 tabular-nums">
                            {row.before}
                          </td>
                          <td className="px-4 py-3 font-mono font-semibold text-emerald-400 tabular-nums">
                            {row.after}
                          </td>
                          <td className="px-4 py-3 text-slate-300">{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0A1018] px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              aria-pressed={isSaved}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                isSaved
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-300 hover:bg-amber-400/25'
                  : 'border-white/15 bg-[#131C2B] text-slate-200 hover:border-white/30'
              }`}
            >
              {isSaved ? (
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{isSaved ? 'Đã lưu thông báo' : 'Lưu thông báo'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#131C2B] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-white/30 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
              ) : (
                <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{copied ? 'Đã sao chép liên kết' : 'Sao chép liên kết'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-[#04120B] transition-colors hover:bg-emerald-300 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Đóng lại
          </button>
        </div>
      </div>
    </div>
  );
}
