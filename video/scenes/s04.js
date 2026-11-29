// Scene 04 (0:11-0:15): folder grows huge, opens, bookmarks pour out and become gravestones. Heavy push-in.
const { ctx, OX, GY, S, CREAM, DIM, ORANGE, clamp, lerp, easeOutCubic, easeInOut, easeInCubic, prog, P, mix, figure, stage, dots, ground, I, R } = L;
window.DUR = 4;
const N = 18, FXC = OX + 2350;
window.render = function (t) {
  const zoom = 1.0 + 0.3 * easeInOut(t / 4);
  const cam = { x: OX + 1300 + t * 25, y: GY - 700, z: zoom, sy: Math.sin(t * 40) * (t > 1.1 && t < 1.4 ? 6 : 0) };
  stage(cam, () => {
    dots(t * 20); ground(t * 40);
    const fs = lerp(1.15, 5.2, easeInOut(prog(t, 0, 1.15)));
    const fx = lerp(OX + 1150, FXC, easeInOut(prog(t, 0, 1.15)));
    const open = easeOutCubic(prog(t, 1.2, 1.6));
    // gravestones first (behind folder front lid is fine)
    for (let i = 0; i < N; i++) {
      const ts = 1.5 + i * 0.075, u = (t - ts) / 0.8;
      const x = OX + 760 + i * 118 + (R(i + 3) - 0.5) * 24;
      if (u < 0) continue;
      if (u < 1) {
        const x0 = FXC + (R(i) - 0.5) * 420, y0 = GY - 900;
        const e = easeInCubic(u), px = lerp(x0, x, easeOutCubic(u)), py = lerp(y0, GY - 90, e) - Math.sin(u * Math.PI) * 500;
        ctx.save(); ctx.translate(px, py); ctx.rotate(u * 5 * (R(i) > 0.5 ? 1 : -1)); I.bookmark(0, 0, 0.95, ORANGE); ctx.restore();
      } else {
        const w = easeOutCubic(prog(u, 1, 1.25));
        I.stone(x, GY - 90 * 1.05, 1.05, DIM, 0.5 + 0.5 * w);
        L.ring(x, GY - 30, prog(u, 1, 1.35), 90, ORANGE, 6);
      }
    }
    I.folder(fx, GY - 90 * fs, fs, CREAM, open);
    L.glowSpot(fx, GY - 300, 1200, 'rgba(255,106,26,A)', 0.14 * open);
    const J = mix(P.STAND, P.SLUMP, easeInOut(prog(t, 0.3, 1.6)));
    J.head[1] += Math.sin(t * 1.6) * 3;
    figure(J, { phone: { ang: 0.1, tint: 1 } });
  });
};
