import { useEffect, useId, useRef, useState } from 'react';
import { Gift, X } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';

interface ActionModalProps {
  open: boolean;
  playerName: string;
  onClose: () => void;
  onSubmit: (giftName: string) => void;
}

export function ActionModal({
  open,
  playerName,
  onClose,
  onSubmit,
}: ActionModalProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [giftName, setGiftName] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setGiftName('');
      setError(false);
      if (!dialog.open) {
        dialog.showModal();
      }
      // Ensure immediate focus for fast MC typing
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = giftName.trim();
    if (!trimmed) {
      setError(true);
      inputRef.current?.focus();
      return;
    }
    onSubmit(trimmed);
    setGiftName('');
    setError(false);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-full max-w-lg rounded-3xl border border-white/15 bg-slate-900 p-0 text-slate-100 shadow-2xl"
    >
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 text-slate-950 shadow-lg">
              <Gift className="h-6 w-6 stroke-[2.4]" />
            </div>
            <div>
              <h1 id={titleId} className="text-2xl font-extrabold text-white">
                {t.game.modalOpenTitle}
              </h1>
              <p className="text-sm font-semibold text-amber-300">
                {t.game.modalOpenSubtitle(playerName)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.app.cancel}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <input
              ref={inputRef}
              type="text"
              autoFocus
              value={giftName}
              onChange={(e) => {
                setGiftName(e.target.value);
                if (error) setError(false);
              }}
              placeholder={t.game.modalGiftPlaceholder}
              className="w-full rounded-2xl border border-white/20 bg-slate-950 px-4 py-4 text-lg font-bold text-white placeholder:font-normal placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/35"
            />
            {error && (
              <p className="mt-2 text-sm font-semibold text-rose-400">
                {t.game.modalGiftRequiredError}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 bg-slate-800 px-5 py-3 text-sm font-bold text-slate-200 transition hover:bg-slate-700 cursor-pointer"
            >
              {t.app.cancel}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:brightness-110 cursor-pointer"
            >
              {t.game.modalSubmitBtn}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
