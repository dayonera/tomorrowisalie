// V3 scene 6 (23-28.5s): four stairs, one step per line: scared, tired, bad, just start.
const { ctx, OX, GY, S, ORANGE, CREAM, GOLD, clamp, lerp, easeOutBack, easeInOut, prog, P, mix, figure, stage, dots, ground } = L;
window.DUR = 5.5;
const B = 190, H = 150, X0 = 700, steps = [0.35, 1.55, 2.75, 3.95];
const topOf = k => GY - (k + 1) * H, cx = k => X0 + k * B + B / 2 - 14;
function pos(t) { // returns {x, y, u (0..1 step progress)}
  let k = -1, prev = { x: 470, y: GY };
  for (let i = 0; i < 4; i++) {
    const u = prog(t, steps[i], steps[i] + 0.4);
    const tgt = { x: cx(i), y: topOf(i) };
    if (u <= 0) return { x: prev.x, y: prev.y, u: 0 };
    if (u < 1) { const e = easeInOut(u); return { x: lerp(prev.x, tgt.x, e), y: lerp(prev.y, tgt.y, e) - Math.sin(u * Math.PI) * 150, u }; }
    prev = tgt;
  }
  return { x: prev.x, y: prev.y, u: 0 };
}
window.render = function (t) {
  const p = pos(t), elev = GY - p.y, z = 1.0;
  const cam = { x: OX + 380, y: GY - (elev * 0.9 + 1040) + 440 / z, z };
  stage(cam, () => {
    dots(t * 30); ground(t * 20);
    for (let k = 0; k < 4; k++) {
      const pop = easeOutBack(prog(t, 0.0 + k * 0.12, 0.3 + k * 0.12), 2.0); if (pop <= 0) continue;
      const x = X0 + k * B, top = topOf(k), h = GY - top;
      ctx.save(); ctx.translate(x + B / 2, GY); ctx.scale(pop, pop); ctx.translate(-(x + B / 2), -GY);
      L.fill('rgba(255,106,26,0.13)', 0, () => ctx.roundRect(x, top, B - 10, h, 14)); L.stroke(ORANGE, 10, 34, () => ctx.roundRect(x, top, B - 10, h, 14));
      ctx.restore();
    }
    const J = mix(P.STAND, P.STEP, Math.sin(p.u * Math.PI));
    figure(J, { x: p.x, y: p.y, phone: null });
    for (let i = 0; i < 4; i++) L.ring(cx(i), topOf(i), prog(t, steps[i] + 0.35, steps[i] + 0.9), 240, ORANGE, 10);
  });
};
