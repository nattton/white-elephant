import { useEffect, useId, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { AlertTriangle, Play } from 'lucide-react';
import { useTranslation } from './i18n/useTranslation';
import { useGameStore } from './store/useGameStore';
import { TopBar } from './components/common/TopBar';
import { Footer } from './components/common/Footer';
import { PlayerInput } from './components/setup/PlayerInput';
import { RuleConfig } from './components/setup/RuleConfig';
import { TurnBanner } from './components/game/TurnBanner';
import { GiftGrid } from './components/game/GiftGrid';
import { QueueSidebar } from './components/game/QueueSidebar';
import { ActionModal } from './components/game/ActionModal';
import { GameSummary } from './components/summary/GameSummary';
import { RulesPage } from './components/rules/RulesPage';

function fireLockConfetti() {
  confetti({
    particleCount: 75,
    spread: 65,
    origin: { y: 0.65 },
    colors: ['#fbbf24', '#f43f5e', '#34d399', '#38bdf8'],
  });
}

function fireFinaleConfetti() {
  const end = Date.now() + 900;
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#fbbf24', '#f43f5e', '#34d399', '#a855f7'],
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#fbbf24', '#f43f5e', '#34d399', '#a855f7'],
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  frame();
}

export default function App() {
  const { t, locale } = useTranslation();
  const phase = useGameStore((s) => s.phase);
  const players = useGameStore((s) => s.players);
  const activePlayerId = useGameStore((s) => s.activePlayerId);
  const startGame = useGameStore((s) => s.startGame);
  const openNewGift = useGameStore((s) => s.openNewGift);
  const stealGift = useGameStore((s) => s.stealGift);
  const keepCurrentGift = useGameStore((s) => s.keepCurrentGift);
  const finalSwapGift = useGameStore((s) => s.finalSwapGift);
  const resetGame = useGameStore((s) => s.resetGame);

  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [setupError, setSetupError] = useState(false);

  const resetDialogRef = useRef<HTMLDialogElement>(null);
  const resetTitleId = useId();
  const prevPhaseRef = useRef(phase);

  // Keep <html lang> in sync with active locale
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Trigger celebratory confetti when transitioning to FINISHED
  useEffect(() => {
    if (prevPhaseRef.current !== 'FINISHED' && phase === 'FINISHED') {
      fireFinaleConfetti();
    }
    prevPhaseRef.current = phase;
  }, [phase]);

  // Control native Reset confirmation <dialog>
  useEffect(() => {
    const dialog = resetDialogRef.current;
    if (!dialog) return;
    if (isResetModalOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isResetModalOpen]);

  // Clear setup error automatically once >= 2 players exist
  useEffect(() => {
    if (players.length >= 2 && setupError) {
      setSetupError(false);
    }
  }, [players.length, setupError]);

  const activePlayer = players.find((p) => p.id === activePlayerId);

  const handleStartGame = () => {
    const result = startGame();
    if (!result.ok) {
      setSetupError(true);
    } else {
      setSetupError(false);
    }
  };

  const handleOpenNewGift = (giftName: string) => {
    const res = openNewGift(giftName);
    if (res.ok) {
      setIsActionModalOpen(false);
    }
  };

  const handleStealGift = (giftId: string) => {
    const res = stealGift(giftId);
    if (res.ok && res.becameLocked) {
      fireLockConfetti();
    }
  };

  const handleFinalSwapGift = (giftId: string) => {
    const res = finalSwapGift(giftId);
    if (res.ok && res.becameLocked) {
      fireLockConfetti();
    }
  };

  const handleConfirmReset = () => {
    resetGame();
    setIsResetModalOpen(false);
    setIsActionModalOpen(false);
    setShowRules(false);
  };

  return (
    <div className="flex min-h-screen flex-col text-slate-100">
      <TopBar
        showRules={showRules}
        onToggleRules={() => setShowRules((v) => !v)}
        onRequestReset={() => setIsResetModalOpen(true)}
      />

      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {showRules ? (
          <RulesPage onBack={() => setShowRules(false)} />
        ) : (
          <>
            {phase === 'SETUP' && (
              <div className="mx-auto max-w-6xl space-y-6">
                <div className="text-center">
                  <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                    {t.setup.heading}
                  </h1>
                  <p className="mx-auto mt-2.5 max-w-2xl text-base text-slate-300 sm:text-lg">
                    {t.setup.subheading}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <PlayerInput />
                  </div>

                  <div className="flex flex-col gap-6 lg:col-span-5">
                    <RuleConfig />

                    <div className="rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-500/15 to-rose-500/15 p-6 shadow-2xl">
                      <button
                        type="button"
                        onClick={handleStartGame}
                        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 px-6 py-4 text-xl font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 transition hover:scale-[1.01] hover:brightness-110 active:scale-[0.99] cursor-pointer"
                      >
                        <Play className="h-6 w-6 fill-slate-950" />
                        {t.setup.startGameBtn}
                      </button>

                      {setupError && (
                        <p
                          className="mt-3 text-center text-sm font-bold text-rose-300"
                          role="alert"
                        >
                          {t.setup.minPlayersError}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {(phase === 'PLAYING' || phase === 'FINAL_TURN') && (
              <div className="space-y-6">
                <TurnBanner
                  onOpenNewGift={() => setIsActionModalOpen(true)}
                  onKeepGift={() => keepCurrentGift()}
                />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-9">
                    <GiftGrid
                      onStealGift={handleStealGift}
                      onFinalSwapGift={handleFinalSwapGift}
                    />
                  </div>
                  <div className="lg:col-span-3">
                    <QueueSidebar />
                  </div>
                </div>

                <ActionModal
                  open={isActionModalOpen}
                  playerName={activePlayer?.name ?? ''}
                  onClose={() => setIsActionModalOpen(false)}
                  onSubmit={handleOpenNewGift}
                />
              </div>
            )}

            {phase === 'FINISHED' && (
              <GameSummary onPlayAgain={() => setIsResetModalOpen(true)} />
            )}
          </>
        )}
      </main>

      <Footer />

      {/* Native Modal Reset Confirmation Dialog */}
      <dialog
        ref={resetDialogRef}
        aria-labelledby={resetTitleId}
        onClose={() => setIsResetModalOpen(false)}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-full max-w-md rounded-3xl border border-rose-500/30 bg-slate-900 p-0 text-slate-100 shadow-2xl"
      >
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-300">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <h1
                id={resetTitleId}
                className="text-xl font-extrabold text-white"
              >
                {t.app.resetConfirmTitle}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {t.app.resetConfirmMessage}
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              autoFocus
              onClick={() => setIsResetModalOpen(false)}
              className="rounded-xl border border-white/15 bg-slate-800 px-5 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-slate-700 cursor-pointer"
            >
              {t.app.cancel}
            </button>
            <button
              type="button"
              onClick={handleConfirmReset}
              className="rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-rose-500/25 transition hover:bg-rose-400 cursor-pointer"
            >
              {t.app.confirmReset}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
