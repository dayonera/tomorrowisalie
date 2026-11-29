// Scene 05 (0:15-0:21): split screen. Left: gold figures build a stall, throw a briefcase, coins spin up. Right: our figure watches, still.
const { ctx, OX, GY, S, CREAM, DIM, ORANGE, GOLD, clamp, lerp, easeOutCubic, easeOutBack, easeInOut, easeInCubic, prog, P, mix, copy, figure, stage, dots, ground, I, R } = L;
const DW = L.DW, DH = L.DH;
window.DUR = 6;
const G5 = 1750, BS = 150;
function pane(x0, x1, fn) { ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, DH); ctx.clip(); fn(); ctx.restore(); }
const blocks = [[0,0],[1,0],[2,0],[0,1],[0,2],[2,1],[2,2],[0,3],[1,3],[2,3]];
window.render = function (t) {
  stage({ x: DW / 2, y: DH / 2, z: 1 }, () => {
    const mid = DW / 2, sx = 900; // stall x origin
    // ---------- LEFT pane ----------
    pane(0, mid - 4, () => {
      dots(t * 30); ground(t * 60, G5, 0, mid);
      // gold figure A, builds
      const nBuilt = blocks.filter((b, i) => t > 0.5 + i * 0.26 + 0.35).length;
      const cyc = (t * 3.6) % 1;
      const JA = copy(P.BUILD); JA.hA[1] -= Math.sin(cyc * Math.PI) * 90; JA.eA[1] -= Math.sin(cyc * Math.PI) * 50;
      const doneA = t > 3.1;
      figure(doneA ? P.STAND : JA, { x: sx - 330, y: G5, s: 0.95, color: GOLD });
      blocks.forEach(([c, r], i) => {
        const ts = 0.5 + i * 0.26, u = (t - ts) / 0.35; if (u < 0) return;
        const x = sx + c * (BS + 8), yTop = G5 - (r + 1) * (BS + 6);
        const y = u < 1 ? lerp(yTop - 1100, yTop, easeInCubic(u)) : yTop - (u < 1.25 ? Math.sin((u - 1) * 12.5) * 10 : 0);
        ctx.save(); ctx.translate(x, y);
        L.fill('rgba(255,200,61,0.13)', 0, () => ctx.roundRect(0, 0, BS, BS, 14));
        L.stroke(GOLD, 9, 30, () => ctx.roundRect(0, 0, BS, BS, 14)); ctx.restore();
      });
      if (t > 3.0) L.glowSpot(sx + BS * 1.5, G5 - BS * 2, 800, 'rgba(255,200,61,A)', 0.18 * prog(t, 3.0, 3.6));
      // gold figure B throws a briefcase away
      const pop = easeOutBack(prog(t, 3.2, 3.6), 1.8);
      if (pop > 0) {
        const throwP = prog(t, 3.9, 4.3);
        const JB = mix(P.STAND, P.THROW, easeInOut(prog(t, 3.7, 3.95)) * (1 - 0.6 * throwP));
        figure(JB, { x: sx + 3 * (BS + 8) + 230, y: G5, s: 0.95 * pop, color: GOLD, flip: true });
        const bt = (t - 4.0) / 1.2;
        if (bt > 0 && bt < 1.2) { const bx = sx + 3 * (BS + 8) + 170 + bt * 1500, by = G5 - 640 - bt * 750 + bt * bt * 900; ctx.save(); ctx.translate(bx, by); ctx.rotate(bt * 9); I.briefcase(0, 0, 1.0, GOLD); ctx.restore(); }
        else if (bt <= 0) { I.briefcase(sx + 3 * (BS + 8) + 90, G5 - 640, 1.0, GOLD); }
      }
      // coin counter spins up
      const cu = prog(t, 4.5, 5.9);
      if (cu > 0) {
        const cx = sx + BS * 1.5 + 70, cy = G5 - 4 * (BS + 6) - 330;
        I.coin(cx, cy, 120, t * 14 * (0.3 + cu));
        for (let k = 0; k < 6; k++) { const u = ((t * 1.8 + k / 6) % 1); I.coin(cx + (R(k) - 0.5) * 520, cy + 40 + u * 360, 38 * (1 - u * 0.4), t * 18 + k); }
        const st = Math.floor(cu * 8);
        for (let k = 0; k < st; k++) I.coin(sx + 40 + k * 56, G5 - 34, 28, 0.2);
        L.ring(cx, cy, (t * 1.2) % 1, 360, GOLD, 8);
      }
    });
    // ---------- RIGHT pane ----------
    pane(mid + 4, DW, () => {
      dots(t * 30); ground(t * 60, G5, mid, DW);
      L.glowSpot(mid + 1000, G5 - 400, 700, 'rgba(246,241,235,A)', 0.10);
      figure(P.SIT, { x: mid + 1500, y: G5, s: 0.95, flip: true, phone: { ang: -0.2, scroll: 0, dim: 0.9 } });
    });
    // divider drops from the top
    const dp = easeOutCubic(prog(t, 0, 0.45));
    L.stroke(CREAM, 6, 26, () => { ctx.moveTo(mid, 0); ctx.lineTo(mid, DH * dp); });
  });
};
