(() => {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const TWO_PI = Math.PI * 2;
  const RAD = Math.PI / 180;
  const AMBIENT_SPEED = 0.055;
  const FOCUS_MS = 5200;
  const RETURN_MS = 1600;
  const BASE_GLOW = 0.55;
  const ZOOM_MAX = 1.1;
  const SIN_DOB = Math.sin(41.9 * (Math.PI / 180));
  const STAR_LINK = 120;
  const MOUSE_RADIUS = 150;
  const LAND_FILL = 'rgb(52, 132, 112)';
  const LAND_EDGE = 'rgb(160, 245, 215)';
  const CURSOR_COLORS = ['rgba(120,190,255,0.05)', 'rgba(120,190,255,0.11)', 'rgba(120,190,255,0.18)', 'rgba(120,190,255,0.25)'];
  const LINK_COLORS = ['rgba(94,152,232,0.045)', 'rgba(94,152,232,0.095)', 'rgba(94,152,232,0.15)', 'rgba(94,152,232,0.21)'];
  const STAR_COLORS = ['rgba(176,205,255,0.1)', 'rgba(176,205,255,0.25)', 'rgba(176,205,255,0.42)', 'rgba(176,205,255,0.58)', 'rgba(176,205,255,0.75)', 'rgba(176,205,255,0.92)'];
  const ARC_COLORS = ['rgba(90,220,235,0.12)', 'rgba(90,220,235,0.26)', 'rgba(90,220,235,0.4)', 'rgba(90,220,235,0.55)'];
  const ARC_HEAD = 'rgb(120,235,245)';
  const GRID_COLOR = 'rgb(0,140,235)';
  const GRID_LATS = [-60, -30, 30, 60];
  let scratchX = new Float64Array(512);
  let scratchY = new Float64Array(512);
  let scratchZ = new Float64Array(512);

  const PLACES = {
    dobridol: { lat: 41.9, lon: 20.9, key: 'dobridol', sub: '41.9° N · 20.9° E' },
    swiss: { lat: 46.95, lon: 7.45, key: 'swiss', sub: '46.9° N · 7.4° E' }
  };

  const LABELS = {
    en: { dobridol: 'Dobridol', swiss: 'Switzerland' },
    de: { dobridol: 'Dobridol', swiss: 'Schweiz' },
    al: { dobridol: 'Dobridol', swiss: 'Zvicër' }
  };
  let lang = 'en';

  let w = 0;
  let h = 0;
  let dpr = 1;
  let stars = [];
  let arcs = [];
  let land = [];
  let mode = 'ambient';
  let phaseStart = 0;
  let rot = -0.4;
  let rotStart = 0;
  let rotDelta = 0;
  let lastNow = 0;
  let ox = 0;
  let oy = 0;
  let mx = 0;
  let my = 0;
  let globeAlpha = 1;
  let scrollY = 0;
  let noteShown = false;
  let dobridolHit = null;
  let starsFollow = false;
  let panY = 0;
  const pointer = { x: null, y: null };

  let spinVel = AMBIENT_SPEED;
  let userSpin = false;
  let dragMoved = false;
  let dragLastX = 0;
  let dragLastT = 0;
  let touchDragCandidate = false;
  let touchStartX = 0;
  let touchStartY = 0;
  const SPIN_SETTLE = 2.2;

  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clamp01 = (v) => Math.min(1, Math.max(0, v));

  function geom() {
    return {
      cx: w / 2 + ox,
      cy: h * 0.5 + oy + panY,
      R: Math.min(w, h) * 0.4
    };
  }

  function vec(latDeg, lonDeg) {
    const la = latDeg * RAD;
    const lo = lonDeg * RAD;
    const cl = Math.cos(la);
    return { x: cl * Math.sin(lo), y: Math.sin(la), z: cl * Math.cos(lo) };
  }

  function rotY(v, a) {
    const s = Math.sin(a);
    const c = Math.cos(a);
    return { x: v.x * c + v.z * s, y: v.y, z: -v.x * s + v.z * c };
  }

  function slerp(a, b, t) {
    let dot = a.x * b.x + a.y * b.y + a.z * b.z;
    dot = Math.min(1, Math.max(-1, dot));
    const om = Math.acos(dot);
    if (om < 1e-4) return a;
    const so = Math.sin(om);
    const f1 = Math.sin((1 - t) * om) / so;
    const f2 = Math.sin(t * om) / so;
    return { x: a.x * f1 + b.x * f2, y: a.y * f1 + b.y * f2, z: a.z * f1 + b.z * f2 };
  }

  function buildLand() {
    land = [];
    const raw = window.WORLD_TILES;
    if (!Array.isArray(raw)) return;
    const T = window.WORLD_TILE_SIZE || 15;
    for (let i = 0; i < raw.length; i++) {
      const t = raw[i];
      const polys = [];
      for (let a = 0; a < t[2].length; a++) {
        const rings = [];
        for (let b = 0; b < t[2][a].length; b++) {
          const ring = t[2][a][b];
          const n = ring.length;
          const xs = new Float64Array(n);
          const ys = new Float64Array(n);
          const zs = new Float64Array(n);
          const skip = new Uint8Array(n);
          for (let j = 0; j < n; j++) {
            const v = vec(ring[j][1], ring[j][0]);
            xs[j] = v.x;
            ys[j] = v.y;
            zs[j] = v.z;
          }
          for (let j = 0; j < n; j++) {
            const c = ring[j];
            const d = ring[(j + 1) % n];
            const onBorderC = Math.abs(c[0] % T) < 1e-6;
            const onBorderD = Math.abs(d[0] % T) < 1e-6;
            const sameLon = c[0] === d[0] && onBorderC;
            const sameLat = c[1] === d[1] && Math.abs(c[1] % T) < 1e-6;
            const wrapEdge =
              onBorderC &&
              onBorderD &&
              Math.abs(Math.abs(c[0] - d[0]) - T) < 1e-6 &&
              Math.abs(c[1] - d[1]) < 0.3;
            skip[j] = sameLon || sameLat || wrapEdge ? 1 : 0;
          }
          rings.push({ xs, ys, zs, skip, n });
        }
        if (rings.length) polys.push(rings);
      }
      if (polys.length) land.push({ c: vec(t[1], t[0]), polys });
    }
  }

  function drawLand(alpha, cx, cy, R, rotation) {
    const sinR = Math.sin(rotation);
    const cosR = Math.cos(rotation);
    const fillPath = new Path2D();
    const edgePath = new Path2D();

    for (let i = 0; i < land.length; i++) {
      const tile = land[i];
      const cz = -tile.c.x * sinR + tile.c.z * cosR;
      if (cz < -0.2) continue;
      const wantEdge = cz > -0.05;

      for (let a = 0; a < tile.polys.length; a++) {
        const rings = tile.polys[a];
        for (let b = 0; b < rings.length; b++) {
          const r = rings[b];
          const n = r.n;
          const sxArr = scratchX.length >= n ? scratchX : (scratchX = new Float64Array(n * 2));
          const syArr = scratchY.length >= n ? scratchY : (scratchY = new Float64Array(n * 2));
          const szArr = scratchZ.length >= n ? scratchZ : (scratchZ = new Float64Array(n * 2));

          for (let j = 0; j < n; j++) {
            const vx = r.xs[j];
            const vy = r.ys[j];
            const vz = r.zs[j];
            const pz = -vx * sinR + vz * cosR;
            const px = vx * cosR + vz * sinR;
            szArr[j] = pz;
            if (pz > 0) {
              sxArr[j] = cx + R * px;
              syArr[j] = cy - R * vy;
            } else {
              const m = Math.sqrt(px * px + vy * vy) || 1;
              sxArr[j] = cx + R * (px / m);
              syArr[j] = cy - R * (vy / m);
            }
            if (j === 0) fillPath.moveTo(sxArr[0], syArr[0]);
            else fillPath.lineTo(sxArr[j], syArr[j]);
          }
          fillPath.closePath();

          if (!wantEdge) continue;
          let open = false;
          for (let j = 0; j < n; j++) {
            const k = j + 1 === n ? 0 : j + 1;
            if (r.skip[j] || szArr[j] <= 0.01 || szArr[k] <= 0.01) {
              open = false;
              continue;
            }
            if (!open) {
              edgePath.moveTo(sxArr[j], syArr[j]);
              open = true;
            }
            edgePath.lineTo(sxArr[k], syArr[k]);
          }
        }
      }
    }

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TWO_PI);
    ctx.clip();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = LAND_FILL;
    ctx.fill(fillPath, 'evenodd');
    ctx.lineWidth = Math.max(0.6, R * 0.0028);
    ctx.strokeStyle = LAND_EDGE;
    ctx.stroke(edgePath);
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  function newArc(progress) {
    const a = vec(Math.random() * 140 - 70, Math.random() * 360 - 180);
    const b = vec(Math.random() * 140 - 70, Math.random() * 360 - 180);
    return { a, b, t: progress || 0, speed: 0.16 + Math.random() * 0.2 };
  }

  function spawnArcs() {
    arcs = [];
    for (let i = 0; i < 4; i++) arcs.push(newArc(Math.random()));
  }

  function spawnStars() {
    const count = Math.max(120, Math.min(240, Math.floor((w * h) / 6500)));
    stars = [];
    for (let i = 0; i < count; i++) {
      const layer = Math.random();
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        sx: 0,
        sy: 0,
        vx: (Math.random() - 0.5) * (6 + layer * 14),
        vy: (Math.random() - 0.5) * (6 + layer * 14),
        r: 0.5 + layer * 1.6,
        depth: 0.35 + layer * 0.65,
        ox: 0,
        oy: 0,
        near: 0,
        tw: Math.random() * TWO_PI,
        twSpeed: 0.6 + Math.random() * 1.6
      });
    }
  }

  function drawStars(dt) {
    const par = (scrollY % (h * 2)) * 0.02;
    const hasPointer = pointer.x !== null && starsFollow;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.x < -20) s.x = w + 20;
      else if (s.x > w + 20) s.x = -20;
      if (s.y < -20) s.y = h + 20;
      else if (s.y > h + 20) s.y = -20;
      s.sx = s.x - mx * 16 * s.depth;
      s.sy = s.y - my * 11 * s.depth - par * s.depth;
      if (s.sy < -25) s.sy += h + 50;
      else if (s.sy > h + 25) s.sy -= h + 50;

      let px = 0;
      let py = 0;
      s.near = 0;
      if (hasPointer) {
        const dx = s.sx - pointer.x;
        const dy = s.sy - pointer.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < MOUSE_RADIUS && d > 0.001) {
          const f = 1 - d / MOUSE_RADIUS;
          s.near = f;
          const push = f * f * 13;
          px = (dx / d) * push;
          py = (dy / d) * push;
        }
      }
      s.ox += (px - s.ox) * 0.045;
      s.oy += (py - s.oy) * 0.045;
      s.sx += s.ox;
      s.sy += s.oy;
    }

    ctx.lineWidth = 1;

    if (hasPointer) {
      for (let b = 0; b < CURSOR_COLORS.length; b++) {
        let any = false;
        ctx.beginPath();
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          if (s.near <= 0.02) continue;
          if (Math.min(CURSOR_COLORS.length - 1, (s.near * CURSOR_COLORS.length) | 0) !== b) continue;
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(s.sx, s.sy);
          any = true;
        }
        if (any) {
          ctx.strokeStyle = CURSOR_COLORS[b];
          ctx.stroke();
        }
      }
    }

    const nb = LINK_COLORS.length;
    for (let b = 0; b < nb; b++) {
      let any = false;
      ctx.beginPath();
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        if (a.depth < 0.7) continue;
        for (let j = i + 1; j < stars.length; j++) {
          const c = stars[j];
          if (c.depth < 0.7) continue;
          const dx = a.sx - c.sx;
          const dy = a.sy - c.sy;
          const d2 = dx * dx + dy * dy;
          if (d2 > STAR_LINK * STAR_LINK) continue;
          const f = 1 - Math.sqrt(d2) / STAR_LINK;
          if (Math.min(nb - 1, (f * nb) | 0) !== b) continue;
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(c.sx, c.sy);
          any = true;
        }
      }
      if (any) {
        ctx.strokeStyle = LINK_COLORS[b];
        ctx.stroke();
      }
    }

    const sb = STAR_COLORS.length;
    for (let b = 0; b < sb; b++) {
      let any = false;
      ctx.beginPath();
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (b === 0) s.tw += s.twSpeed * dt;
        const flicker = 0.72 + Math.sin(s.tw) * 0.28;
        const o = Math.min(0.999, 0.2 + s.depth * 0.58 * flicker + s.near * 0.18);
        if (((o * sb) | 0) !== b) continue;
        const r = s.r * (1 + s.near * 0.25);
        ctx.moveTo(s.sx + r, s.sy);
        ctx.arc(s.sx, s.sy, r, 0, TWO_PI);
        any = true;
      }
      if (any) {
        ctx.fillStyle = STAR_COLORS[b];
        ctx.fill();
      }
    }
  }
  function drawOcean(cx, cy, R, alpha) {
    const halo = ctx.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.3);
    halo.addColorStop(0, `rgba(60, 175, 255, ${(0.42 * alpha).toFixed(3)})`);
    halo.addColorStop(0.35, `rgba(0, 130, 230, ${(0.15 * alpha).toFixed(3)})`);
    halo.addColorStop(1, 'rgba(0, 110, 200, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.3, 0, TWO_PI);
    ctx.fill();

    const sea = ctx.createRadialGradient(cx - R * 0.34, cy - R * 0.38, R * 0.05, cx, cy, R);
    sea.addColorStop(0, `rgba(28, 86, 158, ${(0.95 * alpha).toFixed(3)})`);
    sea.addColorStop(0.55, `rgba(12, 44, 98, ${(0.95 * alpha).toFixed(3)})`);
    sea.addColorStop(1, `rgba(4, 14, 38, ${(0.98 * alpha).toFixed(3)})`);
    ctx.fillStyle = sea;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TWO_PI);
    ctx.fill();
  }

  function drawGraticule(alpha, cx, cy, R, rotation) {
    const sinR = Math.sin(rotation);
    const cosR = Math.cos(rotation);
    const seg = 72;
    ctx.lineWidth = 0.7;

    ctx.beginPath();
    for (let li = 0, latDeg = GRID_LATS[0]; li < GRID_LATS.length; latDeg = GRID_LATS[++li]) {
      let open = false;
      for (let k = 0; k <= seg; k++) {
        const v = vec(latDeg, (k / seg) * 360 - 180);
        const z = -v.x * sinR + v.z * cosR;
        if (z <= 0) {
          open = false;
          continue;
        }
        const sx = cx + R * (v.x * cosR + v.z * sinR);
        const sy = cy - R * v.y;
        if (!open) {
          ctx.moveTo(sx, sy);
          open = true;
        } else {
          ctx.lineTo(sx, sy);
        }
      }
    }
    for (let lonDeg = 0; lonDeg < 180; lonDeg += 30) {
      let open = false;
      for (let k = 0; k <= seg; k++) {
        const v = vec((k / seg) * 360 - 180, lonDeg);
        const z = -v.x * sinR + v.z * cosR;
        if (z <= 0) {
          open = false;
          continue;
        }
        const sx = cx + R * (v.x * cosR + v.z * sinR);
        const sy = cy - R * v.y;
        if (!open) {
          ctx.moveTo(sx, sy);
          open = true;
        } else {
          ctx.lineTo(sx, sy);
        }
      }
    }
    ctx.globalAlpha = alpha * 0.09;
    ctx.strokeStyle = GRID_COLOR;
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.strokeStyle = `rgba(130, 205, 255, ${(0.28 * alpha).toFixed(3)})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TWO_PI);
    ctx.stroke();
  }
  function drawTerminator(cx, cy, R, alpha) {
    const sh = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.15, cx, cy, R * 1.02);
    sh.addColorStop(0, 'rgba(255, 255, 255, 0)');
    sh.addColorStop(0.62, 'rgba(0, 0, 0, 0)');
    sh.addColorStop(1, `rgba(0, 0, 0, ${(0.55 * alpha).toFixed(3)})`);
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TWO_PI);
    ctx.fill();
  }

  function drawArcs(alpha, cx, cy, R, rotation, dt) {
    const seg = 30;
    const nb = ARC_COLORS.length;
    const buckets = [];
    for (let b = 0; b < nb; b++) buckets.push([]);

    for (let i = 0; i < arcs.length; i++) {
      const arc = arcs[i];
      arc.t += arc.speed * dt;
      if (arc.t >= 1.7) {
        arcs[i] = newArc(0);
        continue;
      }
      const head = Math.min(1, arc.t);
      const tail = Math.max(0, arc.t - 0.4);
      const fade = arc.t > 1 ? clamp01(1 - (arc.t - 1) / 0.7) : 1;
      let prev = null;
      for (let k = 0; k <= seg; k++) {
        const tt = tail + (head - tail) * (k / seg);
        const p = rotY(slerp(arc.a, arc.b, tt), rotation);
        if (p.z <= 0) {
          prev = null;
          continue;
        }
        const sx = cx + R * 1.04 * p.x;
        const sy = cy - R * 1.04 * p.y;
        if (prev) {
          const o = (k / seg) * p.z * fade;
          const b = Math.min(nb - 1, (o * nb) | 0);
          buckets[b].push(prev[0], prev[1], sx, sy);
        }
        prev = [sx, sy];
      }
      if (head < 1) {
        const hp = rotY(slerp(arc.a, arc.b, head), rotation);
        if (hp.z > 0) {
          ctx.globalAlpha = alpha * 0.9 * hp.z;
          ctx.fillStyle = ARC_HEAD;
          ctx.beginPath();
          ctx.arc(cx + R * 1.04 * hp.x, cy - R * 1.04 * hp.y, 2.2, 0, TWO_PI);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }

    ctx.lineWidth = 1.3;
    for (let b = 0; b < nb; b++) {
      const seq = buckets[b];
      if (!seq.length) continue;
      ctx.beginPath();
      for (let i = 0; i < seq.length; i += 4) {
        ctx.moveTo(seq[i], seq[i + 1]);
        ctx.lineTo(seq[i + 2], seq[i + 3]);
      }
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = ARC_COLORS[b];
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
  function drawPlace(place, alpha, cx, cy, R, rotation, opts) {
    const p = rotY(vec(place.lat, place.lon), rotation);
    if (opts.track) {
      dobridolHit = p.z > 0.06 ? { x: cx + R * p.x, y: cy - R * p.y } : null;
    }
    if (p.z <= 0.06) return;
    const edge = clamp01((p.z - 0.06) / 0.25);
    const a = alpha * edge;
    if (a <= 0.02) return;
    const px = cx + R * p.x;
    const py = cy - R * p.y;
    const accent = opts.accent;
    const dot = opts.big ? 4.5 : 3;

    if (opts.ring !== undefined) {
      const rt = (opts.ring % 1500) / 1500;
      ctx.strokeStyle = `rgba(0, 170, 255, ${((1 - rt) * 0.65 * a).toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, py, 6 + rt * 32, 0, TWO_PI);
      ctx.stroke();
    }

    ctx.fillStyle = `rgba(255, 255, 255, ${(a * 0.9).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, dot + 1.6, 0, TWO_PI);
    ctx.fill();
    ctx.fillStyle = accent.replace('ALPHA', a.toFixed(3));
    ctx.beginPath();
    ctx.arc(px, py, dot, 0, TWO_PI);
    ctx.fill();

    const side = opts.side || 1;
    const lead = (opts.big ? 26 : 18) * side;
    ctx.strokeStyle = `rgba(190, 220, 255, ${(a * 0.5).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px + (dot + 2) * side, py - 2);
    ctx.lineTo(px + lead, py - Math.abs(lead) * 0.55);
    ctx.stroke();

    const dict = LABELS[lang] || LABELS.en;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.shadowColor = 'rgba(4, 12, 32, 0.9)';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#eaf2ff';
    ctx.font = `600 ${opts.big ? 19 : 14}px -apple-system, "Segoe UI", Roboto, sans-serif`;
    ctx.textAlign = side > 0 ? 'left' : 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText(dict[place.key], px + lead + 4 * side, py - Math.abs(lead) * 0.55);
    if (opts.big) {
      ctx.shadowBlur = 4;
      ctx.fillStyle = 'rgba(160, 178, 210, 0.95)';
      ctx.font = '12px ui-monospace, Consolas, monospace';
      ctx.textBaseline = 'top';
      ctx.fillText(place.sub, px + lead + 4 * side, py - Math.abs(lead) * 0.55 + 3);
    }
    ctx.restore();
  }

  function drawGlobe(glow, zoom, markerBoost, ringTime, dt) {
    const g = geom();
    const R = g.R * zoom;
    drawOcean(g.cx, g.cy, R, glow);
    drawLand(glow, g.cx, g.cy, R, rot);
    drawGraticule(glow, g.cx, g.cy, R, rot);
    drawTerminator(g.cx, g.cy, R, glow);
    drawArcs(glow, g.cx, g.cy, R, rot, dt);
    drawPlace(PLACES.swiss, glow, g.cx, g.cy, R, rot, {
      accent: 'rgba(255, 110, 125, ALPHA)',
      side: -1
    });
    drawPlace(PLACES.dobridol, Math.min(1, glow + markerBoost * 0.45), g.cx, g.cy, R, rot, {
      accent: 'rgba(41, 211, 224, ALPHA)',
      big: markerBoost > 0.2,
      ring: ringTime,
      track: true
    });
  }

  function frame(now) {
    if (!lastNow) lastNow = now;
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;

    if (pointer.x !== null) {
      const tx = (pointer.x - w / 2) / w;
      const ty = (pointer.y - h / 2) / h;
      const sx = starsFollow ? tx : 0;
      const sy = starsFollow ? ty : 0;
      mx += (sx - mx) * 0.022;
      my += (sy - my) * 0.022;
      ox += (tx * 22 - ox) * 0.03;
      oy += (ty * 14 - oy) * 0.03;
    } else {
      mx += (0 - mx) * 0.022;
      my += (0 - my) * 0.022;
    }

    ctx.clearRect(0, 0, w, h);
    drawStars(dt);

    const forced = mode !== 'ambient';
    const target = forced ? 1 : globeAlpha;
    if (target <= 0.01) return;

    if (mode === 'ambient') {
      panY = 0;
      if (!userSpin) {
        rot += spinVel * dt;
        spinVel += (AMBIENT_SPEED - spinVel) * Math.min(1, dt * SPIN_SETTLE);
      }
      rot = ((rot % TWO_PI) + TWO_PI) % TWO_PI;
      drawGlobe(BASE_GLOW * target, 1, 0, undefined, dt);
      return;
    }

    const elapsed = now - phaseStart;

    if (mode === 'focus') {
      const spinT = clamp01(elapsed / 2400);
      rot = rotStart + rotDelta * easeInOut(spinT);
      const zoomT = clamp01((elapsed - 1300) / 1700);
      const zoomE = easeInOut(zoomT);
      const zoom = 1 + ZOOM_MAX * zoomE;
      panY = zoomE * Math.min(w, h) * 0.4 * zoom * SIN_DOB;
      const boost = clamp01((elapsed - 2500) / 700);
      if (!noteShown && elapsed >= 2500) {
        noteShown = true;
        window.dispatchEvent(new CustomEvent('dobridol:start'));
      }
      drawGlobe(BASE_GLOW, zoom, boost, elapsed, dt);
      if (elapsed >= FOCUS_MS) {
        mode = 'return';
        phaseStart = now;
        noteShown = false;
        window.dispatchEvent(new CustomEvent('dobridol:end'));
      }
      return;
    }

    if (mode === 'return') {
      const t = clamp01(elapsed / RETURN_MS);
      const e = easeInOut(t);
      rot += AMBIENT_SPEED * dt;
      const zoom = 1 + ZOOM_MAX * (1 - e);
      panY = (1 - e) * Math.min(w, h) * 0.4 * zoom * SIN_DOB;
      drawGlobe(BASE_GLOW, zoom, 1 - e, elapsed + FOCUS_MS, dt);
      if (t >= 1) {
        mode = 'ambient';
        rot %= TWO_PI;
      }
    }
  }

  function loop(now) {
    frame(now);
    requestAnimationFrame(loop);
  }

  function updateScroll() {
    scrollY = window.scrollY || 0;
    globeAlpha = clamp01(1 - scrollY / (h * 0.7));
  }

  window.setGlobeLang = (code) => {
    if (LABELS[code]) lang = code;
  };

  window.playDobridol = () => {
    if (reduceMotion || mode !== 'ambient') return false;
    if (window.scrollY > 40) window.scrollTo({ top: 0, behavior: 'smooth' });
    rotStart = rot;
    const target = -PLACES.dobridol.lon * RAD;
    let delta = (((target - rot) % TWO_PI) + TWO_PI) % TWO_PI;
    if (delta < 0.9) delta += TWO_PI;
    rotDelta = delta;
    mode = 'focus';
    phaseStart = performance.now();
    return true;
  };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineJoin = 'round';
    mode = 'ambient';
    spawnStars();
    spawnArcs();
    updateScroll();
    if (reduceMotion) {
      ctx.clearRect(0, 0, w, h);
      drawStars(0);
      drawGlobe(BASE_GLOW, 1, 0, undefined, 0);
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('scroll', updateScroll, { passive: true });
  const OPEN_TAGS = { HTML: 1, BODY: 1, MAIN: 1, SECTION: 1, CANVAS: 1, FOOTER: 1 };
  const OPEN_CLASSES = ['section-inner', 'hero', 'hero-inner', 'hero-text', 'exp-projects', 'about-grid'];

  function overContent(el) {
    if (!el) return false;
    if (OPEN_TAGS[el.tagName]) return false;
    for (let i = 0; i < OPEN_CLASSES.length; i++) {
      if (el.classList.contains(OPEN_CLASSES[i])) return false;
    }
    return true;
  }

  function overGlobe(x, y) {
    if (globeAlpha <= 0.02 && mode === 'ambient') return false;
    const g = geom();
    return Math.hypot(x - g.cx, y - g.cy) < g.R * 1.12;
  }

  window.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    const openHere = !overContent(document.elementFromPoint(e.clientX, e.clientY));
    starsFollow = !overGlobe(e.clientX, e.clientY) && openHere;
    if (!userSpin) {
      document.body.classList.toggle('globe-hover', mode === 'ambient' && overGlobe(e.clientX, e.clientY) && openHere);
    }
  });
  window.addEventListener('mouseleave', () => {
    pointer.x = null;
    pointer.y = null;
    starsFollow = false;
    document.body.classList.remove('globe-hover');
  });

  window.addEventListener('click', (e) => {
    if (!dobridolHit || mode !== 'ambient') return;
    if (dragMoved) return;
    if (e.target.closest('a, button, select, input, textarea')) return;
    if (Math.hypot(e.clientX - dobridolHit.x, e.clientY - dobridolHit.y) > 46) return;
    window.playDobridol();
  });

  if (!reduceMotion) {
    function beginSpin(x, t) {
      userSpin = true;
      dragMoved = false;
      dragLastX = x;
      dragLastT = t;
      document.body.classList.add('globe-drag');
      const sel = window.getSelection && window.getSelection();
      if (sel) sel.removeAllRanges();
    }

    function updateSpin(x, t) {
      if (!userSpin) return;
      const g = geom();
      const dt = Math.max(0.001, (t - dragLastT) / 1000);
      const dx = x - dragLastX;
      if (Math.abs(dx) > 0.5) dragMoved = true;
      const deltaRad = dx / g.R;
      rot = ((rot + deltaRad) % TWO_PI + TWO_PI) % TWO_PI;
      const instVel = deltaRad / dt;
      spinVel = spinVel * 0.6 + instVel * 0.4;
      dragLastX = x;
      dragLastT = t;
    }

    function endSpin() {
      userSpin = false;
      document.body.classList.remove('globe-drag');
    }

    window.addEventListener('mousedown', (e) => {
      if (mode !== 'ambient') return;
      if (!overGlobe(e.clientX, e.clientY)) return;
      if (overContent(document.elementFromPoint(e.clientX, e.clientY))) return;
      e.preventDefault();
      beginSpin(e.clientX, performance.now());
    });
    window.addEventListener('mousemove', (e) => {
      if (userSpin) updateSpin(e.clientX, performance.now());
    });
    window.addEventListener('mouseup', () => {
      if (userSpin) endSpin();
    });

    window.addEventListener(
      'touchstart',
      (e) => {
        if (mode !== 'ambient' || e.touches.length !== 1) return;
        const t = e.touches[0];
        if (!overGlobe(t.clientX, t.clientY)) return;
        if (overContent(document.elementFromPoint(t.clientX, t.clientY))) return;
        touchDragCandidate = true;
        touchStartX = t.clientX;
        touchStartY = t.clientY;
      },
      { passive: true }
    );
    window.addEventListener(
      'touchmove',
      (e) => {
        if (!touchDragCandidate && !userSpin) return;
        const t = e.touches[0];
        if (!t) return;
        if (!userSpin) {
          const dx = t.clientX - touchStartX;
          const dy = t.clientY - touchStartY;
          if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
          if (Math.abs(dx) <= Math.abs(dy)) {
            touchDragCandidate = false;
            return;
          }
          beginSpin(touchStartX, performance.now());
        }
        e.preventDefault();
        updateSpin(t.clientX, performance.now());
      },
      { passive: false }
    );
    window.addEventListener('touchend', () => {
      touchDragCandidate = false;
      if (userSpin) endSpin();
    });
    window.addEventListener('touchcancel', () => {
      touchDragCandidate = false;
      if (userSpin) endSpin();
    });
  }

  buildLand();
  resize();
  if (!reduceMotion) requestAnimationFrame(loop);
})();
