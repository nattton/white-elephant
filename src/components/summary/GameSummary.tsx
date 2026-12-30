import { useState } from 'react';
import {
  Check,
  Copy,
  Flame,
  Lock,
  PartyPopper,
  RotateCcw,
  Trophy,
  Users,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useGameStore } from '../../store/useGameStore';

interface GameSummaryProps {
  onPlayAgain: () => void;
}

export function GameSummary({ onPlayAgain }: GameSummaryProps) {
  const { t } = useTranslation();
  const players = useGameStore((s) => s.players);
  const gifts = useGameStore((s) => s.gifts);
  const maxSteals = useGameStore((s) => s.config.maxSteals);
  const lastAction = useGameStore((s) => s.lastAction);

  const [copied, setCopied] = useState(false);

  const giftMap = new Map(gifts.map((g) => [g.id, g]));
  const totalSteals = gifts.reduce((sum, g) => sum + g.stealCount, 0);
  const lockedCount = gifts.filter((g) => g.isLocked).length;

  const mostStolenGift = gifts.reduce<(typeof gifts)[number] | null>(
    (best, g) => {
      if (g.stealCount === 0) return best;
      if (!best || g.stealCount > best.stealCount) return g;
      return best;
    },
    null,
  );

  const handleCopySummary = async () => {
    const lines: string[] = [
      t.summary.clipboardHeader,
      t.summary.clipboardStatsLine(players.length, totalSteals),
    ];

    if (mostStolenGift) {
      lines.push(
        t.summary.clipboardMostStolenLine(
          mostStolenGift.name,
          mostStolenGift.stealCount,
        ),
      );
    }

    lines.push('');
    players.forEach((player) => {
      const gift = player.currentGiftId
        ? giftMap.get(player.currentGiftId)
        : undefined;
      lines.push(
        t.summary.clipboardRow(
          player.turnOrder,
          player.name,
          gift?.name ?? '—',
        ),
      );
    });

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for non-secure contexts
      const textarea = document.createElement('textarea');
      textarea.value = lines.join('\n');
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Hero Banner */}
      <section className="rounded-3xl border border-amber-400/40 bg-gradient-to-br from-amber-500/20 via-slate-900/90 to-emerald-500/15 p-7 shadow-2xl sm:p-9">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 px-4 py-1.5 text-sm font-extrabold text-amber-200">
              <PartyPopper className="h-4 w-4" />
              {t.actionLog(lastAction)}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t.summary.heading}
            </h1>
            <p className="text-base text-slate-300 sm:text-lg">
              {t.summary.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 px-6 py-3.5 text-base font-extrabold text-slate-950 shadow-xl shadow-amber-500/20 transition hover:brightness-110 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-5 w-5 stroke-[2.5]" />
                  {t.summary.copiedFeedback}
                </>
              ) : (
                <>
                  <Copy className="h-5 w-5" />
                  {t.summary.copyBtn}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onPlayAgain}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-800/90 px-5 py-3.5 text-base font-bold text-white transition hover:bg-slate-700 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              {t.summary.playAgainBtn}
            </button>
          </div>
        </div>
      </section>

      {/* Fun Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-400">
            <Users className="h-4 w-4 text-sky-400" />
            {t.summary.statTotalPlayers}
          </div>
          <div className="mt-2 text-3xl font-extrabold text-white">
            {players.length}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-400">
            <Flame className="h-4 w-4 text-rose-400" />
            {t.summary.statTotalSteals}
          </div>
          <div className="mt-2 text-3xl font-extrabold text-white">
            {totalSteals}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-400">
            <Trophy className="h-4 w-4 text-amber-400" />
            {t.summary.statMostStolen}
          </div>
          <div className="mt-2 truncate text-xl font-extrabold text-amber-300">
            {mostStolenGift ? mostStolenGift.name : t.summary.statNoSteals}
          </div>
          {mostStolenGift && (
            <div className="mt-0.5 text-xs font-semibold text-slate-400">
              {t.summary.statStealTimes(mostStolenGift.stealCount)}
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-400">
            <Lock className="h-4 w-4 text-emerald-400" />
            {t.summary.statLockedGifts}
          </div>
          <div className="mt-2 text-3xl font-extrabold text-white">
            {lockedCount}
          </div>
        </div>
      </section>

      {/* Final Results Table */}
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10 bg-slate-950/70 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                <th className="px-6 py-4">{t.summary.tableOrder}</th>
                <th className="px-6 py-4">{t.summary.tablePlayer}</th>
                <th className="px-6 py-4">{t.summary.tableFinalGift}</th>
                <th className="px-6 py-4">{t.summary.tableSteals}</th>
                <th className="px-6 py-4">{t.summary.tableStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-base">
              {players.map((player) => {
                const gift = player.currentGiftId
                  ? giftMap.get(player.currentGiftId)
                  : undefined;
                return (
                  <tr
                    key={player.id}
                    className="transition hover:bg-white/[0.03]"
                  >
                    <td className="px-6 py-4 font-extrabold text-amber-300">
                      #{player.turnOrder}
                    </td>
                    <td className="px-6 py-4 font-bold text-white">
                      {player.name}
                    </td>
                    <td className="px-6 py-4 font-extrabold text-emerald-200">
                      {gift?.name ?? '—'}
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-300">
                      {gift ? `${gift.stealCount}/${maxSteals}` : '—'}
                    </td>
                    <td className="px-6 py-4">
                      {gift?.isLocked ? (
                        <span className="inline-flex items-center rounded-full bg-rose-500/20 px-3 py-1 text-xs font-extrabold text-rose-200">
                          {t.summary.statusLocked}
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-slate-300">
                          {t.summary.statusUnlocked}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
