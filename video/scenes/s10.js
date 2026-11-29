// Scene 10 (0:37-0:44): figure runs, camera tracks sideways; crowd of seated phone-addicts shrinks into the distance; gold price tag with draining hourglass swings past.
const { ctx, OX, GY, S, CREAM, GOLD, clamp, lerp, easeOutCubic, easeInOut, prog, P, runPose, figure, stage, dots, ground, I, R } = L;
window.DUR = 7;
window.render = function (t) {
  const cam = { x: OX + 480, y: GY - 600, z: 1.1 + 0.06 * easeInOut(t / 7), sy: Math.sin(t * 26) * 4 };
  const sc = t * 1500;
  stage(cam, () => {
    dots(sc * 0.5); ground(sc);
    // crowd converging to a vanishing point on the left
    const f = 1 + 0.5 * Math.pow(t, 1.25), xv = OX - 1300;
    for (let i = 9; i >= 0; i--) {
      const x0 = OX - 460 - i * 560, x = xv + (x0 - xv) / f, s = 0.8 / f;
      figure(P.SIT, { x, y: GY, s, flip: false, alpha: 0.35 + 0.35 / f, phone: { ang: -0.2, scroll: t * 200 + i * 40, dim: 0.9 } });
    }
    figure(runPose(t * 13), { x: OX + 500, y: GY, phone: null });
    // price tag swings past
    const tt = t - 3.1;
    if (tt > 0 && tt < 3.0) {
      const ax = cam.x + 2200 - easeInOut(tt / 3.0) * 4400, ay = GY - 1650, len = 760;
      const sw = 0.55 * Math.sin(tt * 5.5) * (1 - tt / 3.4);
      const tx = ax + Math.sin(sw) * len, ty = ay + Math.cos(sw) * len;
      L.stroke(GOLD, 6, 12, () => { ctx.moveTo(ax, ay); ctx.lineTo(tx, ty - 120 * 1.8 * 0.55); });
      ctx.save(); ctx.translate(tx, ty); ctx.rotate(sw); I.tag(0, 0, 1.8, GOLD, 1 - tt / 3.0); ctx.restore();
      L.glowSpot(tx, ty, 520, 'rgba(255,200,61,A)', 0.14);
    }
  });
};
