// Scene 08 (0:30-0:33): figure lies on a couch; a big orange arrow kicks the couch away; figure tumbles and lands standing.
const { ctx, OX, GY, S, CREAM, ORANGE, clamp, lerp, easeOutCubic, easeInOut, easeInCubic, prog, P, mix, figure, stage, dots, ground, I } = L;
window.DUR = 3;
const CCX = OX + 560, CCY = GY - 250, CS = 2.6, SEAT = GY - 224;
window.render = function (t) {
  const hit = 1.08, since = t - hit;
  const cam = { x: OX + 800, y: GY - 650, z: 1.05 + (since > 0 && since < 0.3 ? 0.05 * (1 - since / 0.3) : 0), sx: since > 0 && since < 0.4 ? Math.sin(t * 120) * 20 * (1 - since / 0.4) : 0, sy: 0 };
  stage(cam, () => {
    dots(t * 40); ground(t * 70);
    // couch
    let cx = CCX, cy = CCY, cr = 0;
    if (since > 0) { cx += since * 1900; cy += -since * 1500 + since * since * 1700; cr = since * 6; }
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(cr); I.couch(0, 0, CS, CREAM); ctx.restore();
    // figure
    if (t < hit) {
      const br = Math.sin(t * 3) * 5, J = mix(P.LIE, P.LIE, 0); J.neck[1] += br * 0.4;
      figure(J, { x: CCX - 160, y: SEAT, flip: false });
    } else {
      const k = clamp((t - hit) / 0.95), lk = clamp((t - hit - 0.95) / 0.3);
      const x = lerp(CCX - 160 + 200, OX + 260, easeInOut(k)), y = lerp(SEAT - 80, GY, easeInCubic(Math.max(0, k))) - Math.sin(k * Math.PI) * 650;
      const J = mix(P.LIE, P.STAND, easeInOut(clamp(k * 1.15)));
      const sq = lk > 0 && lk < 1 ? 1 - 0.16 * Math.sin(lk * Math.PI) : 1;
      figure(J, { x: k < 1 ? x : OX + 260, y: k < 1 ? y : GY, rot: k < 1 ? -k * Math.PI * 4 : 0, sy: sq, sx: 2 - sq });
    }
    // the arrow
    const ap = prog(t, 0.72, hit);
    if (ap > 0 && since < 0.5) {
      const ax = lerp(CCX - 2700, CCX - 520 - 160, easeInCubic(ap)) + (since > 0 ? since * 700 : 0);
      I.arrow(ax, CCY + 10, 2.6, ORANGE); ctx.save(); ctx.globalAlpha = 0.35; I.arrow(ax - 260, CCY + 10, 2.6, ORANGE); ctx.restore();
    }
    if (since > 0) { L.ring(CCX - 520, CCY, prog(t, hit, hit + 0.5), 700, ORANGE, 30); L.shards(CCX - 520, CCY, prog(t, hit, hit + 0.6), 30, { color: [ORANGE, CREAM], speed: 900, grav: 200 }); }
  }, () => L.flash('#FF6A1A', 0.3 * (since > 0 ? Math.max(0, 1 - since / 0.15) : 0)));
};
