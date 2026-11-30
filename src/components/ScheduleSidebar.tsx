import { ArrowRight, Calendar } from 'lucide-react';
import { NewsArticle, ScheduleNotice } from '../types/news';

interface ScheduleSidebarProps {
  schedules: ScheduleNotice[];
  onOpenById: (articleId: string) => void;
  iconArticle?: NewsArticle;
}

const TOP_ICON_PLAYERS = [
  { name: 'Z. Zidane', pos: 'CAM', ovr: '117', salary: '31' },
  { name: 'T. Henry', pos: 'ST', ovr: '116', salary: '30' },
  { name: 'P. Maldini', pos: 'CB', ovr: '116', salary: '29' },
  { name: 'S. Gerrard', pos: 'CM', ovr: '115', salary: '28' },
];

export function ScheduleSidebar({
  schedules,
  onOpenById,
  iconArticle,
}: ScheduleSidebarProps) {
  return (
    <aside aria-label="Lịch trình và tâm điểm mùa thẻ" className="space-y-8">
      <section className="rounded-xl border border-white/10 bg-[#101722] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">
            Lịch trình sắp tới
          </h2>
          <Calendar className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
        </div>

        <ul className="divide-y divide-white/10">
          {schedules.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onOpenById(item.linkedArticleId)}
                className="group flex w-full items-start justify-between gap-3 py-3.5 text-left transition-colors duration-150 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-emerald-400 cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-medium text-slate-300">
                      {item.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.timeframe}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-100 group-hover:text-emerald-300">
                    {item.title}
                  </p>
                </div>
                <span className="shrink-0 pt-0.5 text-xs font-medium text-emerald-400">
                  {item.statusText}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-white/10 bg-[#101722] p-5 sm:p-6">
        <div className="border-b border-white/10 pb-4">
          <p className="text-xs font-medium text-amber-400">
            Mùa thẻ mới · Đợt 4
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
            Tâm điểm ICON The Moment
          </h2>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-slate-400">
                <th scope="col" className="pb-2.5 font-medium">Cầu thủ</th>
                <th scope="col" className="pb-2.5 font-medium">Vị trí</th>
                <th scope="col" className="pb-2.5 font-medium text-right">OVR</th>
                <th scope="col" className="pb-2.5 font-medium text-right">Lương</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {TOP_ICON_PLAYERS.map((player) => (
                <tr key={player.name}>
                  <td className="py-2.5 font-semibold text-slate-100">
                    {player.name}
                  </td>
                  <td className="py-2.5 font-mono text-xs text-slate-400">
                    {player.pos}
                  </td>
                  <td className="py-2.5 text-right font-mono font-semibold text-amber-400 tabular-nums">
                    {player.ovr}
                  </td>
                  <td className="py-2.5 text-right font-mono text-slate-300 tabular-nums">
                    {player.salary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {iconArticle && (
          <button
            type="button"
            onClick={() => onOpenById(iconArticle.id)}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-emerald-400 cursor-pointer"
          >
            <span>Xem danh sách 12 danh thủ</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </section>
    </aside>
  );
}
