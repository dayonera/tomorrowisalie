// V3 scene 5 (18-23s): "motivation is trash" (quote card shatters) -> fist up, stomp: discipline is a decision.
const { ctx, OX, GY, S, CREAM, ORANGE, GOLD, clamp, lerp, easeOutCubic, easeOutBack, easeInOut, prog, P, mix, copy, figure, stage, dots, ground, I, fw } = L;
window.DUR = 5.0;
const FIST = copy(P.STAND); FIST.eA = [56, -570]; FIST.hA = [46, -660];
window.render = function (t) {
  const z = 1.0 + 0.22 * easeInOut(prog(t, 0.4, 4.8));
  const stomp1 = 2.25, stomp2 = 3.6;
  const sh = (a) => { const d = 1 - prog(t, a, a + 0.4); return d > 0 ? d : 0; };
  const d1 = sh(1.5), d2 = Math.max(sh(stomp1), sh(stomp2));
  const cam = { x: OX + 120, y: GY - 1040 + 440 / z, z, sx: Math.sin(t * 150) * (26 * d1 + 22 * d2), sy: Math.cos(t * 170) * (18 * d1 + 18 * d2) };
  stage(cam, () => {
    dots(t * 40); ground(t * 60);
    const hot = prog(t, stomp1, stomp1 + 0.3);
    L.glowSpot(OX + 30, GY - 400, 1300, 'rgba(255,106,26,A)', 0.22 * hot);
    // quote card above the figure
    const cardY = GY - 640 + Math.sin(t * 3) * 14, cardX = OX + 520;
    if (t < 1.5) {
      const pop = easeOutBack(prog(t, 0.05, 0.4), 1.8); ctx.save(); ctx.translate(cardX, cardY); ctx.scale(pop, pop);
      L.fill('#0b0b0b', 0, () => ctx.roundRect(-190, -190, 380, 380, 50)); L.stroke(CREAM, 10, 40, () => ctx.roundRect(-190, -190, 380, 380, 50));
      I.sun(0, 0, 1.5, GOLD);
      if (t > 1.2) { L.stroke(ORANGE, 12, 20, () => { ctx.moveTo(-30, -190); ctx.lineTo(10, -70); ctx.lineTo(-24, 14); ctx.lineTo(30, 190); }, prog(t, 1.2, 1.4)); }
      ctx.restore();
    } else { const p = prog(t, 1.5, 2.4); L.shards(cardX, cardY, p, 80, { seed: 3, color: [CREAM, ORANGE, GOLD], speed: 1000, size: 44, grav: 1400 }); L.ring(cardX, cardY, prog(t, 1.5, 2.0), 700, ORANGE, 24); }
    const fu = easeOutBack(prog(t, 1.9, 2.2), 1.6);
    const J = mix(P.STAND, FIST, clamp(fu, 0, 1.1));
    const jump = t > 1.9 && t < stomp1 ? Math.sin(prog(t, 1.9, stomp1) * Math.PI) * 120 : 0;
    figure(J, { y: GY - jump, phone: null });
    const gl = L.clamp(prog(t, stomp1, stomp1 + 0.2)); // ground turns orange
    if (gl > 0) L.stroke(ORANGE, 12, 70, () => { ctx.moveTo(cam.x - 1500, GY); ctx.lineTo(cam.x + 1500, GY); }, gl);
    L.ring(OX + 30, GY, prog(t, stomp1, stomp1 + 0.7), 900, ORANGE, 30);
    L.ring(OX + 30, GY, prog(t, stomp2, stomp2 + 0.7), 1200, ORANGE, 34);
    L.shards(OX + 30, GY - 20, prog(t, stomp1, stomp1 + 0.7), 24, { seed: 11, color: [ORANGE, CREAM], speed: 700, size: 22, grav: 900 });
  }, () => { L.flash('#FF6A1A', 0.22 * (1 - prog(t, stomp2, stomp2 + 0.2)) * (t >= stomp2 ? 1 : 0)); });
};
