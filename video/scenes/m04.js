// M4 (15.5-21.5s): "LET'S START" cards MONDAY / NEXT MONTH / NEW YEAR get crossed out -> "IT'S NEVER NOW."
const { GY, clamp, lerp, prog, eOut, eInOut, eBack, stage, fadeIO, pill, pop, bigT, small, P } = M;
window.DUR = 6.0;
const cards = [[620, 'MONDAY', 0.5], [960, 'NEXT MONTH', 1.25], [1300, 'NEW YEAR', 2.0]];
window.render = function (t) {
  const out = 1 - prog(t, 3.25, 3.6);
  stage(t, { x: 960, y: 540, z: 1.0 + 0.04 * (t / 6) }, () => {
    const p = pop(t, 0.2); pill("I'LL START...", 960, 335, { a: p.a * out, sc: p.sc });
    cards.forEach(([x, title, t0]) => {
      if (t < t0) return;
      const sc = eBack(prog(t, t0, t0 + 0.3), 1.8);
      P.card(x, 540, "LET'S START", title, prog(t, t0, t0 + 0.1) * out, sc, prog(t, t0 + 0.45, t0 + 0.85));
    });
  }, () => {
    bigT(t, 3.6, 6.0, "IT'S NEVER NOW.", 960, 520, { size: 120, glow: 40 });
    small('AND YOU KNOW IT.', 960, 620, { a: prog(t, 4.4, 4.8) * (1 - prog(t, 5.75, 6.0)), size: 18 });
  }, fadeIO(t, 6.0));
};
