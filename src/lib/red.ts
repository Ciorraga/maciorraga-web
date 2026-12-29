// Dibuja la red de la portada en 3D: esferas, conexiones curvas con datos en marcha y una malla fina de fondo.
// Los nombres siguen siendo botones de la página; aquí solo se colocan sobre su esfera en cada imagen.
import { ALTO, ALTO_MOVIL, ANCHO, ANCHO_MOVIL, CENTRO, PISTAS, POSICIONES, POSICIONES_MOVIL } from '../data/placa';

type P3 = [number, number, number];
/** Cuánto sobresale el lienzo por cada lado de la placa. Igual que `inset` en su CSS. */
const MARGEN = 0.12;
const GIRO_RATON = 0.16, VAIVEN = 0.09, LEJOS = 1100;

let semilla = 11;
const azar = () => { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647; };

/** Una esfera iluminada desde arriba a la izquierda, dibujada una vez por color. */
function esfera(color: string) {
  const l = document.createElement('canvas'); l.width = l.height = 128;
  const c = l.getContext('2d')!;
  c.beginPath(); c.arc(64, 64, 62, 0, 7); c.clip();
  c.fillStyle = color; c.fillRect(0, 0, 128, 128);
  const sombra = c.createRadialGradient(46, 40, 8, 58, 56, 74);
  sombra.addColorStop(0, '#0a0d1f00'); sombra.addColorStop(0.45, '#0a0d1f40'); sombra.addColorStop(0.85, '#0a0d1fd9'); sombra.addColorStop(1, '#0a0d1f99');
  c.fillStyle = sombra; c.fillRect(0, 0, 128, 128);
  const brillo = c.createRadialGradient(42, 34, 0, 42, 34, 30);
  brillo.addColorStop(0, '#ffffffd9'); brillo.addColorStop(1, '#ffffff00');
  c.fillStyle = brillo; c.fillRect(0, 0, 128, 128);
  c.strokeStyle = color; c.lineWidth = 5; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.stroke();
  return l;
}
function halo(color: string) {
  const l = document.createElement('canvas'); l.width = l.height = 128;
  const c = l.getContext('2d')!, g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, `${color}b3`); g.addColorStop(0.35, `${color}55`); g.addColorStop(1, `${color}00`);
  c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  return l;
}

