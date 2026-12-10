import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { trackEvent } from '../lib/analytics';
import { parkSounds } from '../lib/sound';
import { Button } from '../components/ui/Button';

type GamePhase = 'START' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

interface Entity {
  id: number;
  lane: 0 | 1 | 2;
  y: number;
  kind: 'lotus' | 'log' | 'rock' | 'lilypad';
}

interface Dragonfly {
  x: number;
  y: number;
  vx: number;
  wingPhase: number;
}

const BEST_SCORE_KEY = 'eod_subhash_park_boat_dash_best_v1';

function readBestScore(): number {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(score: number): void {
  try {
    const prev = readBestScore();
    if (score > prev) {
      window.localStorage.setItem(BEST_SCORE_KEY, String(score));
    }
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function BoatDashGame() {
  const { prefersReducedMotion } = useMotionPreferences();
  const [phase, setPhase] = useState<GamePhase>('START');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [calmMode, setCalmMode] = useState(prefersReducedMotion);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(1);
  const [bestScore, setBestScore] = useState(() =>
    typeof window !== 'undefined' ? readBestScore() : 0
  );
  const [sessionScores, setSessionScores] = useState<number[]>([]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isOnScreenRef = useRef(true);

  const phaseRef = useRef<GamePhase>('START');
  const soundRef = useRef(false);
  const calmRef = useRef(calmMode);
  const touchStartXRef = useRef<number | null>(null);

  const gameStateRef = useRef({
    lane: 1 as 0 | 1 | 2,
    boatX: 0,
    speed: 190,
    score: 0,
    lives: 3,
    combo: 1,
    streak: 0,
    invulnTimer: 0,
    spawnTimer: 0,
    waterOffset: 0,
    nextId: 1,
    entities: [] as Entity[],
    dragonflies: [
      { x: 60, y: 70, vx: 38, wingPhase: 0 },
      { x: 240, y: 140, vx: -32, wingPhase: 1.5 },
    ] as Dragonfly[],
  });

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    calmRef.current = calmMode;
  }, [calmMode]);

  useEffect(() => {
    setCalmMode(prefersReducedMotion);
  }, [prefersReducedMotion]);

  const finishGame = useCallback((finalScore: number) => {
    phaseRef.current = 'GAME_OVER';
    setPhase('GAME_OVER');
    saveBestScore(finalScore);
    setBestScore((prev) => Math.max(prev, finalScore));
    if (finalScore > 0) {
      setSessionScores((prev) =>
        [...prev, finalScore].sort((a, b) => b - a).slice(0, 5)
      );
    }
    trackEvent('game_complete', { game: 'boat_dash', score: finalScore });
  }, []);

  const startGame = useCallback(() => {
    const canvas = canvasRef.current;
    const width = canvas ? canvas.clientWidth || 340 : 340;
    const laneWidth = width / 3;

    gameStateRef.current = {
      lane: 1,
      boatX: laneWidth * 1 + laneWidth / 2,
      speed: 195,
      score: 0,
      lives: 3,
      combo: 1,
      streak: 0,
      invulnTimer: 0,
      spawnTimer: 0.4,
      waterOffset: 0,
      nextId: 1,
      entities: [],
      dragonflies: [
        { x: width * 0.25, y: 68, vx: 34, wingPhase: 0 },
        { x: width * 0.78, y: 138, vx: -28, wingPhase: 1.4 },
      ],
    };
    setScore(0);
    setLives(3);
    setCombo(1);
    phaseRef.current = 'PLAYING';
    setPhase('PLAYING');
    trackEvent('game_start', { game: 'boat_dash' });
  }, []);

  const moveLane = useCallback((delta: -1 | 1) => {
    if (phaseRef.current !== 'PLAYING') return;
    const next = Math.max(0, Math.min(2, gameStateRef.current.lane + delta)) as 0 | 1 | 2;
    gameStateRef.current.lane = next;
  }, []);

  const togglePause = useCallback(() => {
    if (phaseRef.current === 'PLAYING') {
      phaseRef.current = 'PAUSED';
      setPhase('PAUSED');
    } else if (phaseRef.current === 'PAUSED') {
      phaseRef.current = 'PLAYING';
      setPhase('PLAYING');
    }
  }, []);

  // Pause automatically when browser tab is hidden
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden && phaseRef.current === 'PLAYING') {
        phaseRef.current = 'PAUSED';
        setPhase('PAUSED');
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  // Pause / skip rAF work when off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isOnScreenRef.current = visible;
        if (!visible && phaseRef.current === 'PLAYING') {
          phaseRef.current = 'PAUSED';
          setPhase('PAUSED');
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keyboard controls (only active while playing)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phaseRef.current !== 'PLAYING') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        moveLane(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        moveLane(1);
      } else if (e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        togglePause();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moveLane, togglePause]);

  // Main 60fps canvas loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const canvas = canvasRef.current;
      if (canvas && isOnScreenRef.current) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssW = canvas.clientWidth || 340;
        const cssH = canvas.clientHeight || 420;
        if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
          canvas.width = Math.round(cssW * dpr);
          canvas.height = Math.round(cssH * dpr);
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          const st = gameStateRef.current;
          const laneW = cssW / 3;
          const boatY = cssH - 72;

          // Update simulation when actively playing
          if (phaseRef.current === 'PLAYING') {
            st.speed = Math.min(390, st.speed + dt * 6.5);
            st.waterOffset = (st.waterOffset + st.speed * dt) % 64;
            if (st.invulnTimer > 0) st.invulnTimer = Math.max(0, st.invulnTimer - dt);

            const targetX = st.lane * laneW + laneW / 2;
            if (calmRef.current) {
              st.boatX = targetX;
            } else {
              st.boatX += (targetX - st.boatX) * Math.min(1, dt * 14);
            }

            st.spawnTimer -= dt;
            if (st.spawnTimer <= 0) {
              const interval = Math.max(0.46, 1.05 - (st.speed - 195) / 420);
              st.spawnTimer = interval;

              const lane = Math.floor(Math.random() * 3) as 0 | 1 | 2;
              const roll = Math.random();
              const kind: Entity['kind'] =
                roll < 0.48
                  ? 'lotus'
                  : roll < 0.67
                    ? 'log'
                    : roll < 0.84
                      ? 'rock'
                      : 'lilypad';

              st.entities.push({
                id: st.nextId++,
                lane,
                y: -36,
                kind,
              });
            }

            // Move entities & handle collisions
            const nextEntities: Entity[] = [];
            for (const ent of st.entities) {
              ent.y += st.speed * dt;
              const entX = ent.lane * laneW + laneW / 2;
              const hitY = Math.abs(ent.y - boatY) < 28;
              const hitX = Math.abs(entX - st.boatX) < laneW * 0.36;

              if (hitY && hitX) {
                if (ent.kind === 'lotus') {
                  st.streak += 1;
                  st.combo = Math.min(5, 1 + Math.floor(st.streak / 3));
                  st.score += 10 * st.combo;
                  setScore(st.score);
                  setCombo(st.combo);
                  parkSounds.pickup(soundRef.current, st.combo);
                  continue;
                } else if (st.invulnTimer <= 0) {
                  st.lives -= 1;
                  st.streak = 0;
                  st.combo = 1;
                  st.invulnTimer = 1.2;
                  setLives(st.lives);
                  setCombo(1);
                  parkSounds.hit(soundRef.current);
                  if (st.lives <= 0) {
                    finishGame(st.score);
                  }
                  continue;
                }
              }

              if (ent.y < cssH + 45) {
                nextEntities.push(ent);
              }
            }
            st.entities = nextEntities;

            if (!calmRef.current) {
              for (const df of st.dragonflies) {
                df.x += df.vx * dt;
                df.wingPhase += dt * 18;
                if (df.x < -20) df.x = cssW + 20;
                if (df.x > cssW + 20) df.x = -20;
              }
            }
          }

          // Background pond gradient
          const grad = ctx.createLinearGradient(0, 0, 0, cssH);
          grad.addColorStop(0, '#1D5B66');
          grad.addColorStop(0.55, '#2A7F8E');
          grad.addColorStop(1, '#226B77');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, cssW, cssH);

          // Soft shore banks on left & right
          ctx.fillStyle = '#3C6E4E';
          ctx.fillRect(0, 0, 10, cssH);
          ctx.fillRect(cssW - 10, 0, 10, cssH);

          // Lane dividers (soft water trails)
          ctx.strokeStyle = 'rgba(250, 246, 236, 0.14)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([10, 14]);
          ctx.lineDashOffset = -st.waterOffset;
          for (let i = 1; i <= 2; i++) {
            ctx.beginPath();
            ctx.moveTo(laneW * i, 0);
            ctx.lineTo(laneW * i, cssH);
            ctx.stroke();
          }
          ctx.setLineDash([]);

          // Parallax water ripples
          if (!calmRef.current) {
            ctx.strokeStyle = 'rgba(250, 246, 236, 0.12)';
            ctx.lineWidth = 1.5;
            for (let y = -64 + st.waterOffset; y < cssH + 40; y += 64) {
              for (let lane = 0; lane < 3; lane++) {
                const cx = lane * laneW + laneW * 0.5;
                ctx.beginPath();
                ctx.arc(cx, y, 16, 0.15 * Math.PI, 0.85 * Math.PI);
                ctx.stroke();
              }
            }
          }

          // Entities (lotus, log, rock, lily-pad cluster)
          for (const ent of st.entities) {
            const cx = ent.lane * laneW + laneW / 2;
            const cy = ent.y;

            if (ent.kind === 'lotus') {
              // Pad
              ctx.fillStyle = '#6B8F5E';
              ctx.beginPath();
              ctx.arc(cx, cy + 4, 15, 0, Math.PI * 2);
              ctx.fill();
              // Petals
              ctx.fillStyle = '#F6B8C8';
              ctx.beginPath();
              ctx.ellipse(cx - 6, cy, 6, 10, -0.35, 0, Math.PI * 2);
              ctx.ellipse(cx + 6, cy, 6, 10, 0.35, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#FDE2E8';
              ctx.beginPath();
              ctx.ellipse(cx, cy - 2, 6, 11, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#F0B43C';
              ctx.beginPath();
              ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
              ctx.fill();
            } else if (ent.kind === 'log') {
              ctx.fillStyle = '#6F4E37';
              ctx.beginPath();
              ctx.roundRect(cx - 24, cy - 10, 48, 20, 9);
              ctx.fill();
              ctx.strokeStyle = '#4A3F35';
              ctx.lineWidth = 2;
              ctx.stroke();
              ctx.fillStyle = '#9C7A5B';
              ctx.beginPath();
              ctx.arc(cx - 16, cy, 5, 0, Math.PI * 2);
              ctx.fill();
            } else if (ent.kind === 'rock') {
              ctx.fillStyle = '#64748B';
              ctx.beginPath();
              ctx.moveTo(cx - 20, cy + 10);
              ctx.lineTo(cx - 12, cy - 12);
              ctx.lineTo(cx + 6, cy - 14);
              ctx.lineTo(cx + 21, cy + 8);
              ctx.closePath();
              ctx.fill();
              ctx.fillStyle = '#94A3B8';
              ctx.beginPath();
              ctx.arc(cx - 3, cy - 3, 5, 0, Math.PI * 2);
              ctx.fill();
            } else {
              // Lily-pad cluster
              ctx.fillStyle = '#4D7C46';
              ctx.beginPath();
              ctx.arc(cx - 9, cy - 4, 12, 0.2, Math.PI * 1.9);
              ctx.lineTo(cx - 9, cy - 4);
              ctx.fill();
              ctx.beginPath();
              ctx.arc(cx + 10, cy + 5, 11, 0.7, Math.PI * 2.3);
              ctx.lineTo(cx + 10, cy + 5);
              ctx.fill();
            }
          }

          // Player boat
          const blinkHide = st.invulnTimer > 0 && Math.floor(st.invulnTimer * 12) % 2 === 0;
          if (!blinkHide) {
            const bx = st.boatX || laneW * 1.5;
            const bob = calmRef.current ? 0 : Math.sin(now / 220) * 2;

            // Wake ripple
            ctx.strokeStyle = 'rgba(250, 246, 236, 0.35)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(bx - 12, boatY + 26);
            ctx.lineTo(bx, boatY + 18);
            ctx.lineTo(bx + 12, boatY + 26);
            ctx.stroke();

            // Hull
            ctx.fillStyle = '#F0B43C';
            ctx.beginPath();
            ctx.moveTo(bx, boatY - 26 + bob);
            ctx.quadraticCurveTo(bx + 18, boatY - 6 + bob, bx + 14, boatY + 20 + bob);
            ctx.lineTo(bx - 14, boatY + 20 + bob);
            ctx.quadraticCurveTo(bx - 18, boatY - 6 + bob, bx, boatY - 26 + bob);
            ctx.closePath();
            ctx.fill();

            // Deck trim
            ctx.fillStyle = '#FAF6EC';
            ctx.beginPath();
            ctx.roundRect(bx - 8, boatY - 6 + bob, 16, 18, 5);
            ctx.fill();

            // Canopy accent
            ctx.fillStyle = '#12372A';
            ctx.beginPath();
            ctx.roundRect(bx - 6, boatY - 2 + bob, 12, 8, 3);
            ctx.fill();
          }

          // Background dragonflies (calm ambient detail)
          if (!calmRef.current) {
            for (const df of st.dragonflies) {
              const wingFlap = Math.sin(df.wingPhase) * 3;
              ctx.strokeStyle = 'rgba(250, 246, 236, 0.65)';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(df.x - 5, df.y);
              ctx.lineTo(df.x + 5, df.y);
              ctx.stroke();
              ctx.fillStyle = 'rgba(228, 236, 221, 0.55)';
              ctx.beginPath();
              ctx.ellipse(df.x - 2, df.y - 3 + wingFlap * 0.25, 5, 2, -0.4, 0, Math.PI * 2);
              ctx.ellipse(df.x + 2, df.y - 3 - wingFlap * 0.25, 5, 2, 0.4, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [finishGame]);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (phaseRef.current !== 'PLAYING') return;
    touchStartXRef.current = e.clientX;
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (phaseRef.current !== 'PLAYING') return;
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (startX !== null && Math.abs(e.clientX - startX) > 24) {
      moveLane(e.clientX > startX ? 1 : -1);
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    moveLane(relX < rect.width / 2 ? -1 : 1);
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `I scored ${score} on Boat Dash at EOD Subhash Park! Can you beat me? ${SITE_CONFIG.brand.siteUrlPlaceholder}`
  )}`;

  return (
    <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Game Canvas Frame */}
      <div className="lg:col-span-7 rounded-[28px] bg-[#0D2B21] border border-white/15 p-3 sm:p-4">
        {/* Top HUD */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 px-1">
          <div className="flex items-center gap-4 text-sm text-[#FAF6EC]">
            <div>
              <span className="text-[#FAF6EC]/65 text-xs block">Score</span>
              <span className="font-semibold text-lg tabular-nums text-[#F0B43C]">{score}</span>
            </div>
            <div>
              <span className="text-[#FAF6EC]/65 text-xs block">Combo</span>
              <span className="font-semibold text-base tabular-nums">x{combo}</span>
            </div>
            <div>
              <span className="text-[#FAF6EC]/65 text-xs block">Lives</span>
              <div className="flex items-center gap-1" aria-label={`${lives} of 3 lives remaining`}>
                {[0, 1, 2].map((i) => (
                  <Heart
                    key={i}
                    className={`w-4 h-4 ${
                      i < lives ? 'text-[#F0B43C] fill-[#F0B43C]' : 'text-white/25'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF6EC] flex items-center justify-center transition-colors cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            {(phase === 'PLAYING' || phase === 'PAUSED') && (
              <button
                type="button"
                onClick={togglePause}
                aria-label={phase === 'PAUSED' ? 'Resume Boat Dash' : 'Pause Boat Dash'}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF6EC] flex items-center justify-center transition-colors cursor-pointer"
              >
                {phase === 'PAUSED' ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Canvas surface */}
        <div className="relative rounded-[20px] overflow-hidden bg-[#1D5B66]">
          <canvas
            ref={canvasRef}
            onPointerDown={handleCanvasPointerDown}
            onPointerUp={handleCanvasPointerUp}
            style={{ touchAction: 'pan-y' }}
            className="w-full h-[380px] sm:h-[420px] block cursor-pointer select-none"
            aria-label="Boat Dash pond runner game canvas"
          />

          {phase === 'START' && (
            <div className="absolute inset-0 bg-[#12372A]/82 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6">
              <h3 className="font-display text-3xl text-[#FAF6EC] font-medium">Boat Dash</h3>
              <p className="mt-2 text-sm sm:text-base text-[#FAF6EC]/85 max-w-xs">
                Steer across 3 lanes. Collect floating lotus flowers and dodge logs, rocks, and lily pads.
              </p>
              <Button variant="marigold" onClick={startGame} className="mt-5">
                Start Boating
              </Button>
              <p className="mt-3 text-xs text-[#FAF6EC]/70">
                Desktop: Arrow keys or A / D · Mobile: Tap left/right or swipe
              </p>
            </div>
          )}

          {phase === 'PAUSED' && (
            <div className="absolute inset-0 bg-[#12372A]/80 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6">
              <p className="font-display text-2xl text-[#FAF6EC]">Game Paused</p>
              <div className="mt-4 flex items-center gap-3">
                <Button variant="marigold" onClick={togglePause}>
                  Resume
                </Button>
                <Button
                  variant="outline"
                  onClick={startGame}
                  className="bg-white/10 border-white/25 text-[#FAF6EC] hover:bg-white/20"
                >
                  Restart
                </Button>
              </div>
            </div>
          )}

          {phase === 'GAME_OVER' && (
            <div className="absolute inset-0 bg-[#12372A]/88 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#F0B43C] font-semibold">
                Run Complete
              </p>
              <h3 className="mt-1 font-display text-3xl text-[#FAF6EC] tabular-nums">
                Score: {score}
              </h3>
              <p className="mt-1 text-sm text-[#FAF6EC]/80 tabular-nums">
                Personal Best: {bestScore}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <Button variant="marigold" onClick={startGame}>
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Play again
                </Button>
                <Button
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  onClick={() =>
                    trackEvent('game_share_whatsapp', { game: 'boat_dash', score })
                  }
                  className="bg-white/10 border-white/25 text-[#FAF6EC] hover:bg-white/20"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                  Share on WhatsApp
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Accessible on-screen steering controls */}
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => moveLane(-1)}
            disabled={phase !== 'PLAYING'}
            aria-label="Steer boat left"
            className="min-h-[46px] rounded-2xl bg-white/10 hover:bg-white/18 disabled:opacity-40 text-[#FAF6EC] font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            Steer Left
          </button>
          <button
            type="button"
            onClick={() => moveLane(1)}
            disabled={phase !== 'PLAYING'}
            aria-label="Steer boat right"
            className="min-h-[46px] rounded-2xl bg-white/10 hover:bg-white/18 disabled:opacity-40 text-[#FAF6EC] font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            Steer Right
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Side details & session scoreboard */}
      <div className="lg:col-span-5 space-y-5">
        <div className="rounded-[24px] bg-[#184636] border border-white/12 p-6 text-[#FAF6EC]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#F0B43C] font-semibold">
                Your Best on This Device
              </p>
              <p className="mt-1 font-display text-3xl tabular-nums">{bestScore} pts</p>
            </div>
            <Trophy className="w-8 h-8 text-[#F0B43C]" aria-hidden="true" />
          </div>

          <div className="mt-5 pt-4 border-t border-white/12 flex items-center justify-between gap-3">
            <span className="text-sm text-[#FAF6EC]/85">Reduced-motion pond visuals</span>
            <button
              type="button"
              role="switch"
              aria-checked={calmMode}
              onClick={() => setCalmMode((c) => !c)}
              className={`min-h-[36px] px-3.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                calmMode
                  ? 'bg-[#F0B43C] text-[#12372A]'
                  : 'bg-white/12 text-[#FAF6EC] hover:bg-white/20'
              }`}
            >
              {calmMode ? 'Calm Mode On' : 'Calm Mode Off'}
            </button>
          </div>
        </div>

        <div className="rounded-[24px] bg-[#184636] border border-white/12 p-6 text-[#FAF6EC]">
          <h4 className="font-display text-xl font-medium">Top scores this session</h4>
          <p className="text-xs text-[#FAF6EC]/65 mt-1">
            Saved locally in this browser session only.
          </p>
          {sessionScores.length === 0 ? (
            <p className="mt-4 text-sm text-[#FAF6EC]/75">
              Complete a run to record your first score on the pond.
            </p>
          ) : (
            <ol className="mt-4 space-y-2">
              {sessionScores.map((s, idx) => (
                <li
                  key={`${s}-${idx}`}
                  className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/6 text-sm tabular-nums"
                >
                  <span className="text-[#FAF6EC]/80">Run #{idx + 1}</span>
                  <span className="font-semibold text-[#F0B43C]">{s} pts</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
