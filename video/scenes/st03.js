// V3 scene 3 (8-13s): "I'll start Monday" - calendar pages tear off, figure snaps back and ages.
const { ctx, OX, GY, S, CREAM, ORANGE, clamp, lerp, easeOutCubic, easeInOut, prog, P, mix, figure, stage, dots, ground } = L;
window.DUR = 5.0;
const tears = []; { let tt = 0.3, iv = 0.6; while (tt < 4.6) { tears.push(tt); tt += iv; iv = Math.max(0.22, iv * 0.88); } }
const CX = OX + 560, CY = GY - 620, CSC = 1.9;
function page(x, y, a, sc) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(sc, sc);
  ctx.fillStyle = '#0b0b0b'; ctx.beginPath(); ctx.roundRect(-150, -130, 300, 270, 22); ctx.fill();
  L.stroke(CREAM, 11, 24, () => ctx.roundRect(-150, -130, 300, 270, 22));
  L.fill(ORANGE, 20, () => ctx.roundRect(-150, -130, 300, 62, [22, 22, 0, 0]));
  ctx.restore();
}
window.render = function (t) {
  const n = tears.filter(x => x <= t).length, since = n ? t - tears[n - 1] : 9;
  const b = clamp(n / 10), snap = since < 0.3 ? Math.pow(1 - since / 0.3, 2) : 0, z = 1.0 + 0.05 * snap;
  const cam = { x: OX + 220, y: GY - 1040 + 440 / z, z, sx: Math.sin(t * 90) * 16 * snap, sy: Math.cos(t * 110) * 12 * snap };
  stage(cam, () => {
    dots(t * 60); ground(t * 120);
    ctx.save(); ctx.translate(CX, CY); ctx.scale(CSC, CSC);
    L.stroke(CREAM, 12, 28, () => { ctx.moveTo(-70, -150); ctx.lineTo(-70, -108); ctx.moveTo(70, -150); ctx.lineTo(70, -108); }); ctx.restore();
    page(CX + 12, CY + 14, 0, CSC); page(CX, CY, 0, CSC);
    if (since < 0.4 && n) { const u = since / 0.4; ctx.save(); ctx.globalAlpha = 1 - u * u; page(CX + easeOutCubic(u) * 420, CY - easeOutCubic(u) * 1300, easeOutCubic(u) * 0.9, CSC * (1 + 0.25 * u)); ctx.restore(); }
    figure(mix(P.STAND, P.OLD, easeInOut(b)), { x: OX - 150 - 240 * snap, y: GY, phone: null });
    L.glowSpot(CX, CY, 1100, 'rgba(255,106,26,A)', 0.06 + 0.1 * snap);
  }, () => L.flash('#F6F1EB', since < 0.07 && n ? 0.1 : 0));
};
