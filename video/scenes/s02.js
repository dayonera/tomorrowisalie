// Scene 02 (0:02-0:08): three app cards fly in, bounce, shatter. Figure's head follows each.
const { ctx, OX, GY, S, CREAM, ORANGE, clamp, lerp, easeOutBack, easeOutCubic, easeInOut, prog, P, copy, figure, stage, dots, ground, I } = L;
window.DUR = 6;
const icons = [I.cart, I.parcel, I.robot];
function cardState(k, t) {
  const ts = 0.2 + k * 1.9, u = t - ts;
  if (u < 0 || u > 2.1) return null;
  const x = u < 0.55 ? lerp(OX + 2700, OX + 860, easeOutBack(prog(u, 0, 0.55), 1.6)) : OX + 860 - (u - 0.55) * 90;
  const y = GY - 700 + (u < 0.55 ? 0 : Math.sin((u - 0.55) * 5) * 14);
  return { u, x, y, k };
}
window.render = function (t) {
  const cam = { x: OX + 850, y: GY - 520, z: 1.04 + 0.05 * (t / 6) };
  stage(cam, () => {
    dots(t * 45); ground(t * 90);
    // head follows the active card
    let look = 0;
    for (let k = 0; k < 3; k++) { const c = cardState(k, t); if (c && c.u < 1.25) look = L.clamp((c.x - OX - 500) / 90, -10, 30); }
    const J = copy(P.STAND); J.head[0] += look * 0.9; J.neck[0] += look * 0.25; J.head[1] += Math.sin(t * 2.4) * 3;
    figure(J, { phone: { ang: 0.12, tint: 1 } });
    for (let k = 0; k < 3; k++) {
      const c = cardState(k, t); if (!c) continue;
      if (c.u < 1.25) {
        const sc = c.u < 0.55 ? 1 : 1 + 0.12 * Math.max(0, (c.u - 1.1) * 6);
        ctx.save(); ctx.translate(c.x, c.y); ctx.scale(sc, sc);
        L.fill('#0b0b0b', 0, () => ctx.roundRect(-220, -220, 440, 440, 64));
        L.stroke(CREAM, 10, 40, () => ctx.roundRect(-220, -220, 440, 440, 64));
        icons[k](0, 0, 1.55, ORANGE);
        ctx.restore();
        if (c.u > 1.1) L.flash('#FF6A1A', 0.04);
      } else {
        const p = (c.u - 1.25) / 0.85;
        L.shards(c.x, c.y, p, 46, { seed: k * 91, color: [ORANGE, CREAM, ORANGE], speed: 1000, size: 34 });
        L.ring(c.x, c.y, p, 520, ORANGE, 14);
      }
    }
  });
};
