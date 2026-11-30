import { Bookmark, Search, X } from 'lucide-react';
import { CATEGORY_OPTIONS } from '../data/newsData';
import { NewsCategory, SortOrder } from '../types/news';

interface NewsToolbarProps {
  selectedCategory: NewsCategory;
  onSelectCategory: (category: NewsCategory) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  savedOnly: boolean;
  onToggleSavedOnly: () => void;
  savedCount: number;
  sortBy: SortOrder;
  onSortChange: (sort: SortOrder) => void;
  categoryCounts: Record<NewsCategory, number>;
  resultCount: number;
}

export function NewsToolbar({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  savedOnly,
  onToggleSavedOnly,
  savedCount,
  sortBy,
  onSortChange,
  categoryCounts,
  resultCount,
}: NewsToolbarProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Lọc tin tức theo chuyên mục"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORY_OPTIONS.map((cat) => {
            const active = !savedOnly && selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  if (savedOnly) {
                    onToggleSavedOnly();
                  }
                  onSelectCategory(cat.id);
                }}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                  active
                    ? 'bg-emerald-400 text-[#04120B]'
                    : 'border border-white/10 bg-[#101722] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    active ? 'text-[#04120B]/80' : 'text-slate-400'
                  }`}
                >
                  {categoryCounts[cat.id]}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            aria-pressed={savedOnly}
            onClick={onToggleSavedOnly}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-emerald-400 ${
              savedOnly
                ? 'bg-amber-400 text-[#1B1200]'
                : 'border border-white/10 bg-[#101722] text-slate-300 hover:border-white/25 hover:text-white'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Đã lưu</span>
            <span
              className={`font-mono text-xs tabular-nums ${
                savedOnly ? 'text-[#1B1200]/80' : 'text-slate-400'
              }`}
            >
              {savedCount}
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-64">
            <label htmlFor="news-search-input" className="sr-only">
              Tìm kiếm thông báo và bản cập nhật
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="news-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm tin tức, mùa thẻ, bảo trì..."
              className="w-full rounded-lg border border-white/15 bg-[#101722] py-2 pr-9 pl-9 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none min-h-[42px]"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="shrink-0">
            <label htmlFor="news-sort-select" className="sr-only">
              Sắp xếp bài viết
            </label>
            <select
              id="news-sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOrder)}
              className="w-full sm:w-auto rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm font-medium text-slate-200 focus:border-emerald-400 focus:outline-none min-h-[42px] cursor-pointer"
            >
              <option value="newest">Mới nhất</option>
              <option value="pinned">Ghim quan trọng</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-slate-400">
        <p>
          Hiển thị{' '}
          <span className="font-mono font-semibold text-slate-200 tabular-nums">
            {resultCount}
          </span>{' '}
          thông báo phù hợp
        </p>
        {(selectedCategory !== 'all' || searchQuery.trim() !== '' || savedOnly) && (
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onSearchChange('');
              if (savedOnly) onToggleSavedOnly();
            }}
            className="font-medium text-emerald-400 hover:text-emerald-300 hover:underline focus-visible:outline-2 focus-visible:outline-emerald-400 cursor-pointer"
          >
            Xóa bộ lọc
          </button>
        )}
      </div>
    </div>
  );
}
