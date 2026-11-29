// Scene 13 (0:50-0:54.4): outro / call to action. Same horizon as the end of scene 12, big comment prompt, bouncing arrow.
const { ctx, GY, CREAM, ORANGE, clamp, prog, easeOutCubic, figure, stage, dots, ground, fw, P } = L;
const DW = L.DW, DH = L.DH;
window.DUR = 4.4;
const FOOT = fw(P.STRIDE.fR);
window.render = function (t) {
  const cam = { x: FOOT[0] + 300, y: GY - 420, z: 0.78 };
  stage(cam, () => {
    dots(t * 20); ground(t * 20);
    figure(P.STRIDE, { alpha: 0.7 });
    const half = 5280, sy = GY - 6, pulse = 1 + 0.05 * Math.sin(t * 3);
    L.glowSpot(FOOT[0], sy - 120, 1500 * 1.4, 'rgba(255,106,26,A)', 0.45 * pulse);
    const g = ctx.createLinearGradient(0, sy - 900, 0, sy); g.addColorStop(0, 'rgba(255,106,26,0)'); g.addColorStop(1, 'rgba(255,106,26,0.22)');
    ctx.fillStyle = g; ctx.fillRect(FOOT[0] - half, sy - 900, half * 2, 900);
    L.stroke(ORANGE, 10, 70, () => { ctx.moveTo(FOOT[0] - half, sy); ctx.lineTo(FOOT[0] + half, sy); });
    L.stroke('#FFD9B8', 5, 20, () => { ctx.moveTo(FOOT[0] - half * 0.7, sy); ctx.lineTo(FOOT[0] + half * 0.7, sy); });
  }, () => {
    // bouncing arrow pointing down at the comments
    const a = prog(t, 1.35, 1.7); if (a <= 0) return;
    const bob = Math.sin((t - 1.35) * 7) * 28;
    ctx.save(); ctx.setTransform(L.K, 0, 0, L.K, 0, 0); ctx.globalAlpha = a;
    ctx.translate(DW / 2, 2050 + bob);
    L.stroke(ORANGE, 44, 60, () => { ctx.moveTo(-120, -70); ctx.lineTo(0, 50); ctx.lineTo(120, -70); });
    ctx.restore();
  });
};
