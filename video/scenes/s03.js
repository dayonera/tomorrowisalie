// Scene 03 (0:08-0:11): night, moon rises, figure bookmarks, lies down and sleeps. Camera pans right.
const { ctx, OX, GY, S, CREAM, ORANGE, clamp, lerp, easeOutCubic, easeOutBack, easeInOut, prog, P, mix, copy, figure, stage, dots, ground, I, fw } = L;
window.DUR = 3;
const FX = OX + 1150, FY = GY - 110;
window.render = function (t) {
  const cam = { x: OX + 780 + t * 60, y: GY - 650, z: 1.08 };
  stage(cam, () => {
    // stars
    ctx.save(); ctx.fillStyle = CREAM;
    for (let i = 0; i < 46; i++) { ctx.globalAlpha = (0.25 + 0.4 * Math.abs(Math.sin(t * 2 + i))) * prog(t, 0, 1.2); const x = cam.x - 2100 + L.R(i) * 4200, y = 150 + L.R(i + 50) * 1100; ctx.fillRect(x, y, 6, 6); }
    ctx.restore();
    const mt = easeOutCubic(prog(t, 0, 3));
    I.moon(OX + 1900 - t * 60, lerp(GY + 250, GY - 1250, mt), 190);
    dots(t * 30); ground(t * 60);
    const u = easeInOut(prog(t, 1.5, 2.4));
    const J = mix(P.SIT, P.LIE, u);
    if (u === 0) J.head[1] += Math.sin(t * 9) * 4;
    if (u === 1) { const br = Math.sin(t * 3) * 6; J.neck[1] += br * 0.4; J.eA[1] += br * 0.3; J.hA[1] += br * 0.3; }
    const ph = u < 0.5 ? { ang: -0.2, scroll: t * 300, tint: 0, dim: 1 } : null;
    figure(J, { phone: ph });
    // folder
    const pulse = 1 + 0.18 * Math.max(0, Math.sin(clamp((t - 1.3) / 0.35, 0, 1) * Math.PI));
    I.folder(FX, FY - 20, 1.15 * pulse, CREAM, 0);
    // bookmark appears on the phone, then flies into the folder
    const p0 = fw([242, -292]), tp = prog(t, 0.5, 1.3);
    if (t > 0.3 && t < 1.32) {
      const pop = easeOutBack(prog(t, 0.3, 0.55), 2);
      const x = lerp(p0[0], FX, easeInOut(tp)), y = lerp(p0[1], FY - 40, easeInOut(tp)) - Math.sin(tp * Math.PI) * 420;
      I.bookmark(x, y, (tp > 0 ? lerp(1.15, 0.7, tp) : 0.95 * pop), ORANGE);
    }
    L.ring(FX, FY - 20, prog(t, 1.3, 1.8), 280, ORANGE, 12);
  });
};
