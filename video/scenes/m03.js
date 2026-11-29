// M3 (9.5-15.5s): couch + TV, endless scrolling, screen-time counter.
const { GY, clamp, lerp, prog, eOut, eInOut, stage, fadeIO, ground, person, pill, pop, bigT, big, small, P, glow } = M;
window.DUR = 6.0;
window.render = function (t) {
  stage(t, { x: lerp(900, 980, eInOut(t / 6)), y: 560, z: 1.04 }, () => {
    ground(250, 1750);
    P.tv(560, GY, 1.2, prog(t, 0.1, 0.5), 0.8 + 0.2 * Math.sin(t * 9));
    P.car(560, GY - 112, 0.33, prog(t, 0.6, 0.9));
    const p0 = pop(t, 1.0); pill("OTHER PEOPLE'S LIVES", 560, GY - 215, { a: p0.a, sc: p0.sc, dark: true });
    const seat = P.couch(950, GY, 1.2);
    person(950, seat + 6, { pose: 'sit', phone: true, halo: 0.7 });
    glow(980, seat - 70, 120, 0.12 + 0.04 * Math.sin(t * 8));
    const p1 = pop(t, 0.45); pill('ENDLESS SCROLLING', 950, GY - 255, { a: p1.a, sc: p1.sc });
    const mins = Math.round(eOut(prog(t, 0.6, 4.2)) * 407), a = prog(t, 0.5, 0.8);
    small('SCREEN TIME TODAY', 1380, 455, { a, size: 15 });
    big(`${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`, 1380, 510, { a, size: 58, glow: 16, ls: 0.03 });
  }, () => {
    bigT(t, 0.3, 3.05, '6 HOURS ON YOUR PHONE.', 960, 200, { size: 78 });
    bigT(t, 3.15, 6.0, '0 MINUTES ON YOUR DREAMS.', 960, 200, { size: 78 });
  }, fadeIO(t, 6.0));
};
