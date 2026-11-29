// V3 scene 1 (0-3.2s) HOOK: figure hunched on phone -> phone smashes -> jolt up, snap zoom, shake.
const { ctx, OX, GY, S, ORANGE, CREAM, clamp, lerp, easeOutCubic, easeOutBack, easeInOut, easeOutExpo, prog, P, mix, figure, stage, dots, ground, fw } = L;
window.DUR = 3.2;
const HIT = 1.3;
window.render = function (t) {
  const u = t < HIT ? 0 : easeOutBack(clamp((t - HIT - 0.05) / 0.45), 1.5), uc = clamp(u, 0, 1);
  const J = mix(P.SIT, P.STAND, u); if (t < HIT) J.head[1] += Math.sin(t * 9) * 5;
  let z;
  if (t < HIT) z = 1.0 + 0.07 * easeInOut(t / HIT);
  else if (t < HIT + 0.2) z = lerp(1.07, 1.36, easeOutExpo((t - HIT) / 0.2));
  else z = lerp(1.36, 1.2, easeInOut(prog(t, HIT + 0.2, 2.4)));
  const hT = lerp(592, 1040, uc), d = 1 - prog(t, HIT, HIT + 0.55);
  const sx = t > HIT ? Math.sin(t * 150) * 30 * d : 0, sy = t > HIT ? Math.cos(t * 170) * 22 * d : 0;
  const cam = { x: OX + S * lerp(130, 10, uc), y: GY - hT + 440 / z, z, sx, sy };
  const ph = fw(P.SIT.hA);
  stage(cam, () => {
    dots(t * 45); ground(t * 90);
    if (t < HIT) L.glowSpot(ph[0], ph[1], 560, 'rgba(246,241,235,A)', 0.28 * (0.85 + 0.15 * Math.sin(t * 6)));
    figure(J, { phone: t < HIT ? { ang: -0.2, scroll: t * 420 } : null });
    if (t >= HIT) {
      const p = prog(t, HIT, HIT + 0.8);
      L.shards(ph[0], ph[1], p, 70, { seed: 7, color: [ORANGE, CREAM, ORANGE], speed: 1100, size: 38, grav: 700 });
      L.ring(ph[0], ph[1], prog(t, HIT, HIT + 0.55), 900, ORANGE, 34);
      L.ring(ph[0], ph[1], prog(t, HIT + 0.08, HIT + 0.65), 1200, ORANGE, 20);
    }
  }, () => L.flash('#FF6A1A', t >= HIT ? 0.5 * (1 - prog(t, HIT, HIT + 0.22)) : 0));
};
