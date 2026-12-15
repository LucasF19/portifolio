import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import type { Theme } from "../theme";

type Scene = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => void;

const random = (min: number, max: number) => min + Math.random() * (max - min);

/** Estrelas piscando no céu e, de tempos em tempos, uma estrela cadente. */
function createStars(): Scene {
  const skyHeight = 0.3;
  const meteorDuration = 0.9;
  const stars = Array.from({ length: 110 }, () => ({
    x: Math.random(),
    y: Math.random() * skyHeight,
    radius: random(0.4, 1.5),
    speed: random(0.6, 2.2),
    phase: random(0, Math.PI * 2),
  }));
  let meteor = { start: 2, x: 0.75, y: 0.06 };

  return (ctx, width, height, time) => {
    ctx.fillStyle = "#fff";
    for (const star of stars) {
      const fadeNearHorizon = 1 - star.y / skyHeight;
      ctx.globalAlpha = (0.5 + 0.5 * Math.sin(time * star.speed + star.phase)) * fadeNearHorizon;
      ctx.beginPath();
      ctx.arc(star.x * width, star.y * height, star.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    const progress = (time - meteor.start) / meteorDuration;
    if (progress > 1) {
      meteor = { start: time + random(4, 9), x: random(0.4, 0.95), y: random(0.02, 0.12) };
    } else if (progress > 0) {
      const headX = meteor.x * width - progress * 320;
      const headY = meteor.y * height + progress * 130;
      const trail = ctx.createLinearGradient(headX, headY, headX + 120, headY - 49);
      trail.addColorStop(0, "rgba(255,255,255,0.95)");
      trail.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalAlpha = Math.sin(progress * Math.PI);
      ctx.strokeStyle = trail;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(headX, headY);
      ctx.lineTo(headX + 120, headY - 49);
      ctx.stroke();
    }
  };
}

/** Pétalas da árvore caindo com o vento. */
function createPetals(): Scene {
  const colors = ["#e3b5ff", "#b79bff", "#ffc4ec"];
  const petals = Array.from({ length: 38 }, (_, index) => ({
    x: Math.random(),
    y: Math.random(),
    size: random(3, 7),
    fall: random(0.025, 0.06),
    drift: random(0.015, 0.045),
    spin: random(0.5, 1.6),
    phase: random(0, Math.PI * 2),
    color: colors[index % colors.length],
  }));

  return (ctx, width, height, time) => {
    ctx.globalAlpha = 0.75;
    for (const petal of petals) {
      const x = ((petal.x + time * petal.drift) % 1.1) - 0.05;
      const y = ((petal.y + time * petal.fall) % 1.1) - 0.05;
      const sway = Math.sin(time * petal.spin + petal.phase);

      ctx.save();
      ctx.translate(x * width + sway * 18, y * height);
      ctx.rotate(time * petal.spin * 0.6 + petal.phase);
      ctx.fillStyle = petal.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, petal.size, petal.size * (0.25 + 0.3 * Math.abs(sway)), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  };
}

export function ParticleField({ theme }: { theme: Theme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reduceMotion) return;

    const draw = theme === "personal" ? createPetals() : createStars();
    const ratio = Math.min(window.devicePixelRatio, 2);
    const startedAt = performance.now();
    let frame = 0;

    const render = (now: number) => {
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      draw(ctx, canvas.clientWidth, canvas.clientHeight, (now - startedAt) / 1000);
      frame = requestAnimationFrame(render);
    };

    const resizeObserver = new ResizeObserver(() => {
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
    });
    resizeObserver.observe(canvas);

    // Só anima enquanto o canvas está na tela.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(render);
    });
    visibilityObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [theme, reduceMotion]);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />;
}
