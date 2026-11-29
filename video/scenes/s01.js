// Scene 01 (0:00-0:02) hook: figure hunched on phone, STOP hand pulse, jolt upright, snap zoom.
const { ctx, OX, GY, S, CREAM, ORANGE, clamp, lerp, easeOutExpo, easeOutCubic, easeInOut, easeOutBack, P, mix, figure, stage, dots, ground } = L;
const DW = L.DW, DH = L.DH;
window.DUR = 2;
const T_STOP = 0.9;

function poseU(t) {
  if (t < T_STOP) return 0;
  if (t < 1.0) return lerp(0, -0.06, easeOutCubic((t - T_STOP) / 0.1));
  return lerp(-0.06, 1, easeOutBack(clamp((t - 1.0) / 0.42), 1.4));
}
function handPath() {
  const r = (x, y, w, h, rad) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, rad); ctx.fill(); };
  r(-130, -20, 260, 270, 58);
  const tops = [-180, -250, -235, -150];
  for (let i = 0; i < 4; i++) r(-125 + i * 64, tops[i], 56, 80 - tops[i], 28);
  ctx.save(); ctx.translate(-150, 70); ctx.rotate(-0.85); r(-28, -150, 56, 190, 28); ctx.restore();
}
function stopPulse(t) {
  const h = t - T_STOP; if (h < 0 || h > 0.7) return;
  const cx = DW / 2, cy = 1150;
  L.flash(ORANGE, 0.38 * (1 - clamp(h / 0.2)));
  for (let k = 0; k < 3; k++) L.ring(cx, cy, clamp((h - k * 0.08) / 0.55), 1300, ORANGE, 26);
  ctx.save(); ctx.strokeStyle = ORANGE; ctx.lineCap = 'round'; ctx.shadowColor = ORANGE; ctx.shadowBlur = 24 * L.K;
  const bp = clamp(h / 0.5);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2 + 0.1, r0 = 380 + easeOutCubic(bp) * (500 + (i % 3) * 120);
    ctx.globalAlpha = (1 - bp) * 0.9; ctx.lineWidth = 10 * (1 - bp) + 2;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * (r0 + 90 * (1 - bp) + 20), cy + Math.sin(a) * (r0 + 90 * (1 - bp) + 20)); ctx.stroke();
  }
  ctx.restore();
  let sc;
  if (h < 0.12) sc = lerp(0.15, 1.3, easeOutBack(h / 0.12, 1.2));
  else if (h < 0.3) sc = lerp(1.3, 1.0, easeOutCubic((h - 0.12) / 0.18));
  else sc = 1.0 + 0.45 * easeInOut(clamp((h - 0.3) / 0.3));
  if (h > 0.2 && h < 0.3) sc *= 1 + 0.035 * Math.sin((h - 0.2) * 34);
  const al = h < 0.3 ? 1 : 1 - clamp((h - 0.3) / 0.3);
  ctx.save(); ctx.translate(cx, cy); ctx.scale(sc * 1.6, sc * 1.6); ctx.globalAlpha = al;
  ctx.fillStyle = ORANGE; ctx.shadowColor = ORANGE; ctx.shadowBlur = 90 * L.K; handPath(); handPath(); ctx.restore();
}
window.render = function (t) {
  const u = poseU(t), uc = clamp(u, 0, 1);
  const J = mix(P.SIT, P.STAND, u);
  const bob = (1 - uc) * (t < T_STOP ? Math.sin(t * 9) * 5 : 0); J.head[1] += bob; J.neck[1] += bob * 0.5;
  let z;
  if (t < T_STOP) z = 1 + 0.04 * easeInOut(t / T_STOP);
  else if (t < 1.1) z = lerp(1.04, 1.32, easeOutExpo((t - T_STOP) / 0.2));
  else if (t < 1.6) z = lerp(1.32, 1.2, easeInOut((t - 1.1) / 0.5));
  else z = lerp(1.2, 1.24, easeInOut((t - 1.6) / 0.4));
  let sx = 0, sy = 0;
  if (t > T_STOP && t < 1.3) { const d = 1 - (t - T_STOP) / 0.4; if (d > 0) { sx = Math.sin(t * 140) * 16 * d; sy = Math.cos(t * 170) * 12 * d; } }
  const cam = { x: OX + S * lerp(110, 10, uc), y: GY - S * lerp(190, 300, uc), z, sx, sy };
  stage(cam, () => {
    dots(t * 45); ground(t * 90);
    const k = (1 - clamp((t - T_STOP) / 0.12)) * (1 - uc);
    if (k > 0) L.glowSpot(OX + 200 * S, GY - 270 * S, 560, 'rgba(246,241,235,A)', 0.28 * k * (0.85 + 0.15 * Math.sin(t * 6)));
    const flick = (t > T_STOP && t < 1.0) ? (Math.sin(t * 400) > 0 ? 1 : 0.55) : 1;
    figure(J, { phone: { ang: lerp(-0.2, 0.12, clamp(u, -0.1, 1.15)), scroll: Math.min(t, T_STOP) * 420, tint: clamp((t - T_STOP) / 0.1), flick } });
  }, () => stopPulse(t));
};
