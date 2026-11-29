// M5 (21.5-27.5s): you wait on the couch vs someone else working, progress chart rising.
const { GY, clamp, lerp, prog, eOut, eInOut, stage, fadeIO, ground, person, pill, pop, bigT, small, line, P } = M;
window.DUR = 6.0;
window.render = function (t) {
  stage(t, { x: lerp(820, 1100, eInOut(prog(t, 0.3, 5.5))), y: 560, z: 1.02 }, () => {
    ground(200, 1900);
    const seat = P.couch(560, GY, 1.1);
    person(560, seat + 6, { pose: 'sit', dim: true });
    const p0 = pop(t, 0.35); pill('WAITING FOR THE RIGHT MOMENT', 560, GY - 235, { a: p0.a, sc: p0.sc, dark: true });
    P.desk(1360, GY, 1.2);
    line(() => { ctx = M.ctx; ctx.moveTo(1230, GY - 52); ctx.lineTo(1290, GY - 52); ctx.moveTo(1240, GY - 52); ctx.lineTo(1240, GY); ctx.moveTo(1230, GY - 52); ctx.lineTo(1226, GY - 120); }, 3);
    person(1262, GY - 52, { pose: 'sit', halo: 0.9 });
    const cp = prog(t, 1.2, 5.6);
    small('THEIR PROGRESS', 1500, GY - 420, { a: prog(t, 1.0, 1.3), size: 13 });
    P.chart(1410, GY - 230, 220, 160, cp, prog(t, 1.0, 1.3));
    const p1 = pop(t, 0.9); pill('SOMEONE ELSE IS WORKING', 1300, GY - 320, { a: p1.a, sc: p1.sc });
  }, () => {
    bigT(t, 0.3, 2.65, 'WHILE YOU WAIT,', 960, 200, { size: 88 });
    bigT(t, 2.75, 6.0, 'SOMEONE ELSE IS BUILDING', 960, 170, { size: 76 });
    bigT(t, 3.05, 6.0, 'YOUR DREAM.', 960, 265, { size: 76 });
  }, fadeIO(t, 6.0));
};
