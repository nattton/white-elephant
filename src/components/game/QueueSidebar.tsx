import { Check, Clock, Gift, ListOrdered, Sparkles } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useGameStore } from '../../store/useGameStore';

export function QueueSidebar() {
  const { t } = useTranslation();
  const players = useGameStore((s) => s.players);
  const gifts = useGameStore((s) => s.gifts);
  const activePlayerId = useGameStore((s) => s.activePlayerId);
  const currentTurnOrder = useGameStore((s) => s.currentTurnOrder);
  const phase = useGameStore((s) => s.phase);

  const giftMap = new Map(gifts.map((g) => [g.id, g]));

  return (
    <aside className="flex flex-col rounded-3xl border border-white/10 bg-slate-900/75 p-5 shadow-2xl backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
            <ListOrdered className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-extrabold text-white">
            {t.game.queueTitle}
          </h2>
        </div>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-bold text-slate-300">
          {players.length}
        </span>
      </div>

      <ol className="flex max-h-[calc(100vh-290px)] flex-col gap-2 overflow-y-auto pr-1">
        {players.map((player) => {
          const isActive = player.id === activePlayerId;
          const hasPlayed =
            phase === 'FINAL_TURN' ||
            phase === 'FINISHED' ||
            player.turnOrder < currentTurnOrder ||
            (player.turnOrder === currentTurnOrder &&
              player.currentGiftId !== null);
          const currentGift = player.currentGiftId
            ? giftMap.get(player.currentGiftId)
            : undefined;

          return (
            <li
              key={player.id}
              className={`rounded-2xl border px-3.5 py-3 transition ${
                isActive
                  ? 'border-amber-400/70 bg-amber-400/15 shadow-md shadow-amber-500/10'
                  : hasPlayed
                    ? 'border-white/10 bg-slate-950/65'
                    : 'border-white/5 bg-slate-950/35 opacity-75'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                      isActive
                        ? 'bg-amber-400 text-slate-950'
                        : hasPlayed
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {player.turnOrder}
                  </span>
                  <span className="truncate text-base font-bold text-white">
                    {player.name}
                  </span>
                </div>

                {isActive ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
                    <Sparkles className="h-3 w-3" />
                    {t.game.queuePlayingTag}
                  </span>
                ) : hasPlayed ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                    <Check className="h-3 w-3" />
                    {t.game.queueDoneTag}
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-400">
                    <Clock className="h-3 w-3" />
                    {t.game.queueWaitingTag}
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center gap-1.5 pl-9 text-xs font-medium text-slate-400">
                <Gift className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                <span
                  className={`truncate ${currentGift ? 'text-slate-200' : 'italic text-slate-500'}`}
                >
                  {currentGift ? currentGift.name : t.game.queueNoGift}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
