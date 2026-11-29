// Scene 07 (0:23-0:30): calendar pages tear off fast; each tear snaps the figure back and bends it a bit more.
const { ctx, OX, GY, S, CREAM, DIM, ORANGE, clamp, lerp, easeOutCubic, easeInOut, prog, P, mix, figure, stage, dots, ground, I } = L;
window.DUR = 7;
const tears = []; { let tt = 0.35, iv = 0.62; while (tt < 6.6) { tears.push(tt); tt += iv; iv = Math.max(0.2, iv * 0.9); } }
const CX = OX + 1650, CY = GY - 720, CSC = 3.1;
function page(x, y, a, scale) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(scale, scale);
  ctx.fillStyle = '#0b0b0b'; ctx.beginPath(); ctx.roundRect(-150, -130, 300, 270, 22); ctx.fill();
  L.stroke(CREAM, 11, 24, () => { ctx.roundRect(-150, -130, 300, 270, 22); });
  L.fill(ORANGE, 20, () => ctx.roundRect(-150, -130, 300, 62, [22, 22, 0, 0]));
  L.stroke(CREAM, 9, 8, () => { for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) { ctx.moveTo(-110 + q * 66, -10 + r * 52); ctx.lineTo(-84 + q * 66, -10 + r * 52); } }, 0.0);
  ctx.restore();
}
window.render = function (t) {
  const n = tears.filter(x => x <= t).length, last = n ? tears[n - 1] : -9, since = t - last;
  const b = clamp(n / 14), snap = since < 0.3 ? Math.pow(1 - since / 0.3, 2) : 0;
  const cam = { x: OX + 1000, y: GY - 700, z: 1.0 + 0.08 * snap + 0.04 * (t / 7), sx: Math.sin(t * 90) * 14 * snap, sy: Math.cos(t * 110) * 10 * snap };
  stage(cam, () => {
    dots(t * 60); ground(t * 140);
    // clock
    const clx = OX + 2750, cly = GY - 1500;
    L.stroke(CREAM, 10, 20, () => ctx.arc(clx, cly, 150, 0, 7));
    const ang = Math.floor(t * 8) / 12 * Math.PI * 2;
    L.stroke(ORANGE, 9, 14, () => { ctx.moveTo(clx, cly); ctx.lineTo(clx + Math.sin(ang) * 120, cly - Math.cos(ang) * 120); });
    L.stroke(CREAM, 12, 14, () => { ctx.moveTo(clx, cly); ctx.lineTo(clx + Math.sin(ang / 12) * 80, cly - Math.cos(ang / 12) * 80); });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; L.stroke(CREAM, 6, 0, () => { ctx.moveTo(clx + Math.sin(a) * 128, cly - Math.cos(a) * 128); ctx.lineTo(clx + Math.sin(a) * 144, cly - Math.cos(a) * 144); }, 0.8); }
    // calendar: backing + stack of pages
    ctx.save(); ctx.translate(CX, CY); ctx.scale(CSC, CSC);
    L.stroke(CREAM, 12, 28, () => { ctx.moveTo(-70, -150); ctx.lineTo(-70, -108); ctx.moveTo(70, -150); ctx.lineTo(70, -108); }); ctx.restore();
    page(CX + 14, CY + 16, 0, CSC); page(CX, CY, 0, CSC); // blank stack
    // the page being torn
    if (since < 0.38 && n) {
      const u = since / 0.38;
      ctx.save(); ctx.globalAlpha = 1 - u * u; page(CX + easeOutCubic(u) * 500, CY - easeOutCubic(u) * 1500, easeOutCubic(u) * 0.9, CSC * (1 + 0.25 * u)); ctx.restore();
    }
    // figure: bends with each tear, snaps back to the same spot
    const J = mix(P.STAND, P.OLD, easeInOut(b));
    figure(J, { x: OX - 260 * snap, y: GY, phone: null });
    L.glowSpot(CX, CY, 1600, 'rgba(255,106,26,A)', 0.06 + 0.1 * snap);
  }, () => L.flash('#F6F1EB', 0.10 * (since < 0.07 ? 1 : 0)));
};
