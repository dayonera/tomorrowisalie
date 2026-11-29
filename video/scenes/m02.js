// M2 (4-9.5s): lying in bed on the phone, clock spinning. "YOU'RE NOT LAZY. YOU'RE ADDICTED TO TOMORROW."
const { GY, clamp, lerp, prog, eOut, eInOut, stage, fadeIO, ground, person, pill, pop, bigT, P, glow, fillp, rr } = M;
window.DUR = 5.5;
window.render = function (t) {
  const z = 1.0 + 0.1 * eInOut(t / 5.5);
  stage(t, { x: 900, y: 560, z }, () => {
    ground(300, 1700);
    const top = P.bed(860, GY, 1.15);
    person(870, top - 31, { pose: 'lie', s: 0.95 });
    // phone above the face + its light
    const fx = 870 - 112, fy = top - 31;
    glow(fx + 10, fy - 30, 160, 0.22 + 0.05 * Math.sin(t * 7));
    fillp(() => rr(fx - 6, fy - 88, 24, 40, 5), '#FFFFFF', 1, 24);
    P.clock(1290, 520, 48, t, 1.6, prog(t, 0.2, 0.6));
    const p = pop(t, 1.9); pill("I'LL START TOMORROW", 860, GY - 250, { a: p.a, sc: p.sc });
  }, () => {
    bigT(t, 0.25, 2.55, "YOU'RE NOT LAZY.", 960, 210, { size: 92 });
    bigT(t, 2.65, 5.5, "YOU'RE ADDICTED", 960, 180, { size: 88 });
    bigT(t, 2.95, 5.5, 'TO TOMORROW.', 960, 285, { size: 88 });
  }, fadeIO(t, 5.5));
};
