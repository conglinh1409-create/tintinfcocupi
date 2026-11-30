import { FormEvent, useEffect, useState } from 'react';
import { Bell, CheckCircle2, X } from 'lucide-react';
import { CATEGORY_OPTIONS } from '../data/newsData';
import { NewsCategory, NotificationPreferences } from '../types/news';
import { validateSubscriptionForm } from '../utils/newsLogic';

interface NotificationModalProps {
  open: boolean;
  initialPreferences: NotificationPreferences | null;
  onClose: () => void;
  onSavePreferences: (prefs: NotificationPreferences) => void;
}

const TOPIC_OPTIONS = CATEGORY_OPTIONS.filter(
  (c): c is { id: Exclude<NewsCategory, 'all'>; label: string } => c.id !== 'all'
);

export function NotificationModal({
  open,
  initialPreferences,
  onClose,
  onSavePreferences,
}: NotificationModalProps) {
  const [email, setEmail] = useState(initialPreferences?.email ?? '');
  const [browserAlert, setBrowserAlert] = useState(
    initialPreferences?.channels.browser ?? true
  );
  const [emailDigest, setEmailDigest] = useState(
    initialPreferences?.channels.emailDigest ?? true
  );
  const [topics, setTopics] = useState<Array<Exclude<NewsCategory, 'all'>>>(
    initialPreferences?.topics ?? ['update', 'cards', 'maintenance']
  );
  const [emailError, setEmailError] = useState<string | undefined>();
  const [topicsError, setTopicsError] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setEmail(initialPreferences?.email ?? '');
    setBrowserAlert(initialPreferences?.channels.browser ?? true);
    setEmailDigest(initialPreferences?.channels.emailDigest ?? true);
    setTopics(initialPreferences?.topics ?? ['update', 'cards', 'maintenance']);
    setEmailError(undefined);
    setTopicsError(undefined);
    setSubmitted(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const toggleTopic = (topicId: Exclude<NewsCategory, 'all'>) => {
    setTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((item) => item !== topicId)
        : [...prev, topicId]
    );
    setTopicsError(undefined);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateSubscriptionForm({ email, topics });

    if (!validation.valid) {
      setEmailError(validation.emailError);
      setTopicsError(validation.topicsError);
      return;
    }

    setEmailError(undefined);
    setTopicsError(undefined);

    onSavePreferences({
      email: email.trim(),
      channels: {
        browser: browserAlert,
        emailDigest,
      },
      topics,
      updatedAt: new Date().toISOString(),
    });
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-xl border border-white/15 bg-[#0D141F] shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Bell className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <h2
              id="subscribe-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              Đăng ký nhận thông báo
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ đăng ký thông báo"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141D2C] text-slate-300 hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-5 px-6 py-7">
            <div className="flex items-start gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-white">
                  Đã lưu cấu hình thông báo thành công
                </p>
                <p className="text-slate-300">
                  Các tin mới về{' '}
                  <span className="font-medium text-emerald-300">
                    {topics.length} chuyên mục
                  </span>{' '}
                  sẽ được gửi tới <span className="font-mono text-white">{email}</span>.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="rounded-lg border border-white/15 bg-[#131C2B] px-4 py-2 text-sm font-medium text-slate-200 hover:border-white/30 cursor-pointer min-h-[40px]"
              >
                Chỉnh sửa lại
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-[#04120B] hover:bg-emerald-300 cursor-pointer min-h-[40px]"
              >
                Hoàn tất
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5 px-6 py-6">
            <div>
              <label
                htmlFor="subscribe-email-input"
                className="block text-sm font-medium text-slate-200"
              >
                Địa chỉ email nhận bản tin
              </label>
              <input
                id="subscribe-email-input"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(undefined);
                }}
                placeholder="hlv@example.com"
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'subscribe-email-error' : undefined}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#101722] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none min-h-[44px]"
              />
              {emailError && (
                <p
                  id="subscribe-email-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-rose-400"
                >
                  {emailError}
                </p>
              )}
            </div>

            <fieldset className="space-y-2.5">
              <legend className="text-sm font-medium text-slate-200">
                Chuyên mục theo dõi
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {TOPIC_OPTIONS.map((topic) => {
                  const checked = topics.includes(topic.id);
                  return (
                    <label
                      key={topic.id}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm transition-colors min-h-[42px] ${
                        checked
                          ? 'border-emerald-400/50 bg-emerald-500/10 text-emerald-200'
                          : 'border-white/10 bg-[#101722] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTopic(topic.id)}
                        className="h-4 w-4 accent-emerald-400"
                      />
                      <span>{topic.label}</span>
                    </label>
                  );
                })}
              </div>
              {topicsError && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {topicsError}
                </p>
              )}
            </fieldset>

            <fieldset className="space-y-2 border-t border-white/10 pt-4">
              <legend className="text-sm font-medium text-slate-200">
                Hình thức nhắc nhở
              </legend>
              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#101722] px-3.5 py-2.5 text-sm text-slate-200">
                <span>Cảnh báo nhanh lịch bảo trì trước 30 phút</span>
                <input
                  type="checkbox"
                  checked={browserAlert}
                  onChange={(e) => setBrowserAlert(e.target.checked)}
                  className="h-4 w-4 accent-emerald-400"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#101722] px-3.5 py-2.5 text-sm text-slate-200">
                <span>Tổng hợp bản cập nhật & sự kiện cuối tuần qua email</span>
                <input
                  type="checkbox"
                  checked={emailDigest}
                  onChange={(e) => setEmailDigest(e.target.checked)}
                  className="h-4 w-4 accent-emerald-400"
                />
              </label>
            </fieldset>

            <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/15 bg-[#131C2B] px-4 py-2 text-sm font-medium text-slate-200 hover:border-white/30 cursor-pointer min-h-[42px]"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-lg bg-emerald-400 px-5 py-2 text-sm font-semibold text-[#04120B] hover:bg-emerald-300 cursor-pointer min-h-[42px]"
              >
                Lưu đăng ký
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
