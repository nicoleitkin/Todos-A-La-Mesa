// Inicio v2 — el scroll cuenta la historia en 4 capítulos
(() => {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;   // suave al salir y al llegar
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a));

  // revelado del logotipo y del cierre (como antes)
  { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    $$(".final2 .tx2").forEach(t => $$("span", t).forEach((s, i) => s.style.setProperty("--n", i)));
    $$(".hero .rv, .final2 .tx2, .final2 nav, .fc").forEach(el => quieto ? el.classList.add("on") : io.observe(el)); }
  if (quieto) return;

  const c1 = $(".c1"), c2 = $(".c2"), c3 = $(".c3");
  const p1 = $$(".c1 .pieza"), p3 = $$(".c3 .pieza");
  
  const lin1 = $$("#f1b span"), lin3 = $$("#f3a span");
  const elipse = $(".mesa-svg ellipse"), mesaSvg = $(".mesa-svg");
  const indice = $(".indice"), links = $$(".indice a"), avance = $(".avance");

  // dónde termina cada estampilla al abrirse la pila (fracción del ancho / alto de la escena)
  const META = [[-.33, -.25, -4], [.29, -.27, 3], [-.37, .06, 2], [.33, .04, -3], [-.24, .3, 3], [.08, -.33, -2], [.25, .31, -2], [-.04, .36, 2]];
  const META_M = [[-.26, -.36, -4], [.25, -.33, 3], [-.2, -.21, 2], [.27, -.19, -3], [-.26, .22, 3], [.22, .2, -2], [-.18, .36, -2], [.26, .36, 2]];
  const PILA = [-9, 6, -3, 10, -6, 3, -11, 7];
  let W, H, k, mesa;

  function medir() {
    const e = $(".escena", c1).getBoundingClientRect();
    W = e.width; H = e.height;
    const chico = W < 760;
    k = clamp(Math.min(W / 1440, H / 860) * (chico ? 1.5 : 1.05), .36, 1.2);
    [...p1, ...p3].forEach(p => p.style.width = (+p.dataset.w * k) + "px");
    // la mesa: una elipse que contiene el texto final; las estampillas se sientan alrededor
    const tw = $("#f3d").getBoundingClientRect();
    const pw = 262 * k * .62, ph = 211 * k * .62;
    const rT = chico ? Math.min(Math.max(tw.width, tw.height) / 2 + 16, W * .4) : Math.min(Math.max(tw.width, tw.height) / 2 + 30, H * .3);           // la mesa es redonda
    const R = chico ? rT + 70 * k + 10 : Math.min(rT + Math.max(pw, ph) * .62 + 12, H * .5 - ph * .55 - 6);
    mesa = { rxT: rT, ryT: rT, rx: R, ry: R };
    const rxT = rT, ryT = rT;
    mesaSvg.setAttribute("width", rxT * 2 + 4); mesaSvg.setAttribute("height", ryT * 2 + 4);
    elipse.setAttribute("cx", rxT + 2); elipse.setAttribute("cy", ryT + 2); elipse.setAttribute("rx", rxT); elipse.setAttribute("ry", ryT);
    elipse.style.setProperty("--len", Math.ceil(elipse.getTotalLength ? elipse.getTotalLength() : 2000));
  }

  const prog = sec => { const r = sec.getBoundingClientRect(); return clamp(-r.top / (r.height - (innerHeight - parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hm") || 57)))); };
  const fase = (el, o, dy = 0) => { el.style.opacity = o; el.style.transform = `translate(-50%, calc(-50% + ${dy}px))`; };

  function cap1(p) {
    p1.forEach((el, i) => {
      const [tx, ty, tr] = (W < 760 ? META_M : META)[i];
      const t = ease(seg(p, .02 + i * .025, .24 + i * .025));
      const x = lerp((i % 2 ? 1 : -1) * (6 + i * 2), tx * W, t), y = lerp(H * .04 - i * 5, ty * H, t), r = lerp(PILA[i], tr, t), s = lerp(.86, 1, t);
      el.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
      el.style.opacity = 1;
    });
    const a = $("#h1a"), b = $("#f1b");
    fase(a, Math.min(seg(p, .4, .46), 1 - seg(p, .6, .66)), (1 - seg(p, .4, .46)) * 14 - seg(p, .6, .66) * 14);
    fase(b, seg(p, .66, .71), (1 - seg(p, .66, .71)) * 14);
    lin1.forEach((s, j) => s.classList.toggle("on", p > .7 + j * .045));
  }

  function cap3(p) {
    const n = p3.length;
    const apaga = seg(p, .4, .62);
    p3.forEach((el, i) => {
      const [tx, ty, tr] = (W < 760 ? META_M : META)[i];
      const f = seg(p, .4 + i * .02, .54 + i * .02);                 // se apaga
      const v = ease(seg(p, .64 + i * .015, .78 + i * .015));         // vuelve y se sienta a la mesa
      const ang = -Math.PI / 2 + i * (2 * Math.PI / n) + Math.PI / n;
      const cx = Math.cos(ang) * mesa.rx, cy = Math.sin(ang) * mesa.ry;
      const x = lerp(tx * W, cx, v), y = lerp(ty * H, cy, v), r = lerp(tr, tr * .5, v), s = lerp(1 - f * .06, .62, v);
      const gris = f * (1 - v), op = Math.max(seg(p, 0, .06) * (1 - .8 * f), v), blur = 3 * f * (1 - v);
      el.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
      el.style.opacity = clamp(op);
      el.style.filter = gris > .01 ? `grayscale(${gris})` : "none";
    });
    const tit = $("#h3a"), a = $("#f3a"), b = $("#f3b"), c = $("#f3c"), d = $("#f3d");
    fase(tit, Math.min(seg(p, .02, .07), 1 - seg(p, .18, .22)), (1 - seg(p, .02, .07)) * 12);
    fase(a, Math.min(seg(p, .22, .26), 1 - seg(p, .36, .4)), (1 - seg(p, .22, .26)) * 12);
    lin3.forEach((s, j) => s.classList.toggle("on", p > .25 + j * .03));
    fase(b, Math.min(seg(p, .42, .47), 1 - seg(p, .6, .64)), (1 - seg(p, .42, .47)) * 12);
    fase(c, Math.min(seg(p, .65, .7), 1 - seg(p, .79, .83)), (1 - seg(p, .65, .7)) * 12);
    fase(d, seg(p, .85, .92), (1 - seg(p, .85, .92)) * 12);
    [b, c, d].forEach(x => x.classList.toggle("f-off", +x.style.opacity < .02));
    elipse.style.setProperty("--d", ease(seg(p, .78, .92)));
    const cuatro = p > .63;
    c3.style.setProperty("--c", cuatro ? "var(--co)" : "var(--ju)");
    return cuatro;
  }

  function pintar() {
    const a = prog(c1), b = prog(c2), c = prog(c3);
    cap1(a); const cuatro = cap3(c);
    // capítulo activo, índice y barra de avance
    const r1 = c1.getBoundingClientRect(), r3 = c3.getBoundingClientRect();
    const dentro = r1.top < innerHeight * .5 && r3.bottom > innerHeight * .6;
    indice.classList.toggle("on", dentro); avance.style.opacity = dentro ? 1 : 0;
    let act = 1;
    if (c2.getBoundingClientRect().top < innerHeight * .4) act = 2;
    if (r3.top < innerHeight * .4) act = cuatro ? 4 : 3;
    links.forEach(l => l.classList.toggle("act", +l.dataset.cap === act));
    const col = ["--it", "--ar", "--ju", "--co"][act - 1];
    avance.style.setProperty("--c", `var(${col})`);
    const total = clamp((-r1.top) / (r3.bottom - r1.top - innerHeight));
    avance.style.setProperty("--p", total);
  }

  // saltar de capítulo desde el índice
  links.forEach(l => l.addEventListener("click", e => {
    e.preventDefault();
    const n = +l.dataset.cap, sec = n === 1 ? c1 : n === 2 ? c2 : c3;
    const y0 = sec.getBoundingClientRect().top + scrollY - 57;
    const extra = n === 4 ? (c3.offsetHeight - innerHeight) * .7 : n === 3 ? 2 : 2;
    scrollTo({ top: y0 + extra, behavior: "smooth" });
  }));

  let pend = false;
  const tick = () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; pintar(); }); };
  addEventListener("scroll", tick, { passive: true });
  addEventListener("resize", () => { medir(); pintar(); });
  document.fonts && document.fonts.ready.then(() => { medir(); pintar(); });
  medir(); pintar();
})();
