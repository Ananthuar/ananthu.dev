import { useEffect, useRef } from "react";

const EYE_CHARS = " .:-=+*#%@01";

/**
 * Lightweight desktop CAD Optic Sensor & Sightline HUD inspired by
 * pavanjoshi914/dev-portfolio-template. Pure math + 2D canvas, zero camera access.
 */
export default function OpticCursorHUD({ theme, xrayMode = false, enabled = true }) {
  const canvasRef = useRef(null);
  const propsRef = useRef({ theme, xrayMode, enabled });

  useEffect(() => {
    propsRef.current = { theme, xrayMode, enabled };
  }, [theme, xrayMode, enabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const mouse = {
      x: width * 0.5,
      y: height * 0.5,
      sx: width * 0.5,
      sy: height * 0.5,
      active: false,
      lastMove: 0,
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      mouse.lastMove = performance.now();
    };
    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);

    let animId = 0;

    const draw = (now) => {
      animId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, width, height);

      const { theme: curTheme, xrayMode: isXray, enabled: isOn } = propsRef.current;
      if (!isOn || width < 1024) return;

      mouse.sx += (mouse.x - mouse.sx) * 0.16;
      mouse.sy += (mouse.y - mouse.sy) * 0.16;

      // Optic sensor anchored unobtrusively top-right below navbar
      const cx = width - 92;
      const cy = 112;
      const radius = 38;

      const dx = mouse.sx - cx;
      const dy = mouse.sy - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxPupil = 11;
      const px = cx + (dx / dist) * Math.min(maxPupil, dist * 0.035);
      const py = cy + (dy / dist) * Math.min(maxPupil, dist * 0.035);

      const accent = curTheme.accent;
      const ink = curTheme.ink;
      const idleFade = mouse.active ? Math.max(0.28, 1 - (now - mouse.lastMove) / 6000) : 0.25;

      // 1. ASCII Optic Sensor Sphere
      ctx.save();
      ctx.font = '8px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const stepX = 6.2;
      const stepY = 7.4;
      for (let gy = -radius; gy <= radius; gy += stepY) {
        for (let gx = -radius; gx <= radius; gx += stepX) {
          const dCenter = Math.hypot(gx, gy);
          if (dCenter > radius) continue;
          const worldX = cx + gx;
          const worldY = cy + gy;
          const dPupil = Math.hypot(worldX - px, worldY - py);

          let intensity = 1 - dCenter / radius;
          let isIris = false;
          if (dPupil < 6.5) {
            intensity = 0.08;
          } else if (dPupil < 13.5) {
            intensity = 0.92;
            isIris = true;
          }

          const charIdx = Math.min(
            EYE_CHARS.length - 1,
            Math.max(0, Math.floor(intensity * (EYE_CHARS.length - 1)))
          );
          ctx.fillStyle = isIris ? accent : ink;
          ctx.globalAlpha = isIris
            ? isXray
              ? 0.9
              : 0.58 * idleFade + 0.16
            : (isXray ? 0.42 : 0.22) * intensity;
          ctx.fillText(EYE_CHARS[charIdx], worldX, worldY);
        }
      }

      // Corner brackets around optic
      ctx.strokeStyle = accent;
      ctx.globalAlpha = isXray ? 0.65 : 0.28;
      ctx.lineWidth = 1;
      const b = radius + 8;
      const leg = 8;
      [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].forEach(([sx, sy]) => {
        ctx.beginPath();
        ctx.moveTo(cx + sx * b, cy + sy * (b - leg));
        ctx.lineTo(cx + sx * b, cy + sy * b);
        ctx.lineTo(cx + sx * (b - leg), cy + sy * b);
        ctx.stroke();
      });

      // Micro telemetry readout under optic
      ctx.globalAlpha = isXray ? 0.78 : 0.36;
      ctx.fillStyle = ink;
      ctx.textAlign = "right";
      ctx.font = '9px "IBM Plex Mono", ui-monospace, monospace';
      const nx = (mouse.sx / width).toFixed(3);
      const ny = (mouse.sy / height).toFixed(3);
      ctx.fillText(`['optic:u'] ${nx}`, cx + b, cy + b + 14);
      ctx.fillText(`y:${ny} ${isXray ? "XRAY" : "LOCK"}`, cx + b, cy + b + 25);

      // 2. Dashed CAD sightline from pupil to cursor reticle
      if (mouse.active && (isXray || now - mouse.lastMove < 4200)) {
        ctx.setLineDash([3, 5]);
        ctx.strokeStyle = accent;
        ctx.globalAlpha = isXray ? 0.36 : 0.16 * idleFade;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(mouse.sx, mouse.sy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Minimal rectangular target box at cursor
        ctx.globalAlpha = isXray ? 0.65 : 0.32 * idleFade;
        ctx.strokeRect(mouse.sx - 7, mouse.sy - 5, 14, 10);
      }

      ctx.restore();
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none hidden lg:block"
    />
  );
}
