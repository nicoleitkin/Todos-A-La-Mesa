// La Mesa — la página se cuenta con el scroll
(() => {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  // largo de los trazos que se dibujan
  $$(".traza path, .arch .marco, .c-pal .onda path").forEach(p => p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 2));

  $$(".lin").forEach(l => $$("span", l).forEach((s, i) => s.style.setProperty("--n", i)));
  // aparecer al entrar en pantalla
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
  $$(".abre, .rv, .arch, .bloque").forEach(el => quieto ? el.classList.add("on") : io.observe(el));

  // inscripción
  { const b = $("#cta"), c = $("#carta"), f = $("#f"), l = $("#listo");
    b.addEventListener("click", () => { b.setAttribute("aria-expanded", "true"); c.classList.add("on"); setTimeout(() => $("#fn").focus({ preventScroll: true }), 600); });
    f.addEventListener("submit", e => { e.preventDefault(); f.style.display = "none"; l.classList.add("on"); }); }

  if (quieto) return;

  const pal = $(".c-pal");
  const pals = $$(".pal"), subs = $$(".c-pal .sub"), onda = $(".c-pal .onda");
  const giro = $("#selloGiro"), avance = $(".avance"), puntos = $$(".puntos a"), secciones = $$("main > section");
  const hm = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hm")) || 57;
  const prog = s => { const r = s.getBoundingClientRect(); return clamp(-r.top / (r.height - (innerHeight - hm()))); };
  function palabras(p) {
    pals.forEach((el, i) => {
      const a = i / 3, b = (i + 1) / 3;
      const in_ = i === 0 ? 1 : seg(p, a, a + .08), out = i < 2 ? seg(p, b - .06, b + .02) : 0;
      el.style.opacity = Math.min(in_, 1 - out);
      el.style.transform = `translateY(${(1 - ease(in_)) * 60 - ease(out) * 60}px)`;
      subs[i].style.opacity = Math.min(i === 0 ? 1 : seg(p, a + .05, a + .12), i < 2 ? 1 - seg(p, b - .08, b - .02) : 1);
    });
    onda.style.setProperty("--p", p);
  }
  const abre = $(".abre"), abreTxt = $(".abre-txt"), est = $(".abre .estampa");
  function apertura(p) {
    const H = innerHeight - hm(), t = ease(seg(p, .08, .6));
    abreTxt.style.setProperty("--ty", (-H * .24 * t).toFixed(1) + "px");
    est.style.setProperty("--ey", (lerp(H * .85, H * .23, t)).toFixed(1) + "px");
    est.style.setProperty("--er", lerp(9, -2, t).toFixed(2) + "deg");
    est.classList.toggle("apoyada", t > .97);
  }
  function pintar() {
    apertura(prog(abre));
    palabras(prog(pal));
    const r = giro.getBoundingClientRect(); giro.style.transform = `rotate(${((r.top - innerHeight) * -.08).toFixed(2)}deg)`;
    const tot = clamp(scrollY / (document.documentElement.scrollHeight - innerHeight));
    avance.style.setProperty("--p", tot);
    let act = 0; secciones.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .45) act = i; });
    puntos.forEach((a, i) => a.classList.toggle("act", i === act));
    avance.style.setProperty("--c", secciones[act].dataset.c || "var(--naranja)");
  }
  let pend = false;
  addEventListener("scroll", () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; pintar(); }); }, { passive: true });
  addEventListener("resize", pintar); pintar();
})();
