// Scene 12 (0:48-0:50): camera pulls back, the spark becomes a glowing horizon line, fade to black, emblem appears.
// NOTE: the emblem below is a placeholder (ring + rising sun + "DAY ONE ERA"). Replace with the real logo in the edit.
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
  }, () => {
    const fade = prog(t, 1.2, 1.5);
    ctx.save(); ctx.fillStyle = '#000'; ctx.globalAlpha = fade; ctx.fillRect(0, 0, DW, DH); ctx.restore();
    const e = easeOutCubic(prog(t, 1.45, 1.95)); if (e <= 0) return;
    ctx.save(); ctx.translate(DW / 2, DH / 2 - 230); ctx.globalAlpha = e; ctx.scale(1.3 * (0.92 + 0.08 * e), 1.3 * (0.92 + 0.08 * e));
    L.stroke(ORANGE, 14, 50, () => ctx.arc(0, 0, 330, 0, 7));
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 312, 0, 7); ctx.clip();
    L.fill(ORANGE, 60, () => ctx.arc(0, 70, 150, Math.PI, 0)); // rising sun
    for (let i = 0; i < 7; i++) { const a = Math.PI + (i + 0.5) / 7 * Math.PI; L.stroke(ORANGE, 12, 20, () => { ctx.moveTo(Math.cos(a) * 190, 70 + Math.sin(a) * 190); ctx.lineTo(Math.cos(a) * 255, 70 + Math.sin(a) * 255); }); }
    L.stroke(CREAM, 12, 26, () => { ctx.moveTo(-330, 70); ctx.lineTo(330, 70); });
    ctx.restore();
    ctx.fillStyle = CREAM; ctx.shadowColor = CREAM; ctx.shadowBlur = 30 * L.K; ctx.textAlign = 'center';
    ctx.font = '800 150px "Helvetica Neue", Arial, sans-serif'; ctx.fillText('DAY ONE', 0, 560);
    ctx.fillStyle = ORANGE; ctx.shadowColor = ORANGE; ctx.font = '800 96px "Helvetica Neue", Arial, sans-serif'; ctx.fillText('E R A', 0, 690);
    ctx.restore();
  });
};
