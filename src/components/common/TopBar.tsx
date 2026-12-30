import { ArrowLeft, BookOpen, Gift, RotateCcw, Undo2 } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useGameStore } from '../../store/useGameStore';

interface TopBarProps {
  showRules: boolean;
  onToggleRules: () => void;
  onRequestReset: () => void;
}

export function TopBar({
  showRules,
  onToggleRules,
  onRequestReset,
}: TopBarProps) {
  const { t, locale, setLocale } = useTranslation();
  const phase = useGameStore((s) => s.phase);
  const playersCount = useGameStore((s) => s.players.length);
  const historyLength = useGameStore((s) => s.historyStack.length);
  const undo = useGameStore((s) => s.undo);

  const canUndo = phase !== 'SETUP' && historyLength > 0;
  const canReset = phase !== 'SETUP' || playersCount > 0;

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-rose-500 to-fuchsia-600 text-slate-950 shadow-lg shadow-rose-500/25">
            <Gift className="h-6 w-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {t.app.title}
              </span>
              <span className="hidden text-sm font-semibold text-amber-300/90 md:inline">
                {t.app.subtitle}
              </span>
            </div>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Segmented TH / EN Toggle */}
          <div
            className="inline-flex items-center rounded-xl border border-white/15 bg-slate-900/90 p-1"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLocale('th')}
              aria-pressed={locale === 'th'}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold transition-all cursor-pointer ${
                locale === 'th'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              🇹🇭 ไทย
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold transition-all cursor-pointer ${
                locale === 'en'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              🇬🇧 EN
            </button>
          </div>

          {/* Rules Page Toggle */}
          <button
            type="button"
            onClick={onToggleRules}
            aria-pressed={showRules}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-bold transition cursor-pointer ${
              showRules
                ? 'border-amber-400/60 bg-amber-400 text-slate-950 shadow-sm'
                : 'border-white/15 bg-slate-800/90 text-slate-100 hover:bg-slate-700'
            }`}
          >
            {showRules ? (
              <>
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">{t.app.backToGameBtn}</span>
              </>
            ) : (
              <>
                <BookOpen className="h-4 w-4" />
                <span className="hidden sm:inline">{t.app.rulesBtn}</span>
              </>
            )}
          </button>

          {/* Undo Button */}
          {phase !== 'SETUP' && (
            <button
              type="button"
              onClick={undo}
              disabled={!canUndo}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-800/90 px-3.5 py-2 text-sm font-bold text-slate-100 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <Undo2 className="h-4 w-4" />
              <span className="hidden sm:inline">{t.app.undo}</span>
            </button>
          )}

          {/* Reset Button */}
          <button
            type="button"
            onClick={onRequestReset}
            disabled={!canReset}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/15 px-3.5 py-2 text-sm font-bold text-rose-200 transition hover:bg-rose-500/25 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="hidden sm:inline">{t.app.reset}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
