import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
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

type Difficulty = 8 | 12 | 16;
type GamePhase = 'START' | 'PLAYING' | 'PAUSED' | 'WON';

interface CardModel {
  uid: number;
  pairId: string;
  label: string;
  flipped: boolean;
  matched: boolean;
}

interface SessionRecord {
  cards: Difficulty;
  moves: number;
  seconds: number;
}

const BEST_MATCH_KEY = 'eod_subhash_park_match_best_v1';

const ICON_PAIRS = [
  { id: 'boat', label: 'Boat' },
  { id: 'swing', label: 'Swing' },
  { id: 'slide', label: 'Slide' },
  { id: 'lotus', label: 'Lotus' },
  { id: 'icecream', label: 'Ice Cream' },
  { id: 'kite', label: 'Kite' },
  { id: 'tree', label: 'Garden Tree' },
  { id: 'snack', label: 'Park Chai' },
];

function ParkCardIcon({ id }: { id: string }) {
  switch (id) {
    case 'boat':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path d="M8 29h32l-5 8H13l-5-8Z" fill="#F0B43C" />
          <path d="M24 10v19M24 11l11 12H24" fill="#2A7F8E" stroke="#12372A" strokeWidth="2" />
          <path d="M6 40c6-2 12 2 18 0s12 2 18 0" stroke="#2A7F8E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'swing':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path d="M10 38L16 12h16l6 26" stroke="#12372A" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M20 12v18M28 12v18" stroke="#2A7F8E" strokeWidth="2" />
          <rect x="17" y="29" width="14" height="4" rx="2" fill="#F0B43C" />
        </svg>
      );
    case 'slide':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path d="M12 38V16h5l18 22h-6l-13-16v16" stroke="#12372A" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M17 16c4 8 10 16 20 22" stroke="#F0B43C" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'lotus':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path d="M24 11c5 7 6 14 0 22-6-8-5-15 0-22Z" fill="#E87A90" />
          <path d="M24 33c-8-3-12-9-12-16 6 2 10 8 12 16ZM24 33c8-3 12-9 12-16-6 2-10 8-12 16Z" fill="#F4A8B8" />
          <path d="M10 37h28" stroke="#6B8F5E" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'icecream':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path d="M18 23h12l-6 16-6-16Z" fill="#D99B52" stroke="#4A3F35" strokeWidth="1.8" />
          <circle cx="24" cy="18" r="7" fill="#F0B43C" />
          <circle cx="20" cy="20" r="5" fill="#F6B8C8" />
          <circle cx="28" cy="20" r="5" fill="#FAF6EC" />
        </svg>
      );
    case 'kite':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path d="M24 8l12 13-12 14-12-14 12-13Z" fill="#2A7F8E" stroke="#12372A" strokeWidth="2" />
          <path d="M24 8v27M12 21h24" stroke="#FAF6EC" strokeWidth="1.8" />
          <path d="M24 35c2 4-3 6 1 9" stroke="#F0B43C" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <rect x="21" y="27" width="6" height="12" rx="2" fill="#4A3F35" />
          <circle cx="24" cy="20" r="11" fill="#6B8F5E" />
          <circle cx="17" cy="22" r="7" fill="#4E7543" />
          <circle cx="31" cy="22" r="7" fill="#4E7543" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path d="M14 21h16v11a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7V21Z" fill="#F0B43C" stroke="#12372A" strokeWidth="2" />
          <path d="M30 23h3a4 4 0 0 1 0 8h-3" stroke="#12372A" strokeWidth="2" />
          <path d="M19 13c0 2 2 3 2 5M25 13c0 2 2 3 2 5" stroke="#2A7F8E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

