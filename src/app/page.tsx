"use client";
import { SidebarUser } from "@/components/ui/sidebar-user";
import { Vortex } from "@/components/ui/vortex";
import React from "react";
import { Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  const isSmall = typeof window !== 'undefined' && window.innerWidth < 640;
  // Defaults aligned with original feel
  const ORIGINAL = React.useMemo(() => ({
    particleCount: isSmall ? 280 : 500,
    baseSpeed: 0.0,
    rangeSpeed: 1.5,
    jitter: 0.0,
    fieldOctaves: 3,
    baseHue: 200,
    baseRadius: 1,
    rangeRadius: 2,
    glow: true,
    colorful: true,
  }), [isSmall]);
  const [particleCount, setParticleCount] = React.useState(ORIGINAL.particleCount);
  const [baseSpeed, setBaseSpeed] = React.useState(ORIGINAL.baseSpeed);
  const [rangeSpeed, setRangeSpeed] = React.useState(ORIGINAL.rangeSpeed);
  const [jitter, setJitter] = React.useState(ORIGINAL.jitter);
  const [fieldOctaves, setFieldOctaves] = React.useState(ORIGINAL.fieldOctaves);
  const [baseHue, setBaseHue] = React.useState(ORIGINAL.baseHue);
  const [baseRadius, setBaseRadius] = React.useState(ORIGINAL.baseRadius);
  const [rangeRadius, setRangeRadius] = React.useState(ORIGINAL.rangeRadius);
  const [glow, setGlow] = React.useState(true);
  const [colorful, setColorful] = React.useState(true);
  const [open, setOpen] = React.useState(false);
  const modalRef = React.useRef<HTMLDivElement | null>(null);
  const previouslyFocusedRef = React.useRef<HTMLElement | null>(null);

  // Accessibility: ESC to close and focus trap when modal is open
  React.useEffect(() => {
    if (!open) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;

    const container = modalRef.current;
    const focusableSelector = [
      'a[href]',
      'button:not([disabled])',
      'textarea',
      'input',
      'select',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',');

    const getFocusable = (): HTMLElement[] =>
      Array.from(container?.querySelectorAll<HTMLElement>(focusableSelector) || []);

    // Focus first focusable element
    const focusables = getFocusable();
    if (focusables && focusables.length > 0 && focusables[0]) {
      focusables[0].focus();
    } else if (container) {
      container.focus();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (!container) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === 'Tab') {
        const list = getFocusable();
        if (list.length === 0) return;
        const first = list[0] as HTMLElement | undefined;
        const last = list[list.length - 1] as HTMLElement | undefined;
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey) {
          if (!active || !first || active === first) {
            e.preventDefault();
            last?.focus();
          }
        } else {
          if (!active || !last || active === last) {
            e.preventDefault();
            first?.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocusedRef.current?.focus?.();
    };
  }, [open]);
  return (
    <div className="relative h-[calc(100vh-126px)] overflow-hidden bg-neutral-900">
      <div className="flex h-full">
        {/* Flush-left sidebar */}
        <SidebarUser />
        {/* Main content area */}
        <div className="min-w-0 flex-1 h-full">
          {/* Vortex hero */}
          <div className="h-full">
            <Vortex
              backgroundColor="#000000"
              rangeY={800}
              particleCount={particleCount}
              baseHue={baseHue}
              baseSpeed={baseSpeed}
              rangeSpeed={rangeSpeed}
              jitter={jitter}
              fieldOctaves={fieldOctaves}
              baseRadius={baseRadius}
              rangeRadius={rangeRadius}
              glow={glow}
              colorful={colorful}
              className="flex items-center flex-col justify-center px-3 md:px-10 py-6 w-full h-full"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold text-center bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                ThinkOS
              </h1>
              <p className="text-white/90 text-base md:text-xl max-w-2xl mt-4 text-center">
                Transform questions into clarity through guided cognitive mapping.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
                <a
                  href="/onboarding"
                  className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 transition duration-200 rounded-lg text-white font-medium shadow-[0px_2px_0px_0px_#FFFFFF20_inset]"
                >
                  Start Your Journey
                </a>
                <a href="/spectrumx/whitepaper" className="px-5 py-2.5 text-cyan-200 hover:text-cyan-300">
                  Learn about SpectrumX
                </a>
              </div>

              {/* Controls Launcher */}
              <button
                type="button"
                onClick={() => setOpen(v => !v)}
                aria-label="Vortex controls"
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls="vortex-controls-dialog"
                className="fixed bottom-16 right-4 z-50 grid place-items-center h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white shadow-lg backdrop-blur-md"
              >
                <Settings className="h-5 w-5" />
              </button>

              {/* Controls Card */}
              <AnimatePresence>
                {open && (
                  <motion.div
                    key="vortex-controls"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50"
                  >
                    <motion.div
                      className="absolute inset-0 bg-black/60"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 12, scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                      className="fixed bottom-28 right-4 w-[85vw] max-w-[21rem]"
                      ref={modalRef}
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="vortex-controls-title"
                      id="vortex-controls-dialog"
                      tabIndex={-1}
                    >
                      <div className="origin-bottom-right scale-75">
                        <Card>
                        <CardHeader className="flex items-center justify-between">
                          <CardTitle id="vortex-controls-title">Vortex Controls</CardTitle>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setParticleCount(ORIGINAL.particleCount);
                                setBaseSpeed(ORIGINAL.baseSpeed);
                                setRangeSpeed(ORIGINAL.rangeSpeed);
                                setJitter(ORIGINAL.jitter);
                                setFieldOctaves(ORIGINAL.fieldOctaves);
                                setBaseHue(ORIGINAL.baseHue);
                                setBaseRadius(ORIGINAL.baseRadius);
                                setRangeRadius(ORIGINAL.rangeRadius);
                                setGlow(ORIGINAL.glow);
                                setColorful(ORIGINAL.colorful);
                              }}
                              className="px-2 py-1 text-[11px] rounded-md border border-white/20 text-gray-200 hover:bg-white/10"
                            >Reset</button>
                            <button onClick={() => setOpen(false)} className="text-gray-300 hover:text-white">✕</button>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs text-gray-200">
                      <Knob label="Density" min={200} max={1500} step={20} value={particleCount} onChange={setParticleCount} suffix="px" />
                      <Knob label="Base Speed" min={0} max={2} step={0.05} value={baseSpeed} onChange={setBaseSpeed} />
                      <Knob label="Speed Range" min={0} max={4} step={0.05} value={rangeSpeed} onChange={setRangeSpeed} />
                      <Knob label="Jitter" min={0} max={2} step={0.05} value={jitter} onChange={setJitter} />
                      <Knob label="Octaves" min={1} max={6} step={1} value={fieldOctaves} onChange={setFieldOctaves} />
                      <Knob label="Base Hue" min={0} max={360} step={1} value={baseHue} onChange={setBaseHue} />
                      <Knob label="Base Radius" min={0.2} max={3} step={0.1} value={baseRadius} onChange={setBaseRadius} />
                      <Knob label="Range Radius" min={0} max={4} step={0.1} value={rangeRadius} onChange={setRangeRadius} />
                          </div>
                          <div className="mt-4 flex items-center gap-4 text-xs text-gray-200">
                      <label className="inline-flex items-center gap-2">
                        <input type="checkbox" checked={glow} onChange={e => setGlow(e.target.checked)} />
                        Glow
                      </label>
                      <label className="inline-flex items-center gap-2">
                        <input type="checkbox" checked={colorful} onChange={e => setColorful(e.target.checked)} />
                        Colorful
                      </label>
                          </div>
                        </CardContent>
                        </Card>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Vortex>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple circular knob built on native range
function Knob({ label, min, max, step, value, onChange, suffix }: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  suffix?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-gray-300">{label}: <span className="text-white">{typeof value === 'number' ? value.toFixed(step >= 1 ? 0 : 2) : value}{suffix ? suffix : ''}</span></div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="[&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:bg-white/20 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
      />
    </div>
  );
}