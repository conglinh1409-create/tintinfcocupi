import { NewsCategory } from '../types/news';

interface FooterProps {
  onSelectCategory: (category: NewsCategory) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const handleJump = (category: NewsCategory) => {
    onSelectCategory(category);
    const feedEl = document.getElementById('news-feed');
    if (feedEl) {
      feedEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#06090E] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1.5">
          <p className="font-display text-xl font-bold tracking-tight text-white">
            FC PITCHLINE
          </p>
          <p className="text-xs text-slate-400">
            Cổng thông tin cập nhật, mùa thẻ mới và lịch bảo trì máy chủ bóng đá trực tuyến.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-400">
          <button
            type="button"
            onClick={() => handleJump('update')}
            className="hover:text-emerald-400 cursor-pointer"
          >
            Bản cập nhật
          </button>
          <button
            type="button"
            onClick={() => handleJump('cards')}
            className="hover:text-emerald-400 cursor-pointer"
          >
            Mùa thẻ mới
          </button>
          <button
            type="button"
            onClick={() => handleJump('event')}
            className="hover:text-emerald-400 cursor-pointer"
          >
            Sự kiện
          </button>
          <button
            type="button"
            onClick={() => handleJump('maintenance')}
            className="hover:text-emerald-400 cursor-pointer"
          >
            Bảo trì
          </button>
        </div>
      </div>
    </footer>
  );
}
