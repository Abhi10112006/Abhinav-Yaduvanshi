import NumberFlow from '@number-flow/react';
import { motion } from 'framer-motion';
import { CheckCircle2, Flame, Pause, Play, QrCode, ShieldCheck, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { GlassButton } from '@/components/liquid-glass';
import { M3_MOTION } from '@/lib/m3Motion';
import { M3WavyRing } from './M3WavyProgress';

/**
 * Interactive mini Android Material 3 Expressive preview for Pomoelo
 */
function PomoeloPreview() {
  const [running, setRunning] = useState(true);

  return (
    <div className="relative flex flex-col items-center justify-between rounded-[24px] border border-[var(--m3-outline-variant)] bg-gradient-to-b from-[#171214] to-[#0E0C10] p-4 text-white shadow-inner overflow-hidden min-h-[268px]">
      {/* Android 16 Promoted Live Island Pill */}
      <div className="flex w-full items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B4A]/20 px-2.5 py-1 text-[10px] font-mono-tabular text-[#FF9B82] border border-[#FF6B4A]/30">
          <span className="size-1.5 rounded-full bg-[#FF6B4A] animate-pulse" />
          4:00 AM Cycle
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-mono-tabular text-white/75">
          API 36 Live Pill
        </span>
      </div>

      {/* Center M3 Expressive Wavy Circular Focus Ring */}
      <div className="relative my-2 flex items-center justify-center">
        <M3WavyRing progress={0.74} size={122} color="#FF6B4A" active={running} />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono-tabular text-xl font-bold tracking-tight">24:18</span>
          <span className="text-[10px] uppercase tracking-widest text-white/60">
            {running ? 'Focus' : 'Paused'}
          </span>
        </div>
      </div>

      {/* Bottom Interactive Play/Pause Glass Control */}
      <div className="flex w-full items-center justify-between gap-2">
        <div className="text-[11px] text-white/70">
          <span className="font-semibold text-white">Judy 3D</span> · Filament PBR
        </div>
        <GlassButton
          size="sm"
          material="tinted"
          tempo="quick"
          aria-label={running ? 'Pause preview timer' : 'Resume preview timer'}
          icon={running ? <Pause /> : <Play />}
          onClick={() => setRunning((r) => !r)}
          className="bg-[#FF6B4A] text-white"
        >
          {running ? 'Pause' : 'Start'}
        </GlassButton>
      </div>
    </div>
  );
}

/**
 * Interactive Hybrid (Android + Older Web Notice) preview for Abhi's Ledger
 */
function LedgerPreview() {
  const [score, setScore] = useState(94);

  return (
    <div className="relative flex flex-col justify-between rounded-[24px] border border-[var(--m3-outline-variant)] bg-gradient-to-br from-[#0B1412] via-[#0B0F17] to-[#111827] p-4 text-white overflow-hidden min-h-[268px]">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-mono-tabular text-emerald-300 border border-emerald-400/25">
          <ShieldCheck className="size-3" aria-hidden="true" />
          AES-256 · Offline
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-mono-tabular text-white/85">
          v4.0.0
        </span>
      </div>

      {/* Neural Trust Score + Dynamic UPI Card */}
      <div className="my-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          <div className="text-[10px] font-mono-tabular uppercase tracking-wider text-white/60">
            Neural Trust
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-display text-2xl font-bold text-emerald-400">
            <NumberFlow value={score} />
            <span className="text-xs font-normal text-white/50">/100</span>
          </div>
          <button
            type="button"
            onClick={() => setScore((s) => (s === 94 ? 78 : s === 78 ? 98 : 94))}
            className="mt-1.5 text-[10px] font-medium text-emerald-300 underline decoration-emerald-400/40 underline-offset-2 hover:text-emerald-200 cursor-pointer"
          >
            Simulate tier →
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono-tabular uppercase text-white/60">UPI QR</span>
            <QrCode className="size-4 text-sky-400" aria-hidden="true" />
          </div>
          <div>
            <div className="font-mono-tabular text-sm font-semibold">₹ 2,400</div>
            <div className="text-[10px] text-white/55">Auto-locked settle</div>
          </div>
        </div>
      </div>

      {/* Explicit Web Status Bar */}
      <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-400/20 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
        <span className="flex items-center gap-1.5">
          <Smartphone className="size-3.5 shrink-0" aria-hidden="true" />
          <span>APK v4.0 Live</span>
        </span>
        <span className="font-mono-tabular text-[10px] text-amber-200/80">
          Web build outdated · Refresh planned
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive Web App PWA preview for NEET-Daily-Tasks
 */
function DailyTasksPreview() {
  const [doneCount, setDoneCount] = useState(3);
  const exams = ['NEET UG', 'JEE', 'UPSC'] as const;
  const [examIdx, setExamIdx] = useState(0);

  return (
    <div className="relative flex flex-col justify-between rounded-[24px] border border-[var(--m3-outline-variant)] bg-gradient-to-br from-[#0B1222] via-[#0E162B] to-[#131C33] p-4 text-white overflow-hidden min-h-[268px]">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setExamIdx((i) => (i + 1) % exams.length)}
          className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 px-2.5 py-1 text-[10px] font-mono-tabular text-sky-200 border border-sky-400/30 hover:bg-sky-500/30 transition-colors cursor-pointer"
        >
          <span>{exams[examIdx]}</span>
          <span className="opacity-70">↻</span>
        </button>
        <span className="inline-flex items-center gap-1 text-[11px] font-mono-tabular text-amber-300">
          <Flame className="size-3.5" aria-hidden="true" />
          Day <NumberFlow value={42} />/100
        </span>
      </div>

      {/* Checklist Sample */}
      <div className="my-3 space-y-2">
        {[
          'Organic Mechanisms · 45 PYQs',
          'Physics Electrostatics Drill',
          'NCERT Biology Active Recall',
          'Evening Error Log Review',
        ].map((item, idx) => {
          const checked = idx < doneCount;
          return (
            <motion.button
              key={item}
              type="button"
              whileTap={{ scale: 0.98 }}
              transition={M3_MOTION.fastSpatial}
              onClick={() => setDoneCount(checked ? idx : idx + 1)}
              className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-left text-xs transition-colors hover:bg-white/[0.08] cursor-pointer"
            >
              <CheckCircle2
                className={`size-4 shrink-0 transition-colors ${
                  checked ? 'text-sky-400' : 'text-white/25'
                }`}
              />
              <span className={checked ? 'line-through text-white/50' : 'text-white/90'}>
                {item}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[11px] text-white/70">
        <span>Offline PWA · Liquid Glass</span>
        <span className="font-mono-tabular text-sky-300">
          <NumberFlow value={doneCount} /> / 4 completed
        </span>
      </div>
    </div>
  );
}

export function ProjectVisualPreview({ projectId }: { projectId: 'pomoelo' | 'ledger' | 'neet-daily-tasks' }) {
  if (projectId === 'pomoelo') return <PomoeloPreview />;
  if (projectId === 'ledger') return <LedgerPreview />;
  return <DailyTasksPreview />;
}
