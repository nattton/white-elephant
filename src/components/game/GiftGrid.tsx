import { Gift as GiftIcon } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useGameStore } from '../../store/useGameStore';
import { GiftCard } from './GiftCard';

interface GiftGridProps {
  onStealGift: (giftId: string) => void;
  onFinalSwapGift: (giftId: string) => void;
}

export function GiftGrid({ onStealGift, onFinalSwapGift }: GiftGridProps) {
  const { t } = useTranslation();
  const gifts = useGameStore((s) => s.gifts);
  const players = useGameStore((s) => s.players);
  const activePlayerId = useGameStore((s) => s.activePlayerId);
  const maxSteals = useGameStore((s) => s.config.maxSteals);
  const phase = useGameStore((s) => s.phase);

  const playerMap = new Map(players.map((p) => [p.id, p]));

  if (gifts.length === 0) {
    return (
      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-slate-900/40 px-6 py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300">
          <GiftIcon className="h-8 w-8" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-white">
          {t.game.emptyGiftsTitle}
        </h2>
        <p className="mt-2 max-w-md text-base text-slate-400">
          {t.game.emptyGiftsDesc}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {gifts.map((gift) => (
        <GiftCard
          key={gift.id}
          gift={gift}
          owner={playerMap.get(gift.currentOwnerId)}
          openedBy={playerMap.get(gift.openedByPlayerId)}
          activePlayerId={activePlayerId}
          maxSteals={maxSteals}
          phase={phase}
          onSteal={onStealGift}
          onFinalSwap={onFinalSwapGift}
        />
      ))}
    </div>
  );
}