function readBestMoves(cards: Difficulty): number | null {
  try {
    const raw = window.localStorage.getItem(BEST_MATCH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, number>;
    return typeof parsed[String(cards)] === 'number' ? parsed[String(cards)] : null;
  } catch {
    return null;
  }
}

function saveBestMoves(cards: Difficulty, moves: number): void {
  try {
    const raw = window.localStorage.getItem(BEST_MATCH_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    const prev = parsed[String(cards)];
    if (typeof prev !== 'number' || moves < prev) {
      parsed[String(cards)] = moves;
      window.localStorage.setItem(BEST_MATCH_KEY, JSON.stringify(parsed));
    }
  } catch {
    // Ignore storage errors
  }
}

function createDeck(totalCards: Difficulty): CardModel[] {
  const pairCount = totalCards / 2;
  const selected = ICON_PAIRS.slice(0, pairCount);
  const deck: CardModel[] = [];
  let uid = 1;
  for (const item of selected) {
    deck.push({ uid: uid++, pairId: item.id, label: item.label, flipped: false, matched: false });
    deck.push({ uid: uid++, pairId: item.id, label: item.label, flipped: false, matched: false });
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function ParkMatchGame() {
  const { prefersReducedMotion } = useMotionPreferences();
  const [difficulty, setDifficulty] = useState<Difficulty>(12);
  const [phase, setPhase] = useState<GamePhase>('START');
  const [cards, setCards] = useState<CardModel[]>(() => createDeck(12));
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [locked, setLocked] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [bestMoves, setBestMoves] = useState<number | null>(() =>
    typeof window !== 'undefined' ? readBestMoves(12) : null
  );
  const [sessionScores, setSessionScores] = useState<SessionRecord[]>([]);

  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const soundRef = useRef(false);
  soundRef.current = soundEnabled;

  const startNewGame = useCallback((size: Difficulty = difficulty) => {
    setDifficulty(size);
    setCards(createDeck(size));
    setMoves(0);
    setSeconds(0);
    setLocked(false);
    setBestMoves(readBestMoves(size));
    setPhase('PLAYING');
    trackEvent('game_start', { game: 'park_match', cards: size });
  }, [difficulty]);

  // Timer (pauses when tab is hidden or phase !== PLAYING)
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setSeconds((s) => s + 1);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && phase === 'PLAYING') {
        setPhase('PAUSED');
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [phase]);

  // Confetti burst on Canvas when won
  useEffect(() => {
    if (phase !== 'WON' || prefersReducedMotion) return;
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = canvas.clientWidth || 420);
    const h = (canvas.height = canvas.clientHeight || 360);
    const colors = ['#F0B43C', '#2A7F8E', '#6B8F5E', '#FAF6EC', '#F6B8C8'];
    const particles = Array.from({ length: 48 }, () => ({
      x: w / 2,
      y: h * 0.42,
      vx: (Math.random() - 0.5) * 320,
      vy: -140 - Math.random() * 190,
      size: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 8,
    }));

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      elapsed += dt;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.vy += 420 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }

      if (elapsed < 2.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase, prefersReducedMotion]);

  const handleCardClick = (uid: number) => {
    if (phase !== 'PLAYING' || locked) return;
    const target = cards.find((c) => c.uid === uid);
    if (!target || target.flipped || target.matched) return;

    parkSounds.flip(soundRef.current);
    const updated = cards.map((c) => (c.uid === uid ? { ...c, flipped: true } : c));
    setCards(updated);

    const openCards = updated.filter((c) => c.flipped && !c.matched);
    if (openCards.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [first, second] = openCards;

      if (first.pairId === second.pairId) {
        parkSounds.match(soundRef.current);
        const afterMatch = updated.map((c) =>
          c.uid === first.uid || c.uid === second.uid ? { ...c, matched: true } : c
        );
        setCards(afterMatch);

        if (afterMatch.every((c) => c.matched)) {
          parkSounds.celebrate(soundRef.current);
          saveBestMoves(difficulty, nextMoves);
          setBestMoves(readBestMoves(difficulty));
          setSessionScores((prev) =>
            [...prev, { cards: difficulty, moves: nextMoves, seconds }]
              .sort((a, b) => a.moves - b.moves || a.seconds - b.seconds)
              .slice(0, 5)
          );
          setPhase('WON');
          trackEvent('game_complete', {
            game: 'park_match',
            cards: difficulty,
            moves: nextMoves,
            seconds,
          });
        }
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.uid === first.uid || c.uid === second.uid ? { ...c, flipped: false } : c
            )
          );
          setLocked(false);
        }, 650);
      }
    }
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `I matched all ${difficulty / 2} pairs in ${moves} moves (${seconds}s) on Park Match at EOD Subhash Park! Can you beat me? ${SITE_CONFIG.brand.siteUrlPlaceholder}`
  )}`;

  const gridColsClass =
    difficulty === 8
      ? 'grid-cols-4'
      : difficulty === 12
        ? 'grid-cols-3 sm:grid-cols-4'
        : 'grid-cols-4';

  return (
    <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 rounded-[28px] bg-[#0D2B21] border border-white/15 p-4 sm:p-5 relative overflow-hidden">
        {/* Top HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex items-center gap-5 text-sm text-[#FAF6EC]">
            <div>
              <span className="text-xs text-[#FAF6EC]/65 block">Moves</span>
              <span className="font-semibold text-lg tabular-nums text-[#F0B43C]">{moves}</span>
            </div>
            <div>
              <span className="text-xs text-[#FAF6EC]/65 block">Time</span>
              <span className="font-semibold text-lg tabular-nums">{seconds}s</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Difficulty selector */}
            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-full">
              {([8, 12, 16] as Difficulty[]).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => startNewGame(size)}
                  className={`min-h-[34px] px-3 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    difficulty === size
                      ? 'bg-[#F0B43C] text-[#12372A]'
                      : 'text-[#FAF6EC]/85 hover:text-white'
                  }`}
                >
                  {size} cards
                </button>
              ))}
            </div>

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
                onClick={() => setPhase((p) => (p === 'PLAYING' ? 'PAUSED' : 'PLAYING'))}
                aria-label={phase === 'PAUSED' ? 'Resume Park Match' : 'Pause Park Match'}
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

        {/* Card Board */}
        <div className="relative rounded-[20px] bg-[#163F31] p-3 sm:p-4 min-h-[340px]">
          <div className={`grid ${gridColsClass} gap-2.5 sm:gap-3`}>
            {cards.map((card) => {
              const revealed = card.flipped || card.matched;
              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleCardClick(card.uid)}
                  disabled={phase !== 'PLAYING' || revealed}
                  aria-label={revealed ? card.label : 'Hidden park card'}
                  className="perspective-1000 aspect-square min-h-[68px] cursor-pointer focus-visible:rounded-2xl"
                >
                  <div
                    className={`relative w-full h-full transition-transform ${
                      prefersReducedMotion ? 'duration-75' : 'duration-300'
                    } transform-style-3d ${revealed ? 'rotate-y-180' : ''}`}
                  >
                    {/* Card Back */}
                    <div className="absolute inset-0 backface-hidden rounded-2xl bg-[#2A7F8E] border border-white/20 flex items-center justify-center shadow-sm hover:bg-[#318D9D] transition-colors">
                      <span className="w-7 h-7 rounded-full border border-white/35 flex items-center justify-center text-[#FAF6EC]/85 text-xs font-display">
                        ✦
                      </span>
                    </div>

                    {/* Card Front */}
                    <div
                      className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border flex flex-col items-center justify-center p-1.5 ${
                        card.matched
                          ? 'bg-[#E4ECDD] border-[#F0B43C]'
                          : 'bg-[#FAF6EC] border-[#12372A]/15'
                      }`}
                    >
                      <ParkCardIcon id={card.pairId} />
                      <span className="mt-1 text-[11px] font-semibold text-[#12372A] leading-none truncate max-w-full">
                        {card.label}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <canvas
            ref={confettiCanvasRef}
            className="pointer-events-none absolute inset-0 w-full h-full"
            aria-hidden="true"
          />

          {phase === 'START' && (
            <div className="absolute inset-0 rounded-[20px] bg-[#12372A]/86 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6">
              <h3 className="font-display text-3xl text-[#FAF6EC] font-medium">Park Match</h3>
              <p className="mt-2 text-sm sm:text-base text-[#FAF6EC]/85 max-w-xs">
                Flip cards to match boats, swings, slides, lotus blooms, ice cream, and kites in as few moves as possible.
              </p>
              <Button variant="marigold" onClick={() => startNewGame(difficulty)} className="mt-5">
                Start Matching
              </Button>
            </div>
          )}

          {phase === 'PAUSED' && (
            <div className="absolute inset-0 rounded-[20px] bg-[#12372A]/84 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6">
              <p className="font-display text-2xl text-[#FAF6EC]">Game Paused</p>
              <div className="mt-4 flex items-center gap-3">
                <Button variant="marigold" onClick={() => setPhase('PLAYING')}>
                  Resume
                </Button>
                <Button
                  variant="outline"
                  onClick={() => startNewGame(difficulty)}
                  className="bg-white/10 border-white/25 text-[#FAF6EC] hover:bg-white/20"
                >
                  Restart
                </Button>
              </div>
            </div>
          )}

          {phase === 'WON' && (
            <div className="absolute inset-0 rounded-[20px] bg-[#12372A]/88 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#F0B43C] font-semibold">
                All Pairs Matched
              </p>
              <h3 className="mt-1 font-display text-3xl text-[#FAF6EC] tabular-nums">
                {moves} moves · {seconds}s
              </h3>
              <p className="mt-1 text-sm text-[#FAF6EC]/80">
                {bestMoves ? `Best (${difficulty} cards): ${bestMoves} moves` : 'Great memory!'}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <Button variant="marigold" onClick={() => startNewGame(difficulty)}>
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Play again
                </Button>
                <Button
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  onClick={() =>
                    trackEvent('game_share_whatsapp', {
                      game: 'park_match',
                      moves,
                      seconds,
                    })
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
      </div>

      {/* Side Scoreboard */}
      <div className="lg:col-span-5 space-y-5">
        <div className="rounded-[24px] bg-[#184636] border border-white/12 p-6 text-[#FAF6EC]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#F0B43C] font-semibold">
                Best ({difficulty} cards)
              </p>
              <p className="mt-1 font-display text-3xl tabular-nums">
                {bestMoves !== null ? `${bestMoves} moves` : 'No record yet'}
              </p>
            </div>
            <Trophy className="w-8 h-8 text-[#F0B43C]" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm text-[#FAF6EC]/80">
            Switch between 8, 12, or 16 cards anytime for a quick warm-up or full family challenge.
          </p>
        </div>

        <div className="rounded-[24px] bg-[#184636] border border-white/12 p-6 text-[#FAF6EC]">
          <h4 className="font-display text-xl font-medium">Top scores this session</h4>
          <p className="text-xs text-[#FAF6EC]/65 mt-1">
            Saved locally in this browser session only.
          </p>
          {sessionScores.length === 0 ? (
            <p className="mt-4 text-sm text-[#FAF6EC]/75">
              Finish a round to see your fastest move counts here.
            </p>
          ) : (
            <ol className="mt-4 space-y-2">
              {sessionScores.map((rec, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/6 text-sm tabular-nums"
                >
                  <span className="text-[#FAF6EC]/80">{rec.cards} cards</span>
                  <span className="font-semibold text-[#F0B43C]">
                    {rec.moves} moves · {rec.seconds}s
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
