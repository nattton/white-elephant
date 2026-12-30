import {
  ArrowLeftRight,
  Ban,
  Flame,
  Lock,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import type { GamePhase, Gift, Player } from '../../types/game';

interface GiftCardProps {
  gift: Gift;
  owner: Player | undefined;
  openedBy: Player | undefined;
  activePlayerId: string | null;
  maxSteals: number;
  phase: GamePhase;
  onSteal: (giftId: string) => void;
  onFinalSwap: (giftId: string) => void;
}

export function GiftCard({
  gift,
  owner,
  openedBy,
  activePlayerId,
  maxSteals,
  phase,
  onSteal,
  onFinalSwap,
}: GiftCardProps) {
  const { t } = useTranslation();

  const isFinalTurn = phase === 'FINAL_TURN';
  const isLocked = gift.isLocked;
  const isOwnGift = gift.currentOwnerId === activePlayerId;
  const isNoStealBack =
    !isFinalTurn && gift.lastStolenFromId === activePlayerId;

  const isDimmed = isLocked || isNoStealBack;
  const canInteract = !isLocked && !isOwnGift && !isNoStealBack;

  const handleAction = () => {
    if (!canInteract) return;
    if (isFinalTurn) {
      onFinalSwap(gift.id);
    } else {
      onSteal(gift.id);
    }
  };

  return (
    <article
      className={`flex flex-col justify-between rounded-3xl border p-5 transition-all ${
        isLocked
          ? 'border-slate-700/70 bg-slate-900/45 opacity-60'
          : isNoStealBack
            ? 'border-rose-500/30 bg-slate-900/50 opacity-65'
            : isOwnGift
              ? 'border-emerald-400/45 bg-emerald-950/25 shadow-lg shadow-emerald-950/30'
              : 'border-white/15 bg-slate-900/85 shadow-xl hover:-translate-y-0.5 hover:border-amber-400/50'
      }`}
    >
      {/* Top Meta: Steal Counter & Progress Pips */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
              isLocked
                ? 'bg-slate-800 text-slate-300'
                : gift.stealCount > 0
                  ? 'bg-amber-400/20 text-amber-200'
                  : 'bg-white/10 text-slate-300'
            }`}
          >
            {isLocked ? (
              <Lock className="h-3.5 w-3.5" />
            ) : (
              <Flame className="h-3.5 w-3.5" />
            )}
            {t.game.stealCountLabel(gift.stealCount, maxSteals)}
          </span>

          {/* Visual steal pips */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: maxSteals }).map((_, idx) => {
              const filled = idx < gift.stealCount;
              return (
                <span
                  key={idx}
                  className={`h-2.5 w-2.5 rounded-full ${
                    filled
                      ? isLocked
                        ? 'bg-rose-400'
                        : 'bg-amber-400 shadow-sm shadow-amber-400/50'
                      : 'bg-slate-700'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Gift Name */}
        <h3 className="mt-4 break-words text-2xl font-extrabold leading-snug text-white">
          {gift.name}
        </h3>

        {/* Owner Info */}
        <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300">
            <User className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.game.ownerLabel}
            </div>
            <div className="truncate text-base font-extrabold text-slate-100">
              {owner?.name ?? '—'}
            </div>
          </div>
        </div>

        {openedBy && (
          <p className="mt-2.5 px-1 text-xs font-medium text-slate-400">
            {t.game.openedByLabel(openedBy.name)}
          </p>
        )}
      </div>

      {/* Bottom Action / Status */}
      <div className="mt-5">
        {isLocked ? (
          <button
            type="button"
            disabled
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-extrabold text-slate-300 cursor-not-allowed"
          >
            <Lock className="h-4 w-4" />
            {t.game.lockedBadge(gift.stealCount, maxSteals)}
          </button>
        ) : isNoStealBack ? (
          <button
            type="button"
            disabled
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-500/35 bg-rose-500/15 px-4 py-3 text-sm font-extrabold text-rose-200 cursor-not-allowed"
          >
            <Ban className="h-4 w-4" />
            {t.game.noStealBackBadge}
          </button>
        ) : isOwnGift ? (
          <div className="flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-3 text-sm font-extrabold text-emerald-200">
            <ShieldCheck className="h-4 w-4" />
            {t.game.yourGiftBadge}
          </div>
        ) : (
          <button
            type="button"
            onClick={handleAction}
            disabled={isDimmed}
            className={`flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-base font-extrabold shadow-lg transition hover:brightness-110 active:scale-[0.98] cursor-pointer ${
              isFinalTurn
                ? 'bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 shadow-amber-500/20'
                : 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-rose-500/25'
            }`}
          >
            {isFinalTurn ? (
              <>
                <ArrowLeftRight className="h-5 w-5" />
                {t.game.swapBtn}
              </>
            ) : (
              <>
                <Flame className="h-5 w-5" />
                {t.game.stealBtn}
              </>
            )}
          </button>
        )}
      </div>
    </article>
  );
}
