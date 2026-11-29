// V3 scene 2 (3.2-8s): alone, looks around, a faraway sun rises. Nobody is coming.
const { ctx, OX, GY, S, ORANGE, CREAM, clamp, lerp, easeOutCubic, easeInOut, prog, P, copy, figure, stage, dots, ground } = L;
window.DUR = 4.8;
window.render = function (t) {
  const z = 1.0 + 0.08 * easeInOut(t / 4.8);
  const cam = { x: OX + 120, y: GY - 1040 + 440 / z, z };
  stage(cam, () => {
    dots(t * 30); ground(t * 40);
    // far sun on the horizon (right)
    const sp = easeOutCubic(prog(t, 0.2, 4.6)), sx = OX + 560, sy = GY + 120 - sp * 190;
    L.glowSpot(sx, GY - 60, 700, 'rgba(255,106,26,A)', 0.30 * sp);
    ctx.save(); ctx.beginPath(); ctx.rect(sx - 400, GY - 600, 800, 600 - 4); ctx.clip();
    L.fill(ORANGE, 60, () => ctx.arc(sx, sy, 120, 0, 7));
    ctx.restore();
    // looks left, right, left...
    const look = Math.sin(t * 2.4 + 0.6);
    const J = copy(P.STAND); J.head[0] += look * 26; J.neck[0] += look * 7; J.hip[0] += look * 2;
    figure(J, { phone: null });
  });
};
