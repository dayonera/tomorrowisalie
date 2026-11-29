// Scene 11 (0:44-0:48): phone shrinks and vanishes with a pop; one step forward; a single orange spark ignites under the foot.
const { ctx, OX, GY, S, CREAM, ORANGE, clamp, lerp, easeOutCubic, easeInOut, easeInCubic, prog, P, mix, figure, stage, dots, ground, fw, R } = L;
window.DUR = 4;
window.render = function (t) {
  const stepU = easeInOut(prog(t, 2.0, 2.9));
  const J = mix(P.STAND, P.STRIDE, stepU);
  const foot = fw(P.STRIDE.fR);
  const zm = 1.1 + 0.5 * easeInOut(prog(t, 1.9, 4));
  const cam = { x: lerp(OX + 200, foot[0] - 120, easeInOut(prog(t, 1.9, 4))), y: lerp(GY - 520, GY - 450, easeInOut(prog(t, 1.9, 4))), z: zm };
  const phSc = t < 1.2 ? 1 : 1 - easeInCubic(prog(t, 1.2, 1.55));
  stage(cam, () => {
    dots(t * 40); ground(t * 60);
    figure(J, { phone: phSc > 0.01 ? { ang: 0.12, tint: 1, sc: phSc } : null });
    // pop where the phone was
    const hand = fw(P.STAND.hA);
    const pp = prog(t, 1.5, 2.0);
    L.ring(hand[0] + 10, hand[1], pp, 420, ORANGE, 22);
    L.shards(hand[0] + 10, hand[1], pp, 24, { seed: 5, color: [ORANGE, CREAM], speed: 520, size: 16, grav: 200 });
    // spark under the front foot
    const ft = fw(J.fR), su = prog(t, 2.75, 3.1);
    if (su > 0) {
      const sx = foot[0], sy = GY - 6, pulse = 1 + 0.12 * Math.sin(t * 14);
      L.glowSpot(sx, sy, 700 * su, 'rgba(255,106,26,A)', 0.5 * su);
      ctx.save(); ctx.translate(sx, sy); ctx.scale(easeOutCubic(su) * pulse, easeOutCubic(su) * pulse);
      L.fill(ORANGE, 60, () => { ctx.moveTo(0, -70); ctx.lineTo(18, -18); ctx.lineTo(70, 0); ctx.lineTo(18, 18); ctx.lineTo(0, 70); ctx.lineTo(-18, 18); ctx.lineTo(-70, 0); ctx.lineTo(-18, -18); ctx.closePath(); });
      L.fill('#FFE2C4', 20, () => ctx.arc(0, 0, 14, 0, 7));
      ctx.restore();
      L.ring(sx, sy, prog(t, 2.8, 3.4), 260, ORANGE, 10);
      for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.15 + 0.7 * R(i)), d = easeOutCubic(prog(t, 2.8, 3.6)) * (120 + 160 * R(i + 9)); ctx.save(); ctx.globalAlpha = 1 - prog(t, 2.8, 3.6); ctx.fillStyle = ORANGE; ctx.fillRect(sx + Math.cos(a) * d, sy + Math.sin(a) * d - 10, 7, 7); ctx.restore(); }
    }
  });
};
