// V3 scene 7 (28.5-34.2s): spark -> horizon glow, "Day one is today", then the call to action.
const { ctx, OX, GY, S, CREAM, ORANGE, clamp, lerp, easeOutCubic, easeInOut, prog, P, figure, stage, dots, ground, fw } = L;
const DW = L.DW;
window.DUR = 5.7;
const FOOT = fw(P.STRIDE.fR);
window.render = function (t) {
  const e = easeInOut(prog(t, 0, 1.25)), z = lerp(1.6, 0.78, e);
  const cam = { x: FOOT[0] + 60, y: lerp(GY - 520, GY - 476, e), z };
  stage(cam, () => {
    dots(t * 20); ground(t * 20);
    figure(P.STRIDE, { alpha: 1 - 0.3 * prog(t, 0, 1.2) });
    const w = easeOutCubic(prog(t, 0.15, 1.0)), half = 80 + w * 5200, sy = GY - 6, pulse = 1 + 0.05 * Math.sin(t * 3);
    L.glowSpot(FOOT[0], sy - 120 * w, 1500 * (0.4 + w), 'rgba(255,106,26,A)', 0.45 * pulse);
    const g = ctx.createLinearGradient(0, sy - 900, 0, sy); g.addColorStop(0, 'rgba(255,106,26,0)'); g.addColorStop(1, `rgba(255,106,26,${0.22 * w})`);
    ctx.fillStyle = g; ctx.fillRect(FOOT[0] - half, sy - 900, half * 2, 900);
    L.stroke(ORANGE, 16 - 6 * w, 70, () => { ctx.moveTo(FOOT[0] - half, sy); ctx.lineTo(FOOT[0] + half, sy); });
    L.stroke('#FFD9B8', 5, 20, () => { ctx.moveTo(FOOT[0] - half * 0.7, sy); ctx.lineTo(FOOT[0] + half * 0.7, sy); });
  }, () => {
    const a = prog(t, 3.3, 3.65); if (a <= 0) return;
    const bob = Math.sin((t - 3.3) * 7) * 28;
    ctx.save(); ctx.setTransform(L.K, 0, 0, L.K, 0, 0); ctx.globalAlpha = a; ctx.translate(DW / 2, 2150 + bob);
    L.stroke(ORANGE, 44, 60, () => { ctx.moveTo(-120, -70); ctx.lineTo(0, 50); ctx.lineTo(120, -70); }); ctx.restore();
  });
};
