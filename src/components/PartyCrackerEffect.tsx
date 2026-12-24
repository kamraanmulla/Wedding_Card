import React, { useEffect, useRef } from 'react';

interface PartyCrackerEffectProps {
  /** Incrementing counter triggers a fresh celebratory burst each time */
  triggerKey: number;
  reducedMotion: boolean;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  color: string;
  shape: 'rect' | 'ribbon' | 'circle' | 'diamond';
  gravity: number;
  drag: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  opacity: number;
  life: number;
  maxLife: number;
}

const CELEBRATION_COLORS = [
  '#FFF8E0', // Luminous pearl ivory
  '#F6EBD0', // Soft champagne
  '#E8CF8E', // Warm gold foil
  '#D0B065', // Card antique gold
  '#C49B3E', // Rich brass gold
  '#FAF6EE', // Crisp ivory
  '#1E5EC4', // Royal sapphire accent
  '#F0D78C', // Bright foil glint
];

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Full-viewport canvas party-cracker burst firing twin angled gold, ivory &
 * royal-blue confetti cannons from left and right plus a delicate crest pop.
 * Lives above the scene transition so confetti falls seamlessly into the card reveal.
 */
export const PartyCrackerEffect: React.FC<PartyCrackerEffectProps> = ({
  triggerKey,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const timeoutsRef = useRef<number[]>([]);
  const piecesRef = useRef<ConfettiPiece[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (triggerKey === 0 || reducedMotion) {
      piecesRef.current = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnBurst = (
      originX: number,
      originY: number,
      angleDeg: number,
      spreadDeg: number,
      count: number,
      speedMin: number,
      speedMax: number,
    ) => {
      for (let i = 0; i < count; i++) {
        const angleRad =
          ((angleDeg + randomBetween(-spreadDeg / 2, spreadDeg / 2)) * Math.PI) /
          180;
        const speed = randomBetween(speedMin, speedMax);
        const shapeRoll = Math.random();
        const shape: ConfettiPiece['shape'] =
          shapeRoll < 0.42
            ? 'rect'
            : shapeRoll < 0.72
              ? 'ribbon'
              : shapeRoll < 0.88
                ? 'diamond'
                : 'circle';

        const width =
          shape === 'ribbon'
            ? randomBetween(3.5, 5.5)
            : shape === 'circle'
              ? randomBetween(4, 6.5)
              : randomBetween(6, 10.5);
        const height =
          shape === 'ribbon'
            ? randomBetween(14, 22)
            : shape === 'circle'
              ? width
              : randomBetween(5, 8.5);

        piecesRef.current.push({
          x: originX + randomBetween(-6, 6),
          y: originY + randomBetween(-6, 6),
          vx: Math.cos(angleRad) * speed,
          vy: Math.sin(angleRad) * speed,
          width,
          height,
          rotation: randomBetween(0, Math.PI * 2),
          rotationSpeed: randomBetween(-0.14, 0.14),
          tilt: randomBetween(0, Math.PI * 2),
          tiltSpeed: randomBetween(0.08, 0.22),
          color:
            CELEBRATION_COLORS[
              Math.floor(Math.random() * CELEBRATION_COLORS.length)
            ],
          shape,
          gravity: randomBetween(0.18, 0.3),
          drag: randomBetween(0.976, 0.986),
          swayAmp: randomBetween(0.6, 1.8),
          swayFreq: randomBetween(0.04, 0.085),
          swayPhase: randomBetween(0, Math.PI * 2),
          opacity: 1,
          life: 0,
          maxLife: randomBetween(145, 225),
        });
      }
    };

    const w = window.innerWidth;
    const h = window.innerHeight;
    const isMobile = w < 640;
    const sideCount = isMobile ? 42 : 68;
    const centerCount = isMobile ? 28 : 42;
    const sideSpeedMin = isMobile ? 9 : 13;
    const sideSpeedMax = isMobile ? 16 : 23;

    // Beat 1: Twin angled party-cracker cannons firing symmetrically inward & upward
    spawnBurst(w * 0.04, h * 0.72, -62, 34, sideCount, sideSpeedMin, sideSpeedMax);
    spawnBurst(w * 0.96, h * 0.72, -118, 34, sideCount, sideSpeedMin, sideSpeedMax);

    // Beat 2: Delicate upper crown pop as the invitation rises into center
    const t1 = window.setTimeout(() => {
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      spawnBurst(cw * 0.5, ch * 0.36, -90, 125, centerCount, 5.5, isMobile ? 11 : 14);
    }, 280);
    timeoutsRef.current.push(t1);

    // Beat 3: Soft follow-up shimmer poppers
    const t2 = window.setTimeout(() => {
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      spawnBurst(
        cw * 0.14,
        ch * 0.62,
        -66,
        28,
        Math.round(sideCount * 0.45),
        sideSpeedMin * 0.85,
        sideSpeedMax * 0.9,
      );
      spawnBurst(
        cw * 0.86,
        ch * 0.62,
        -114,
        28,
        Math.round(sideCount * 0.45),
        sideSpeedMin * 0.85,
        sideSpeedMax * 0.9,
      );
    }, 520);
    timeoutsRef.current.push(t2);

    const drawFrame = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      ctx.clearRect(0, 0, vw, vh);

      const active: ConfettiPiece[] = [];
      for (const p of piecesRef.current) {
        p.life += 1;
        if (p.life >= p.maxLife || p.y > vh + 40) continue;

        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx + Math.sin(p.life * p.swayFreq + p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.tilt += p.tiltSpeed;

        const lifeRatio = p.life / p.maxLife;
        p.opacity = lifeRatio < 0.7 ? 1 : Math.max(0, 1 - (lifeRatio - 0.7) / 0.3);

        // Simulate realistic fluttering paper flip
        const scaleY = Math.cos(p.tilt);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.max(0.18, Math.abs(scaleY)));
        ctx.globalAlpha = p.opacity * 0.94;
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.width / 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.height / 2);
          ctx.lineTo(p.width / 2, 0);
          ctx.lineTo(0, p.height / 2);
          ctx.lineTo(-p.width / 2, 0);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'ribbon') {
          // Slightly curved party streamer piece
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        } else {
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        }

        ctx.restore();
        active.push(p);
      }

      piecesRef.current = active;
      if (active.length > 0) {
        rafRef.current = window.requestAnimationFrame(drawFrame);
      } else {
        ctx.clearRect(0, 0, vw, vh);
        rafRef.current = null;
      }
    };

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', resize);
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
      timeoutsRef.current = [];
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [triggerKey, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] h-full w-full"
    />
  );
};
