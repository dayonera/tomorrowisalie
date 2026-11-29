// V3 scene 4 (13-18s): you sit still, better-off figures (gold) rush past faster each time.
const { ctx, OX, GY, S, CREAM, GOLD, clamp, lerp, easeInOut, prog, P, runPose, figure, stage, dots, ground } = L;
window.DUR = 5.0;
const runs = [[0.3, 1.2, 0.95], [1.65, 0.9, 1.0], [2.85, 0.65, 1.05]]; // [start, duration, scale]
window.render = function (t) {
  const z = 1.0 + 0.04 * (t / 5);
  const cam = { x: OX + 180, y: GY - 1040 + 440 / z, z };
  stage(cam, () => {
    dots(t * 25); ground(t * 40);
    figure(P.SIT, { x: OX - 220, y: GY, alpha: 0.85, phone: { ang: -0.2, scroll: t * 60, dim: 0.8 } });
    runs.forEach(([ts, dur, sc], k) => {
      const u = (t - ts) / dur; if (u < 0 || u > 1) return;
      const x = lerp(cam.x - 1300, cam.x + 1300, u);
      for (let i = 0; i < 4; i++) L.stroke(GOLD, 6, 14, () => { ctx.moveTo(x - 160 - i * 70, GY - 150 - i * 170); ctx.lineTo(x - 420 - i * 120, GY - 150 - i * 170); }, 0.5 - i * 0.1);
      figure(runPose(t * 15 + k), { x, y: GY, s: sc, color: GOLD });
    });
  });
};