export function montarRed(placa: HTMLElement, botones: HTMLButtonElement[]) {
  const lienzo = placa.querySelector('canvas')!, ctx = lienzo.getContext('2d');
  if (!ctx) return { elegir: (_: string) => {} };
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'), movil = matchMedia('(max-width: 760px)');
  const colores = [...new Set(botones.map((b) => b.dataset.c!))];
  const esferas = new Map(colores.map((c) => [c, esfera(c)])), halos = new Map(colores.map((c) => [c, halo(c)]));

  const nodos = botones.map((b, i) => ({
    b, id: b.dataset.t!, c: b.dataset.c!, r: 10, encima: 0, luz: 0, meta: 0, base: [0, 0, 0] as P3,
    // El centro queda delante y el resto se reparte en profundidad, siempre igual.
    z: b.dataset.t === CENTRO ? 60 : [-150, 70, -60, 130, -110, 20][i % 6], x: 0, y: 0, s: 1,
  }));
  const por = new Map(nodos.map((n) => [n.id, n]));
  const enlaces = PISTAS.map(([a, b], i) => ({ a: por.get(a)!, b: por.get(b)!, comba: (i % 2 ? 1 : -1) * 0.1, fase: azar(), luz: 0 }));
  let motas: { base: P3; c: string; x: number; y: number; s: number; r: number }[] = [], hilos: [number, number][] = [];
  let elegido = por.get(CENTRO)!;
  const foco = { x: 0, y: 0, r: 30 };

  let u = 1, W = 0, H = 0, escala = 1;
  const medir = () => {
    const ancho = placa.clientWidth, alto = placa.clientHeight, m = movil.matches;
    const pos = m ? POSICIONES_MOVIL : POSICIONES, [aw, ah] = m ? [ANCHO_MOVIL, ALTO_MOVIL] : [ANCHO, ALTO];
    u = ancho / aw; escala = Math.min(devicePixelRatio || 1, movil.matches ? 2 : 1.25);
    W = ancho * (1 + 2 * MARGEN); H = alto * (1 + 2 * MARGEN);
    lienzo.width = W * escala; lienzo.height = H * escala;
    const fondo = m ? 0.3 : 1;
    for (const n of nodos) {
      n.base = [pos[n.id][0] - aw / 2, pos[n.id][1] - ah / 2, n.z * fondo];
      n.r = parseFloat(getComputedStyle(n.b, '::before').width) / 2;
    }
    // Malla de relleno: puntos sin nombre, cada uno unido a sus dos vecinos más cercanos.
    semilla = 11;
    motas = Array.from({ length: m ? 34 : 80 }, () => {
      const g = azar() * 6.283, d = Math.sqrt(azar()) * 0.56;
      const base: P3 = [Math.cos(g) * d * aw, Math.sin(g) * d * ah, (azar() - 0.5) * 460 * fondo];
      const cerca = nodos.reduce((p, n) => (Math.hypot(n.base[0] - base[0], n.base[1] - base[1]) < Math.hypot(p.base[0] - base[0], p.base[1] - base[1]) ? n : p));
      return { base, c: cerca.c, x: 0, y: 0, s: 1, r: 1 + azar() * 1.4 };
    });
    hilos = motas.flatMap((p, i) => motas.map((q, j) => [Math.hypot(...p.base.map((v, k) => v - q.base[k])), j]).filter(([, j]) => j !== i).sort((a, b) => a[0] - b[0]).slice(0, 2).map(([, j]) => [i, j] as [number, number]));
  };

  let mx = 0, my = 0, ox = 0, oy = 0, entrada = 0;
  let cy = 1, sy = 0, cx = 1, sx = 0;
  const proyectar = ([x, y, z]: P3, abierto: number) => {
    x *= abierto; y *= abierto; z *= abierto;
    const x1 = x * cy + z * sy, z1 = z * cy - x * sy, y1 = y * cx - z1 * sx, z2 = z1 * cx + y * sx;
    const s = LEJOS / (LEJOS - z2);
    return [W / 2 + x1 * s * u, H / 2 + y1 * s * u, s];
  };
  const curva = (e: (typeof enlaces)[number]) => {
    const { a, b, comba } = e;
    return [(a.x + b.x) / 2 - (b.y - a.y) * comba, (a.y + b.y) / 2 + (b.x - a.x) * comba];
  };

  const pintar = (t: number) => {
    const abierto = 1 - (1 - entrada) ** 3;
    const gy = quieto.matches ? 0 : mx * GIRO_RATON * 2 + Math.sin(t * 0.32) * VAIVEN, gx = quieto.matches ? 0 : -my * GIRO_RATON * 1.4 + Math.cos(t * 0.25) * VAIVEN * 0.6;
    cy = Math.cos(gy); sy = Math.sin(gy); cx = Math.cos(gx); sx = Math.sin(gx);
    for (const n of [...nodos, ...motas]) [n.x, n.y, n.s] = proyectar(n.base, abierto);

    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    ctx.lineWidth = 0.8; ctx.strokeStyle = '#7f8ce0';
    ctx.globalAlpha = 0.2 * abierto; ctx.beginPath();
    for (const [i, j] of hilos) { ctx.moveTo(motas[i].x, motas[i].y); ctx.lineTo(motas[j].x, motas[j].y); }
    ctx.stroke();
    for (const p of motas) {
      ctx.globalAlpha = Math.min(0.85, Math.max(0.15, (p.s - 0.8) * 1.7)) * abierto; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.s, 0, 7); ctx.fill();
    }

    for (const e of enlaces) {
      const { a, b } = e, [qx, qy] = curva(e);
      const trazo = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      trazo.addColorStop(0, a.c); trazo.addColorStop(1, b.c);
      ctx.strokeStyle = trazo;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(qx, qy, b.x, b.y);
      if (e.luz > 0.02) { ctx.globalAlpha = 0.16 * e.luz * abierto; ctx.lineWidth = 8; ctx.stroke(); }
      ctx.globalAlpha = (0.38 + 0.57 * e.luz) * abierto; ctx.lineWidth = 1.2 + e.luz * 0.9; ctx.stroke();
      if (quieto.matches) continue;
      // Datos en marcha: una chispa con estela, más viva en las conexiones del nodo elegido y siempre saliendo de él.
      const largo = Math.hypot(b.x - a.x, b.y - a.y) || 1, v = (t * (0.16 + 0.12 * e.luz) + e.fase) % 1;
      ctx.fillStyle = e.luz > 0.5 ? '#fff' : b.c;
      for (let k = 0; k < 9; k++) {
        const w = v - (k * 3.2) / largo;
        if (w < 0) break;
        const p = b === elegido ? 1 - w : w, i = 1 - p;
        ctx.globalAlpha = (0.45 + 0.5 * e.luz) * (1 - k / 9) * abierto;
        ctx.beginPath(); ctx.arc(i * i * a.x + 2 * i * p * qx + p * p * b.x, i * i * a.y + 2 * i * p * qy + p * p * b.y, (1.3 + e.luz) * (1 - k / 14), 0, 7); ctx.fill();
      }
    }

    // Órbitas del nodo elegido. Al cambiar de nodo viajan hasta él.
    const orbitas = (delante: boolean) => [[1.75, 0.34, -0.45], [2.25, 0.42, 0.6]].forEach(([k, chato, giro], i) => {
      const R = foco.r * k, g = giro + gy * 1.5, desde = delante ? 0 : Math.PI;
      ctx.strokeStyle = elegido.c; ctx.lineWidth = 1.4; ctx.globalAlpha = (delante ? 0.85 : 0.35) * abierto;
      ctx.beginPath(); ctx.ellipse(foco.x, foco.y, R, R * chato, g, desde, desde + Math.PI); ctx.stroke();
      const v = (t * (0.9 - i * 0.3) + i * 2) % 6.283;
      if (v < Math.PI !== delante) return;
      const ex = Math.cos(v) * R, ey = Math.sin(v) * R * chato;
      ctx.globalAlpha = abierto; ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(foco.x + ex * Math.cos(g) - ey * Math.sin(g), foco.y + ex * Math.sin(g) + ey * Math.cos(g), 2.6, 0, 7); ctx.fill();
    });
    for (const n of [...nodos].sort((a, b) => a.s - b.s)) {
      const r = n.r * n.s * (1 + n.encima * 0.18), h = r * (2.2 + n.luz * 1.3);
      if (n === elegido) orbitas(false);
      ctx.globalAlpha = (0.3 + 0.6 * n.luz + 0.2 * n.encima) * abierto; ctx.drawImage(halos.get(n.c)!, n.x - h, n.y - h, h * 2, h * 2);
      ctx.globalAlpha = 1; ctx.drawImage(esferas.get(n.c)!, n.x - r, n.y - r, r * 2, r * 2);
      if (n.luz > 0.02) { ctx.globalAlpha = n.luz * 0.45; ctx.fillStyle = n.c; ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 7); ctx.fill(); }
      if (n === elegido) orbitas(true);
      n.b.style.setProperty('--dx', `${(n.x - W * 0.5 - n.base[0] * u).toFixed(2)}px`);
      n.b.style.setProperty('--dy', `${(n.y - H * 0.5 - n.base[1] * u).toFixed(2)}px`);
    }
  };

  const avanzar = (dt: number) => {
    const k = (v: number) => 1 - Math.exp(-dt * v);
    entrada = Math.min(1, entrada + dt / 1.1);
    mx += (ox - mx) * k(3); my += (oy - my) * k(3);
    for (const n of nodos) { n.luz += (n.meta - n.luz) * k(7); n.encima += (Number(n.b.matches(':hover, :focus-visible')) - n.encima) * k(12); }
    for (const e of enlaces) e.luz += (Number(e.a === elegido || e.b === elegido) - e.luz) * k(7);
    foco.x += (elegido.x - foco.x) * k(9); foco.y += (elegido.y - foco.y) * k(9); foco.r += (elegido.r * elegido.s - foco.r) * k(9);
  };
  const marcar = () => {
    for (const n of nodos) n.meta = n === elegido ? 1 : enlaces.some((e) => (e.a === elegido && e.b === n) || (e.b === elegido && e.a === n)) ? 0.4 : 0;
  };

  let pedido = 0, antes = 0, visible = true;
  // Con movimiento reducido, una sola imagen ya terminada. La segunda pasada coloca las órbitas sobre su nodo.
  const foto = () => { avanzar(100); pintar(0); avanzar(100); pintar(0); };
  const paso = (ahora: number) => {
    pedido = requestAnimationFrame(paso);
    // En reposo y al desplazarse basta con 30 imágenes por segundo; al mover el ratón o elegir un nodo, todas.
    const viva = entrada < 1 || Math.abs(ox - mx) + Math.abs(oy - my) > 0.01 || nodos.some((n) => Math.abs(n.meta - n.luz) > 0.02);
    if (!viva && ahora - antes < 30) return;
    avanzar(Math.min(0.05, (ahora - antes) / 1000)); antes = ahora;
    pintar(ahora / 1000);
  };
  const arrancar = () => {
    cancelAnimationFrame(pedido);
    if (quieto.matches) foto();
    else if (visible && !document.hidden) { antes = performance.now(); pedido = requestAnimationFrame(paso); }
  };

  placa.classList.add('en-3d');
  marcar(); medir(); pintar(0); foco.x = elegido.x; foco.y = elegido.y; foco.r = elegido.r; arrancar();
  new ResizeObserver(() => { medir(); if (quieto.matches) foto(); else pintar(performance.now() / 1000); }).observe(placa);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; arrancar(); }).observe(placa);
  document.addEventListener('visibilitychange', arrancar);
  quieto.addEventListener('change', arrancar);
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { ox = e.clientX / innerWidth - 0.5; oy = e.clientY / innerHeight - 0.5; } }, { passive: true });
  return { elegir(id: string) { elegido = por.get(id)!; marcar(); if (quieto.matches) foto(); } };
}
