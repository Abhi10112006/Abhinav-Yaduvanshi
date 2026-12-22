import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  id?: string;
}

interface GlassSegmentedProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  layoutId: string;
  tone?: 'light' | 'dark';
  ariaLabel: string;
}

export function GlassSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  tone = 'light',
  ariaLabel,
}: GlassSegmentedProps<T>) {
  return (
    <div
      className={`glass-segmented ${tone === 'dark' ? 'glass-segmented-dark' : 'glass-segmented-light'}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            id={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`glass-seg-btn ${active ? 'is-active' : ''}`}
            onClick={() => onChange(opt.value)}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className={tone === 'dark' ? 'glass-seg-lens-dark' : 'glass-seg-lens-light'}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

interface GlassSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  id?: string;
  ariaLabel: string;
}

export function GlassSwitch({ checked, onChange, id, ariaLabel }: GlassSwitchProps) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      className={`glass-switch ${checked ? 'is-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <motion.span
        className="glass-switch-thumb"
        layout
        animate={{ x: checked ? 26 : 0 }}
        transition={{ type: 'spring', stiffness: 520, damping: 30 }}
      />
    </button>
  );
}

interface GlassSliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (next: number) => void;
}

export function GlassSlider({
  id,
  label,
  value,
  min,
  max,
  unit = '',
  onChange,
}: GlassSliderProps) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="glass-slider-wrap">
      <div className="glass-slider-head">
        <label htmlFor={id} className="mono-label mono-dark">
          {label}
        </label>
        <span className="mono-label mono-dark mono-tabular">
          {value}
          {unit}
        </span>
      </div>
      <div className="glass-slider-track">
        <div className="glass-slider-rail">
          <div className="glass-slider-fill" style={{ width: `${pct}%` }} />
        </div>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          value={value}
          className="glass-slider-input"
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <span className="glass-slider-knob" style={{ left: `${pct}%` }} aria-hidden="true" />
      </div>
    </div>
  );
}

export function GlassBadge({
  tone = 'light',
  children,
}: {
  tone?: 'light' | 'dark';
  children: ReactNode;
}) {
  return (
    <span className={`lg-badge ${tone === 'dark' ? 'lg-badge-dark' : 'lg-badge-light'}`}>
      {children}
    </span>
  );
}
