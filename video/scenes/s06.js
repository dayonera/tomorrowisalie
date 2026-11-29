// Scene 06 (0:21-0:23): figure hides behind a giant Wi-Fi symbol like a shield, peeks out; bars blink.
const { ctx, OX, GY, S, CREAM, ORANGE, clamp, lerp, easeInOut, easeOutBack, prog, P, copy, figure, stage, dots, ground, I } = L;
window.DUR = 2;
window.render = function (t) {
  const cam = { x: OX + 260, y: GY - 560, z: 1.0 + 0.06 * (t / 2) };
  stage(cam, () => {
    dots(t * 40); ground(t * 80);
    const peekA = Math.max(0, Math.sin(clamp((t - 0.45) / 0.55, 0, 1) * Math.PI)), peekB = Math.max(0, Math.sin(clamp((t - 1.2) / 0.5, 0, 1) * Math.PI));
    const peek = Math.max(peekA, peekB);
    const J = copy(P.CROUCH); J.head[1] -= peek * 90; J.head[0] -= peek * 40;
    figure(J, { x: OX + 260 - peek * 520, y: GY, s: 1.05 });
    const pop = easeOutBack(prog(t, 0, 0.3), 1.8);
    const bars = [0, 1, 2].map(k => (((t * 4.2 - k * 0.9) % 3 + 3) % 3) < 1.4 ? 1 : 0.22);
    I.wifi(OX + 330, GY - 170, 4.1 * pop, ORANGE, bars);
  });
};
