// Scene 09 (0:33-0:37): four tiny glowing blocks appear in front of the figure; it steps on the first like a stair.
const { ctx, OX, GY, S, CREAM, ORANGE, GOLD, clamp, lerp, easeOutBack, easeOutCubic, easeInOut, prog, P, mix, copy, figure, stage, dots, ground, I } = L;
window.DUR = 4;
const B = 190, BX = OX + 330;
const icons = [(x, y) => I.bulb(x, y, 1.0, GOLD), (x, y) => I.page(x, y, 1.0, CREAM), (x, y) => I.timer(x, y, 1.0, ORANGE), (x, y) => I.sun(x, y, 1.0, GOLD)];
window.render = function (t) {
  const cam = { x: OX + 700 + t * 40, y: GY - 560, z: 1.12 + 0.04 * (t / 4) };
  stage(cam, () => {
    dots(t * 40); ground(t * 70);
    for (let i = 0; i < 4; i++) {
      const pop = easeOutBack(prog(t, 0.35 + i * 0.5, 0.65 + i * 0.5), 2.2); if (pop <= 0) continue;
      const x = BX + i * (B + 14), top = GY - (i + 1) * 150, h = GY - top;
      ctx.save(); ctx.translate(x + B / 2, top + h); ctx.scale(pop, pop); ctx.translate(-(x + B / 2), -(top + h));
      L.fill('rgba(255,106,26,0.13)', 0, () => ctx.roundRect(x, top, B, h, 14));
      L.stroke(ORANGE, 10, 34, () => ctx.roundRect(x, top, B, h, 14));
      icons[i](x + B / 2, top + Math.min(h, 190) / 2 + 6); ctx.restore();
      L.ring(x + B / 2, top, prog(t, 0.35 + i * 0.5, 0.95 + i * 0.5), 200, ORANGE, 8);
    }
    const u = easeInOut(prog(t, 2.5, 3.4));
    const J = mix(P.STAND, P.STEP, u); J.head[1] += Math.sin(t * 2) * 2;
    figure(J, { x: OX + 90 * u, phone: { ang: 0.12, tint: 1 } });
  });
};
