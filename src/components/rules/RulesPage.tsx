import {
  ArrowLeft,
  Ban,
  BookOpen,
  Crown,
  Flame,
  Gift,
  ListChecks,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { useGameStore } from '../../store/useGameStore';

interface RulesPageProps {
  onBack: () => void;
}

export function RulesPage({ onBack }: RulesPageProps) {
  const { t } = useTranslation();
  const config = useGameStore((s) => s.config);

  const walkthroughSteps = [
    {
      num: 1,
      title: t.rules.walkthrough.s1Title,
      desc: t.rules.walkthrough.s1Desc,
    },
    {
      num: 2,
      title: t.rules.walkthrough.s2Title,
      desc: t.rules.walkthrough.s2Desc,
    },
    {
      num: 3,
      title: t.rules.walkthrough.s3Title,
      desc: t.rules.walkthrough.s3Desc,
    },
    {
      num: 4,
      title: t.rules.walkthrough.s4Title,
      desc: t.rules.walkthrough.s4Desc,
    },
    {
      num: 5,
      title: t.rules.walkthrough.s5Title,
      desc: config.allowFinalTurn
        ? t.rules.walkthrough.s5DescFinalOn
        : t.rules.walkthrough.s5DescFinalOff,
    },
  ];

  const ruleCards = [
    {
      icon: Gift,
      accent:
        'from-amber-400/20 to-orange-500/15 border-amber-400/35 text-amber-300',
      title: t.rules.steps.openOrStealTitle,
      desc: t.rules.steps.openOrStealDesc,
    },
    {
      icon: Flame,
      accent:
        'from-rose-500/20 to-pink-500/15 border-rose-400/35 text-rose-300',
      title: t.rules.steps.stealChainTitle,
      desc: t.rules.steps.stealChainDesc,
    },
    {
      icon: Ban,
      accent:
        'from-indigo-500/20 to-violet-500/15 border-indigo-400/35 text-indigo-300',
      title: t.rules.steps.noStealBackTitle,
      desc: t.rules.steps.noStealBackDesc,
    },
    {
      icon: Lock,
      accent:
        'from-emerald-500/20 to-teal-500/15 border-emerald-400/35 text-emerald-300',
      title: t.rules.steps.lockRuleTitle(config.maxSteals),
      desc: t.rules.steps.lockRuleDesc(config.maxSteals),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900/95 via-indigo-950/60 to-slate-900/90 p-7 shadow-2xl sm:p-9">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-200">
              <BookOpen className="h-3.5 w-3.5" />
              {t.rules.houseRulesBadge}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t.rules.heading}
            </h1>
            <p className="max-w-2xl text-base text-slate-300 sm:text-lg">
              {t.rules.subheading}
            </p>

            {/* Live Active House Rules Pills */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-4 py-1.5 text-sm font-bold text-emerald-200">
                {t.rules.maxStealsPill(config.maxSteals)}
              </span>
              <span
                className={`rounded-full border px-4 py-1.5 text-sm font-bold ${
                  config.allowFinalTurn
                    ? 'border-amber-400/40 bg-amber-400/15 text-amber-200'
                    : 'border-white/15 bg-slate-800/80 text-slate-300'
                }`}
              >
                {config.allowFinalTurn
                  ? t.rules.finalTurnOnPill
                  : t.rules.finalTurnOffPill}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 px-6 py-3.5 text-base font-extrabold text-slate-950 shadow-xl shadow-amber-500/20 transition hover:brightness-110 md:self-center cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5 stroke-[2.5]" />
            {t.rules.backBtn}
          </button>
        </div>
      </section>

      {/* How to Play: Step by Step */}
      <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-300">
            <ListChecks className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">
              {t.rules.walkthroughTitle}
            </h2>
            <p className="text-sm text-slate-400 sm:text-base">
              {t.rules.walkthroughSubtitle}
            </p>
          </div>
        </div>

        <ol className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-5">
          {walkthroughSteps.map((step) => (
            <li
              key={step.num}
              className="relative flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-slate-950/70 p-4 transition hover:border-amber-400/40"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-sm font-black text-slate-950 shadow-md shadow-amber-500/20">
                  {step.num}
                </span>
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  {t.rules.walkthrough.stepLabel(step.num)}
                </span>
              </div>
              <h3 className="text-base font-extrabold leading-snug text-white">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4 Core Rule Cards */}
      <section className="space-y-4">
        <h2 className="px-1 text-xl font-extrabold text-white sm:text-2xl">
          {t.rules.stepsTitle}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {ruleCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br ${card.accent}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-white">
                    {card.title}
                  </h3>
                </div>
                <p className="text-base leading-relaxed text-slate-300">
                  {card.desc}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Special Final Turn Card */}
      <section
        className={`rounded-3xl border p-6 shadow-xl sm:p-7 ${
          config.allowFinalTurn
            ? 'border-amber-400/40 bg-gradient-to-r from-amber-500/15 via-slate-900/90 to-rose-500/15'
            : 'border-white/10 bg-slate-900/60 opacity-85'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300">
              <Crown className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">
              {t.rules.finalTurnTitle}
            </h2>
          </div>

          <span
            className={`rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${
              config.allowFinalTurn
                ? 'bg-emerald-500/20 text-emerald-200'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            {config.allowFinalTurn
              ? t.rules.statusEnabled
              : t.rules.statusDisabled}
          </span>
        </div>

        <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
          {config.allowFinalTurn
            ? t.rules.finalTurnEnabledDesc
            : t.rules.finalTurnDisabledDesc}
        </p>
      </section>

      {/* Party Quick Tips */}
      <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2.5 text-lg font-extrabold text-white">
          <Sparkles className="h-5 w-5 text-amber-300" />
          {t.rules.quickTipsTitle}
        </div>
        <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {[t.rules.tip1, t.rules.tip2, t.rules.tip3].map((tip, idx) => (
            <li
              key={idx}
              className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm font-medium leading-relaxed text-slate-300"
            >
              {tip}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
