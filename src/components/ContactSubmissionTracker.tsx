import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, Sparkles, HeartHandshake, AlertCircle, X, RotateCcw } from 'lucide-react';

export type SubmissionPhase = 'idle' | 'step1' | 'step2' | 'step3' | 'completed' | 'error';

interface ContactSubmissionTrackerProps {
  phase: SubmissionPhase;
  senderName: string;
  serverMessage: string;
  errorMessage?: string;
  onClose: () => void;
  onRetry: () => void;
}

const STEPS = [
  {
    id: 1,
    title: 'Send Message',
    subtitle: 'Packaged',
  },
  {
    id: 2,
    title: 'In Progress',
    subtitle: 'Delivering',
  },
  {
    id: 3,
    title: 'Delivered',
    subtitle: 'Confirmed',
  },
] as const;

function getStepState(
  stepNumber: number,
  phase: SubmissionPhase,
): 'pending' | 'active' | 'done' | 'error' {
  if (phase === 'error') {
    if (stepNumber === 1) return 'done';
    if (stepNumber === 2) return 'error';
    return 'pending';
  }
  if (phase === 'completed') return 'done';
  if (phase === 'step3') return stepNumber < 3 ? 'done' : 'active';
  if (phase === 'step2') return stepNumber < 2 ? 'done' : stepNumber === 2 ? 'active' : 'pending';
  if (phase === 'step1') return stepNumber === 1 ? 'active' : 'pending';
  return 'pending';
}

