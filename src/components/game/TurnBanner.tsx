import { CheckCircle2, Crown, Flame, Gift, Plus, Sparkles } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useGameStore } from '../../store/useGameStore';

interface TurnBannerProps {
  onOpenNewGift: () => void;
  onKeepGift: () => void;
}

export function TurnBanner({ onOpenNewGift, onKeepGift }: TurnBannerProps) {
  const { t } = useTranslation();
  const phase = useGameStore((s) => s.phase);
  const players = useGameStore((s) => s.players);
  const gifts = useGameStore((s) => s.gifts);
  const currentTurnOrder = useGameStore((s) => s.currentTurnOrder);
  const activePlayerId = useGameStore((s) => s.activePlayerId);
  const lastAction = useGameStore((s) => s.lastAction);

  const activePlayer = players.find((p) => p.id === activePlayerId);
  const isFinalTurn = phase === 'FINAL_TURN';
  const isJustStolen =
    !isFinalTurn &&
    activePlayer != null &&
    activePlayer.turnOrder !== currentTurnOrder;

  const actionText = t.actionLog(lastAction);

  return (
    <section
      className={`relative overflow-hidden rounded-3xl border p-6 shadow-2xl sm:p-8 ${
        isFinalTurn
          ? 'border-amber-400/50 bg-gradient-to-br from-amber-500/20 via-slate-900/90 to-rose-500/20'
          : isJustStolen
            ? 'border-rose-500/50 bg-gradient-to-br from-rose-500/20 via-slate-900/90 to-amber-500/15'
            : 'border-white/15 bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-indigo-950/80'
      }`}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Active Player & Status */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {isFinalTurn ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-400/20 px-4 py-1.5 text-sm font-extrabold text-amber-200">
                <Crown className="h-4 w-4" />
                {t.game.finalTurnBadge}
              </span>
            ) : isJustStolen ? (
              <span className="inline-flex animate-pulse items-center gap-2 rounded-full border border-rose-400/60 bg-rose-500/25 px-4 py-1.5 text-sm font-extrabold text-rose-100">
                <Flame className="h-4 w-4 text-rose-300" />
                {t.game.justStolenBadge}
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/15 px-4 py-1.5 text-sm font-extrabold text-sky-200">
                <Sparkles className="h-4 w-4" />
                {t.game.turnBadge(currentTurnOrder, players.length)}
              </span>
            )}

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-slate-300">
              <Gift className="h-3.5 w-3.5 text-amber-300" />
              {t.game.giftsOpenedCounter(gifts.length, players.length)}
            </span>
          </div>

          {isFinalTurn ? (
            <div className="space-y-1.5">
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.game.finalTurnBannerTitle(activePlayer?.name ?? '')}
              </h1>
              <p className="text-base font-medium text-amber-100/90 sm:text-lg">
                {t.game.finalTurnBannerDesc}
              </p>
            </div>
          ) : (
            <h1 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              <span className="text-slate-300">{t.game.currentTurnPrefix}</span>
              <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-rose-300 bg-clip-text text-transparent">
                {activePlayer?.name ?? '—'}
              </span>
            </h1>
          )}
        </div>

        {/* Right: Primary Action CTA */}
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          {isFinalTurn ? (
            <button
              type="button"
              onClick={onKeepGift}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 px-7 py-4 text-lg font-extrabold text-slate-950 shadow-xl shadow-emerald-500/25 transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.99] cursor-pointer"
            >
              <CheckCircle2 className="h-6 w-6 stroke-[2.5]" />
              {t.game.keepGiftBtn}
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenNewGift}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 px-7 py-4 text-lg font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.99] cursor-pointer"
            >
              <Plus className="h-6 w-6 stroke-[2.75]" />
              {t.game.openNewGiftBtn}
            </button>
          )}
        </div>
      </div>

      {/* Latest Action Log Ticker */}
      {actionText && (
        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/65 px-4 py-3">
          <span className="shrink-0 rounded-md bg-white/10 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-slate-300">
            {t.game.latestActionLabel}
          </span>
          <p className="truncate text-sm font-semibold text-slate-100 sm:text-base">
            {actionText}
          </p>
        </div>
      )}
    </section>
  );
}
