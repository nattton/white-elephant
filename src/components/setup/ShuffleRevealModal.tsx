import { useEffect, useId, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Check, Dices, FastForward, Shuffle, Sparkles, X } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import type { Player } from '../../types/game';

interface ShuffleRevealModalProps {
  open: boolean;
  players: Player[];
  shuffleRound: number;
  onShuffleAgain: () => void;
  onClose: () => void;
}

function fireFirstTurnPop() {
  confetti({
    particleCount: 45,
    spread: 60,
    origin: { y: 0.45 },
    colors: ['#fbbf24', '#f43f5e', '#34d399', '#38bdf8'],
  });
}

function fireCompleteBurst() {
  confetti({
    particleCount: 80,
    spread: 85,
    origin: { y: 0.55 },
    colors: ['#fbbf24', '#f43f5e', '#34d399', '#a855f7'],
  });
}

export function ShuffleRevealModal({
  open,
  players,
  shuffleRound,
  onShuffleAgain,
  onClose,
}: ShuffleRevealModalProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const [isRolling, setIsRolling] = useState(true);
  const [rollingName, setRollingName] = useState('');
  const [revealedCount, setRevealedCount] = useState(0);

  // Sync native <dialog> open/close state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Run the drumroll -> one-by-one reveal sequence whenever opened or re-shuffled
  useEffect(() => {
    if (!open || players.length === 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsRolling(false);
      setRevealedCount(players.length);
      return;
    }

    setIsRolling(true);
    setRevealedCount(0);
    setRollingName(players[0]?.name ?? '');

    // Rapidly cycle random names during the initial suspense drumroll
    const rollInterval = window.setInterval(() => {
      const randomIdx = Math.floor(Math.random() * players.length);
      setRollingName(players[randomIdx]?.name ?? '');
    }, 65);

    let revealInterval: number | undefined;

    const startRevealTimeout = window.setTimeout(() => {
      window.clearInterval(rollInterval);
      setIsRolling(false);

      // Reveal #1 immediately right as the drumroll stops
      setRevealedCount(1);
      fireFirstTurnPop();

      if (players.length === 1) {
        return;
      }

      // Scale reveal speed so small groups feel dramatic and large groups stay snappy
      const stepMs = Math.max(
        240,
        Math.min(780, Math.floor(6200 / players.length)),
      );
      let current = 1;

      revealInterval = window.setInterval(() => {
        current += 1;
        setRevealedCount(current);

        if (current >= players.length) {
          window.clearInterval(revealInterval);
          fireCompleteBurst();
        }
      }, stepMs);
    }, 750);

    return () => {
      window.clearInterval(rollInterval);
      window.clearTimeout(startRevealTimeout);
      if (revealInterval !== undefined) {
        window.clearInterval(revealInterval);
      }
    };
  }, [open, shuffleRound, players]);

  const isComplete = !isRolling && revealedCount >= players.length;
  const latestRevealed =
    !isRolling && revealedCount > 0 ? players[revealedCount - 1] : null;

  const handleSkip = () => {
    setIsRolling(false);
    setRevealedCount(players.length);
    fireCompleteBurst();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-full max-w-4xl rounded-3xl border border-amber-400/35 bg-slate-900 p-0 text-slate-100 shadow-2xl"
    >
      <div className="flex flex-col gap-6 p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-slate-950 shadow-lg shadow-amber-500/25">
              <Dices
                className={`h-6 w-6 stroke-[2.4] ${isRolling ? 'animate-spin' : ''}`}
              />
            </div>
            <div>
              <h1
                id={titleId}
                className="text-2xl font-extrabold text-white sm:text-3xl"
              >
                {isComplete
                  ? t.setup.shuffleCompleteTitle
                  : t.setup.shuffleModalTitle}
              </h1>
              <p className="text-sm font-semibold text-amber-300">
                {isRolling
                  ? t.setup.shuffleRolling
                  : t.setup.shuffleProgress(revealedCount, players.length)}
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

        {/* Big Spotlight Stage */}
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/35 bg-gradient-to-br from-indigo-950/90 via-slate-950 to-rose-950/70 px-6 py-8 text-center shadow-inner sm:py-10">
          {isRolling ? (
            <div className="flex flex-col items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                {t.setup.shuffleRolling}
              </span>
              <div className="animate-slot-pulse text-4xl font-extrabold tracking-tight text-white/90 blur-[0.4px] sm:text-5xl">
                {rollingName || '...'}
              </div>
            </div>
          ) : latestRevealed ? (
            <div
              key={`${shuffleRound}-${latestRevealed.id}`}
              className="animate-pop-reveal flex flex-col items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-400/20 px-4 py-1.5 text-sm font-extrabold text-amber-200">
                <Sparkles className="h-4 w-4" />
                {t.setup.shuffleNextSpotlight(latestRevealed.turnOrder)}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="rounded-2xl bg-amber-400 px-4 py-1.5 text-2xl font-black text-slate-950 shadow-lg shadow-amber-500/30 sm:text-3xl">
                  #{latestRevealed.turnOrder}
                </span>
                <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-rose-200 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl">
                  {latestRevealed.name}
                </span>
              </div>
            </div>
          ) : null}
        </div>

        {/* Queue Reveal Grid */}
        <ol className="grid max-h-[300px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
          {players.map((player, index) => {
            const isRevealed = !isRolling && index < revealedCount;
            const isLatest = !isRolling && index === revealedCount - 1;

            if (!isRevealed) {
              return (
                <li
                  key={player.id}
                  className="flex items-center gap-3 rounded-2xl border border-dashed border-white/15 bg-slate-950/45 px-4 py-3 text-slate-500"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-800/80 text-xs font-extrabold text-slate-400">
                    #{player.turnOrder}
                  </span>
                  <span className="text-base font-bold tracking-widest">
                    ???
                  </span>
                </li>
              );
            }

            return (
              <li
                key={`${shuffleRound}-${player.id}`}
                className={`animate-card-reveal flex items-center gap-3 rounded-2xl border px-4 py-3 ${
                  isLatest
                    ? 'border-amber-400 bg-amber-400/20 shadow-lg shadow-amber-500/15'
                    : player.turnOrder === 1
                      ? 'border-amber-400/50 bg-amber-400/10'
                      : 'border-white/15 bg-slate-950/80'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black ${
                    player.turnOrder === 1 || isLatest
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-indigo-500/25 text-indigo-200'
                  }`}
                >
                  #{player.turnOrder}
                </span>
                <span className="truncate text-lg font-extrabold text-white">
                  {player.name}
                </span>
              </li>
            );
          })}
        </ol>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
          {!isComplete ? (
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-800 px-5 py-3 text-sm font-bold text-slate-200 transition hover:bg-slate-700 cursor-pointer"
            >
              <FastForward className="h-4 w-4" />
              {t.setup.shuffleSkipBtn}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onShuffleAgain}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/20 px-5 py-3 text-sm font-bold text-indigo-100 transition hover:bg-indigo-500/30 cursor-pointer"
              >
                <Shuffle className="h-4 w-4" />
                {t.setup.shuffleAgainBtn}
              </button>
              <button
                type="button"
                autoFocus
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 px-6 py-3 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:brightness-110 cursor-pointer"
              >
                <Check className="h-5 w-5 stroke-[2.5]" />
                {t.setup.shuffleDoneBtn}
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