/* ── Full-screen Paper Ribbon / Confetti Cannon from Screen Edges ── */
const EdgePaperCelebration: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = [
      '#2563EB',
      '#10B981',
      '#F59E0B',
      '#EC4899',
      '#8B5CF6',
      '#06B6D4',
      '#EF4444',
    ];

    interface Ribbon {
      x: number;
      y: number;
      vx: number;
      vy: number;
      w: number;
      h: number;
      color: string;
      angle: number;
      spin: number;
      tilt: number;
      tiltSpeed: number;
      opacity: number;
    }

    const ribbons: Ribbon[] = [];
    const totalPerSide = 48;
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Launch from left edge & right edge
    for (let side = 0; side < 2; side++) {
      const fromLeft = side === 0;
      for (let i = 0; i < totalPerSide; i++) {
        const speed = 7 + Math.random() * 10;
        const angleSpread = fromLeft
          ? -Math.PI / 3 + (Math.random() - 0.5) * 0.55
          : (-2 * Math.PI) / 3 + (Math.random() - 0.5) * 0.55;

        ribbons.push({
          x: fromLeft ? -10 : w + 10,
          y: h * (0.45 + Math.random() * 0.42),
          vx: Math.cos(angleSpread) * speed * (w < 640 ? 0.65 : 1.05),
          vy: Math.sin(angleSpread) * speed * 1.15 - Math.random() * 4,
          w: 7 + Math.random() * 7,
          h: 12 + Math.random() * 14,
          color: colors[Math.floor(Math.random() * colors.length)],
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.22,
          tilt: Math.random() * Math.PI,
          tiltSpeed: 0.08 + Math.random() * 0.1,
          opacity: 1,
        });
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;

      for (const p of ribbons) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.26; // gravity
        p.vx *= 0.992; // air drag
        p.angle += p.spin;
        p.tilt += p.tiltSpeed;

        if (p.y > window.innerHeight + 40) {
          p.opacity = 0;
        } else if (p.y > window.innerHeight * 0.8) {
          p.opacity = Math.max(0, p.opacity - 0.025);
        }

        if (p.opacity <= 0) continue;
        alive++;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(1, Math.cos(p.tilt)); // 3D paper tumble
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (alive > 0) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
};

const ContactSubmissionTracker: React.FC<ContactSubmissionTrackerProps> = ({
  phase,
  senderName,
  serverMessage,
  errorMessage,
  onClose,
  onRetry,
}) => {
  const canDismiss = phase === 'completed' || phase === 'error';

  useEffect(() => {
    if (phase === 'idle' || !canDismiss) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, canDismiss, onClose]);

  const progressPercent =
    phase === 'step1'
      ? 10
      : phase === 'step2'
        ? 50
        : phase === 'step3'
          ? 88
          : phase === 'completed'
            ? 100
            : 50;

  return (
    <>
      <EdgePaperCelebration active={phase === 'completed'} />

      <AnimatePresence>
        {phase !== 'idle' && (
          <motion.div
            key="submission-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Message delivery status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              if (canDismiss) onClose();
            }}
            style={{ perspective: 1200 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4"
          >
            <motion.div
              key="submission-modal-card"
              initial={{ opacity: 0, y: 120, scale: 0.88, rotateX: 18 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 80, scale: 0.92, rotateX: 10 }}
              transition={{ type: 'spring', stiffness: 240, damping: 22, mass: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.35)] sm:max-w-lg sm:rounded-3xl sm:p-7"
            >
              {/* Close Button (visible once completed or on error) */}
              {canDismiss && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close delivery status"
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800 sm:right-4 sm:top-4 sm:h-9 sm:w-9"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

              {/* Header */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 pr-9 sm:mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700 ring-1 ring-blue-100 sm:px-3 sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  Delivery Status
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 sm:px-3 sm:text-xs">
                  {phase === 'completed'
                    ? '3 / 3 Completed'
                    : phase === 'error'
                      ? 'Delivery Failed'
                      : phase === 'step3'
                        ? 'Step 3 of 3'
                        : phase === 'step2'
                          ? 'Step 2 of 3'
                          : 'Step 1 of 3'}
                </span>
              </div>

              {/* Mobile-Responsive 3-Column Grid & Centered Connector Rail */}
              <div className="relative grid grid-cols-3 gap-2 sm:gap-4">
                {/* Centered Track Connecting Circle 1 -> Circle 3 */}
                <div
                  aria-hidden="true"
                  className="absolute left-[16.66%] right-[16.66%] top-[22px] h-1.5 -translate-y-1/2 rounded-full bg-slate-200 sm:top-[28px] sm:h-2"
                >
                  <motion.div
                    className={`h-full rounded-full ${
                      phase === 'error'
                        ? 'bg-gradient-to-r from-blue-600 to-red-500'
                        : 'bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500'
                    }`}
                    initial={{ width: '0%' }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                {STEPS.map((step) => {
                  const state = getStepState(step.id, phase);
                  const isDone = state === 'done';
                  const isActive = state === 'active';
                  const isErr = state === 'error';

                  return (
                    <div
                      key={step.id}
                      className="relative z-10 flex flex-col items-center text-center"
                    >
                      {/* Tactile 3D Extruded Disc (no neon glow) */}
                      <motion.div
                        animate={
                          isActive
                            ? { y: [0, -4, 0], scale: [1, 1.06, 1] }
                            : isDone
                              ? { rotateY: [0, 360], scale: [0.9, 1.1, 1] }
                              : { scale: 1 }
                        }
                        transition={
                          isActive
                            ? { repeat: Infinity, duration: 1.3, ease: 'easeInOut' }
                            : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                        }
                        className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 sm:h-14 sm:w-14 ${
                          isDone
                            ? 'border-emerald-600 bg-gradient-to-b from-emerald-400 to-emerald-600 text-white shadow-[0_5px_0_#047857,0_10px_16px_rgba(15,23,42,0.16)]'
                            : isActive
                              ? 'border-blue-700 bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0_5px_0_#1e40af,0_10px_16px_rgba(15,23,42,0.16)]'
                              : isErr
                                ? 'border-red-700 bg-gradient-to-b from-red-500 to-red-700 text-white shadow-[0_5px_0_#991b1b,0_10px_16px_rgba(15,23,42,0.16)]'
                                : 'border-slate-300 bg-gradient-to-b from-white to-slate-100 text-slate-400 shadow-[0_4px_0_#cbd5e1,0_6px_10px_rgba(15,23,42,0.06)]'
                        }`}
                      >
                        {isDone ? (
                          <motion.span
                            initial={{ scale: 0, rotate: -35 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                          >
                            <Check className="h-5 w-5 stroke-[2.8] sm:h-6 sm:w-6" />
                          </motion.span>
                        ) : isActive ? (
                          <Loader2 className="h-5 w-5 animate-spin sm:h-6 sm:w-6" />
                        ) : isErr ? (
                          <AlertCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                        ) : (
                          <span className="text-sm font-bold sm:text-base">{step.id}</span>
                        )}
                      </motion.div>

                      <p
                        className={`mt-2.5 text-[11px] font-bold leading-tight sm:mt-3 sm:text-sm ${
                          isDone
                            ? 'text-emerald-700'
                            : isActive
                              ? 'text-blue-700'
                              : isErr
                                ? 'text-red-600'
                                : 'text-slate-400'
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-[10px] font-medium text-slate-500 sm:text-[11px]">
                        {step.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Thank You & Appreciation Card */}
              <AnimatePresence>
                {phase === 'completed' && (
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                    className="mt-5 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-teal-50/70 to-blue-50/60 p-3.5 sm:mt-6 sm:p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm sm:h-10 sm:w-10">
                        <HeartHandshake className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-emerald-950 sm:text-base">
                          Thank you{senderName ? `, ${senderName}` : ''}!
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-emerald-800 sm:text-sm">
                          {serverMessage ||
                            'Your message has been sent successfully. Thank you for contacting me!'}
                        </p>
                        <p className="mt-1.5 text-[11px] font-semibold text-teal-700 sm:text-xs">
                          I truly appreciate you reaching out. Wishing you a wonderful day ahead — I&apos;ll get back to you soon!
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="blue-button mt-4 w-full text-xs sm:text-sm"
                    >
                      Done
                    </button>
                  </motion.div>
                )}

                {phase === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 rounded-2xl border border-red-200 bg-red-50/90 p-3.5 text-red-800 sm:mt-6 sm:p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                        <AlertCircle className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-red-900">Message Not Sent</p>
                        <p className="mt-1 text-xs leading-relaxed text-red-700">
                          {errorMessage || 'Something went wrong while sending your message. Please retry.'}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                      <button
                        type="button"
                        onClick={onRetry}
                        className="blue-button flex-1 text-xs sm:text-sm"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Retry
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="outline-button text-xs sm:text-sm"
                      >
                        Close
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ContactSubmissionTracker;
