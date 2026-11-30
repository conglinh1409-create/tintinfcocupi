import { useState } from 'react';
import { Bell, Menu, X } from 'lucide-react';
import { NewsCategory } from '../types/news';

interface HeaderProps {
  onSelectCategory: (category: NewsCategory) => void;
  onOpenSubscribe: () => void;
  hasSubscription: boolean;
}

const NAV_LINKS: Array<{ label: string; category: NewsCategory }> = [
  { label: 'Tin mới', category: 'all' },
  { label: 'Cập nhật', category: 'update' },
  { label: 'Mùa thẻ', category: 'cards' },
  { label: 'Sự kiện', category: 'event' },
  { label: 'Bảo trì', category: 'maintenance' },
];

export function Header({
  onSelectCategory,
  onOpenSubscribe,
  hasSubscription,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (category: NewsCategory) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const feedEl = document.getElementById('news-feed');
    if (feedEl) {
      feedEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080C12]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
        >
          FC PITCHLINE
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.category}
              type="button"
              onClick={() => handleNavClick(item.category)}
              className="whitespace-nowrap shrink-0 py-1 text-slate-300 transition-colors duration-150 hover:text-emerald-400 hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSubscribe}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-xs sm:text-sm font-semibold text-[#04120B] transition-colors duration-150 hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <Bell className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{hasSubscription ? 'Cài đặt thông báo' : 'Nhận thông báo'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/15 bg-[#101722] p-2.5 text-slate-200 hover:border-white/30 focus-visible:outline-2 focus-visible:outline-emerald-400 min-h-[44px] min-w-[44px]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="border-t border-white/10 bg-[#0C121C] px-4 py-3 md:hidden"
        >
          <div className="flex flex-wrap gap-2">
            {NAV_LINKS.map((item) => (
              <button
                key={item.category}
                type="button"
                onClick={() => handleNavClick(item.category)}
                className="rounded-lg border border-white/10 bg-[#131C2B] px-3.5 py-2.5 text-sm font-medium text-slate-200 hover:border-emerald-400/50 hover:text-emerald-300 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
