import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  GripVertical,
  Shuffle,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useGameStore } from '../../store/useGameStore';
import { ShuffleRevealModal } from './ShuffleRevealModal';

export function PlayerInput() {
  const { t } = useTranslation();
  const players = useGameStore((s) => s.players);
  const addPlayersBulk = useGameStore((s) => s.addPlayersBulk);
  const removePlayer = useGameStore((s) => s.removePlayer);
  const clearPlayers = useGameStore((s) => s.clearPlayers);
  const shufflePlayers = useGameStore((s) => s.shufflePlayers);
  const reorderPlayers = useGameStore((s) => s.reorderPlayers);

  const [rawInput, setRawInput] = useState('');
  const [shuffledNotice, setShuffledNotice] = useState(false);
  const [isShuffleModalOpen, setIsShuffleModalOpen] = useState(false);
  const [shuffleRound, setShuffleRound] = useState(0);

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleAdd = () => {
    const added = addPlayersBulk(rawInput);
    if (added > 0) {
      setRawInput('');
    }
  };

  const handleShuffle = () => {
    if (players.length < 2) return;
    shufflePlayers();
    setShuffleRound((r) => r + 1);
    setIsShuffleModalOpen(true);
  };

  const handleCloseShuffleModal = () => {
    setIsShuffleModalOpen(false);
    setShuffledNotice(true);
    window.setTimeout(() => setShuffledNotice(false), 1800);
  };

  const handleDragStart = (
    index: number,
    e: React.DragEvent<HTMLLIElement>,
  ) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (index: number, e: React.DragEvent<HTMLLIElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (
    targetIndex: number,
    e: React.DragEvent<HTMLLIElement>,
  ) => {
    e.preventDefault();
    const fromIndex =
      draggedIndex !== null
        ? draggedIndex
        : Number(e.dataTransfer.getData('text/plain'));
    if (!Number.isNaN(fromIndex) && fromIndex !== targetIndex) {
      reorderPlayers(fromIndex, targetIndex);
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <section className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">
              {t.setup.playersTitle}
            </h2>
          </div>
        </div>

        <span className="rounded-full border border-amber-400/30 bg-amber-400/15 px-3.5 py-1 text-sm font-bold text-amber-200">
          {t.setup.playersCount(players.length)}
        </span>
      </div>

      {/* Multi-line input */}
      <div className="flex flex-col gap-2.5">
        <label
          htmlFor="player-bulk-input"
          className="text-sm font-semibold text-slate-300"
        >
          {t.setup.pasteLabel}
        </label>
        <textarea
          id="player-bulk-input"
          rows={4}
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder={t.setup.pastePlaceholder}
          className="w-full resize-y rounded-2xl border border-white/15 bg-slate-950/80 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
        />

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleAdd}
            disabled={rawInput.trim().length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            {t.setup.addPlayersBtn}
          </button>

          <button
            type="button"
            onClick={handleShuffle}
            disabled={players.length < 2}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/35 bg-indigo-500/20 px-4 py-2.5 text-sm font-bold text-indigo-100 transition hover:bg-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            {shuffledNotice ? (
              <>
                <Check className="h-4 w-4 text-emerald-300" />
                <span className="text-emerald-200">
                  {t.setup.shuffledFeedback}
                </span>
              </>
            ) : (
              <>
                <Shuffle className="h-4 w-4" />
                {t.setup.shuffleBtn}
              </>
            )}
          </button>

          {players.length > 0 && (
            <button
              type="button"
              onClick={clearPlayers}
              className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-800/80 px-3.5 py-2.5 text-xs font-bold text-slate-300 transition hover:border-rose-500/40 hover:bg-rose-500/15 hover:text-rose-200 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {t.setup.clearAllBtn}
            </button>
          )}
        </div>
      </div>

      {/* Player List (Draggable Queue) */}
      {players.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-slate-950/40 px-4 py-8 text-center text-sm text-slate-400">
          {t.setup.emptyPlayersHint}
        </div>
      ) : (
        <div className="space-y-2">
          {players.length >= 2 && (
            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
              <GripVertical className="h-3.5 w-3.5 text-amber-300/80" />
              {t.setup.dragReorderHint}
            </p>
          )}

          <ol className="grid max-h-[340px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
            {players.map((player, index) => {
              const isDragging = draggedIndex === index;
              const isDragTarget =
                dragOverIndex === index &&
                draggedIndex !== null &&
                draggedIndex !== index;

              return (
                <li
                  key={player.id}
                  draggable={players.length >= 2}
                  onDragStart={(e) => handleDragStart(index, e)}
                  onDragOver={(e) => handleDragOver(index, e)}
                  onDragLeave={() => {
                    if (dragOverIndex === index) setDragOverIndex(null);
                  }}
                  onDrop={(e) => handleDrop(index, e)}
                  onDragEnd={handleDragEnd}
                  className={`group flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition-all select-none ${
                    players.length >= 2
                      ? 'cursor-grab active:cursor-grabbing'
                      : ''
                  } ${
                    isDragging
                      ? 'scale-[0.98] border-amber-400/50 bg-slate-900/50 opacity-45'
                      : isDragTarget
                        ? 'scale-[1.01] border-amber-400 bg-amber-400/15 ring-2 ring-amber-400/40'
                        : 'border-white/10 bg-slate-950/70 hover:border-amber-400/35'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {players.length >= 2 && (
                      <GripVertical
                        className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-amber-300"
                        aria-hidden="true"
                      />
                    )}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 text-xs font-extrabold text-amber-300">
                      #{player.turnOrder}
                    </span>
                    <span className="truncate text-base font-bold text-slate-100">
                      {player.name}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5">
                    {players.length >= 2 && (
                      <>
                        <button
                          type="button"
                          onClick={() => reorderPlayers(index, index - 1)}
                          disabled={index === 0}
                          aria-label={t.setup.moveUpAria(player.name)}
                          className="rounded-lg p-1 text-slate-500 transition hover:bg-white/10 hover:text-amber-200 disabled:opacity-25 disabled:hover:bg-transparent cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => reorderPlayers(index, index + 1)}
                          disabled={index === players.length - 1}
                          aria-label={t.setup.moveDownAria(player.name)}
                          className="rounded-lg p-1 text-slate-500 transition hover:bg-white/10 hover:text-amber-200 disabled:opacity-25 disabled:hover:bg-transparent cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => removePlayer(player.id)}
                      aria-label={t.setup.removePlayerAria(player.name)}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-500/20 hover:text-rose-300 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      <ShuffleRevealModal
        open={isShuffleModalOpen}
        players={players}
        shuffleRound={shuffleRound}
        onShuffleAgain={handleShuffle}
        onClose={handleCloseShuffleModal}
      />
    </section>
  );
}
