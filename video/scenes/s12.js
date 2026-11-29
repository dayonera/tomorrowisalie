// Scene 12 (0:48-0:50): camera pulls back, the spark becomes a glowing horizon line.
// The emblem was removed: the scene flows straight into scene 13 (the outro / call to action).
const { ctx, OX, GY, S, CREAM, ORANGE, clamp, lerp, easeOutCubic, easeInOut, prog, P, mix, figure, stage, dots, ground, fw } = L;
const DW = L.DW, DH = L.DH;
window.DUR = 2;
const FOOT = fw(L.P.STRIDE.fR);
window.render = function (t) {
  const z = lerp(1.6, 0.78, easeInOut(prog(t, 0, 1.3)));
  const cam = { x: lerp(FOOT[0] - 120, FOOT[0] + 300, easeInOut(prog(t, 0, 1.3))), y: lerp(GY - 450, GY - 420, easeInOut(prog(t, 0, 1.3))), z };
  stage(cam, () => {
    dots(t * 20); ground(t * 20);
    figure(L.P.STRIDE, { alpha: 1 - 0.3 * prog(t, 0, 1.2) });
    const w = easeOutCubic(prog(t, 0.15, 1.0)), half = 80 + w * 5200, sy = GY - 6;
    L.glowSpot(FOOT[0], sy - 120 * w, 1500 * (0.4 + w), 'rgba(255,106,26,A)', 0.45);
    ctx.save();
    const g = ctx.createLinearGradient(0, sy - 900, 0, sy); g.addColorStop(0, 'rgba(255,106,26,0)'); g.addColorStop(1, `rgba(255,106,26,${0.22 * w})`);
    ctx.fillStyle = g; ctx.fillRect(FOOT[0] - half, sy - 900, half * 2, 900); ctx.restore();
    L.stroke(ORANGE, 16 - 6 * w, 70, () => { ctx.moveTo(FOOT[0] - half, sy); ctx.lineTo(FOOT[0] + half, sy); });
    L.stroke('#FFD9B8', 5, 20, () => { ctx.moveTo(FOOT[0] - half * 0.7, sy); ctx.lineTo(FOOT[0] + half * 0.7, sy); });
  });
};
