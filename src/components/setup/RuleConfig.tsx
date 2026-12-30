import { Crown, Flame, Settings2 } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useGameStore } from '../../store/useGameStore';

export function RuleConfig() {
  const { t } = useTranslation();
  const config = useGameStore((s) => s.config);
  const updateConfig = useGameStore((s) => s.updateConfig);

  const stealOptions = [1, 2, 3, 4, 5];

  return (
    <section className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-slate-900/75 p-6 shadow-2xl backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300">
          <Settings2 className="h-5 w-5" />
        </div>
        <h2 className="text-xl font-extrabold text-white">
          {t.setup.rulesTitle}
        </h2>
      </div>

      {/* Max Steals */}
      <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
        <div className="flex items-start gap-3">
          <Flame className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div className="flex-1">
            <div className="text-base font-bold text-white">
              {t.setup.maxStealsLabel}
            </div>
            <p className="mt-1 text-sm text-slate-400">
              {t.setup.maxStealsDesc}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-2">
              {stealOptions.map((val) => {
                const active = config.maxSteals === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => updateConfig({ maxSteals: val })}
                    aria-pressed={active}
                    className={`h-11 min-w-12 rounded-xl px-4 text-base font-extrabold transition cursor-pointer ${
                      active
                        ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/25'
                        : 'border border-white/15 bg-slate-900 text-slate-300 hover:border-amber-400/40 hover:text-white'
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Player #1 Final Turn Toggle */}
      <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Crown className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <div>
              <div className="text-base font-bold text-white">
                {t.setup.finalTurnLabel}
              </div>
              <p className="mt-1 text-sm text-slate-400">
                {t.setup.finalTurnDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={config.allowFinalTurn}
            onClick={() =>
              updateConfig({ allowFinalTurn: !config.allowFinalTurn })
            }
            className={`relative mt-1 inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              config.allowFinalTurn ? 'bg-emerald-500' : 'bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-md transition-transform ${
                config.allowFinalTurn ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
