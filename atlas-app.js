/* ATLAS · TODOS A LA MESA — recorridos migratorios de los ingredientes (atlas-data.js + atlas-recorridos.js) */
(() => {
const T = window.TALM;
const COM = T.comunidades, TER = T.territorios, TEC = T.tecnicas, PREP = T.preparaciones, SRC = T.fuentes;
const CK = Object.keys(COM);                       // ita jud arm cor
const SD = "Sin documentación disponible";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const SCI_DOC = new Set(["I-TOMATE", "I-ALCAUCIL", "I-CARPA", "I-FENOGRECO", "I-HAKUSAI", "I-GOCHU", "I-BOGA", "I-DORADO", "I-SABALO"]);

/* ---------- ingredientes y modelo derivado ---------- */
const ING = Object.entries(T.ingredientes).map(([id, d]) => Object.assign({ id, com: [], prep: [], regiones: [], src: [] }, d));
const IB = new Map(ING.map(i => [i.id, i]));
const MAIN = ING.filter(i => i.rol === "estampilla");
// preparaciones → ingredientes (originales y en Argentina)
Object.entries(PREP).forEach(([pid, p]) => { p.id = pid; (p.ing || []).forEach(i => { const o = IB.get(i); if (o && !o.prep.includes(pid)) o.prep.push(pid); }); (p.ingArg || []).forEach(i => { const o = IB.get(i); if (o && !o.prep.includes(pid)) o.prep.push(pid); }); });
const tecOfIng = i => [...new Set(i.prep.flatMap(p => (PREP[p].tec || []).map(t => t[0])))];
const tecOfCom = c => [...new Set(Object.values(PREP).filter(p => p.com.includes(c)).flatMap(p => (p.tec || []).map(t => t[0])))];
const yearOf = e => e.d ?? e.h;
const EV = T.acontecimientos.map(e => Object.assign({ estado: "doc" }, e));
const XR = T.relaciones.map(r => Object.assign({ st: "doc" }, r));

/* relaciones derivadas (R02 adopción · R05 uso compartido · R06 técnica compartida · R07 asociación) */
const RELDEF = {
  R01: { n: "Circulación geográfica", d: "Un ingrediente circula entre dos territorios en un período.", dash: null, arrow: true },
  R02: { n: "Adopción cultural", d: "Un ingrediente forma parte de las prácticas gastronómicas de una comunidad.", dash: null, arrow: false, comColor: true },
  R03: { n: "Sustitución", d: "Un ingrediente reemplaza a otro en una preparación.", dash: "6 3", arrow: true },
  R04: { n: "Producción local", d: "Un ingrediente empieza a cultivarse o elaborarse en la Argentina.", dash: null, mark: "square" },
  R05: { n: "Uso compartido", d: "Dos o más comunidades usan el mismo ingrediente. No prueba intercambio directo.", dash: "2 2" },
  R06: { n: "Técnica compartida", d: "Dos o más comunidades usan la misma técnica. No prueba transferencia cultural.", dash: "8 3 2 3" },
  R07: { n: "Asociación culinaria", d: "Un ingrediente forma parte de una preparación documentada.", dash: null, thin: true },
  R08: { n: "Adaptación", d: "Una preparación cambió respecto de su contexto de origen.", dash: "12 4", mark: "circle" },
  R09: { n: "Dependencia de importación", d: "La disponibilidad del ingrediente dependió de la importación.", dash: "1 3", seal: true }
};
const REL = [];
ING.forEach(i => i.com.forEach(c => REL.push({ id: `A-${c}-${i.id}`, r: "R02", a: "C-" + c, b: i.id, com: c, ing: i.id, st: i.estado || "doc", src: i.src, texto: `${i.n} en la cocina ${COM[c].nombre.toLowerCase()}` })));
Object.values(PREP).forEach(p => {
  (p.ing || []).forEach(i => REL.push({ id: `P-${p.id}-${i}`, r: "R07", a: i, b: p.id, ing: i, com: p.com[0], st: p.estado || "doc", src: p.src, texto: `${IB.get(i).n} → ${p.n} (receta de origen)` }));
  (p.ingArg || []).forEach(i => REL.push({ id: `PA-${p.id}-${i}`, r: "R07", a: i, b: p.id, ing: i, com: p.com[0], st: "doc", src: p.src, arg: true, texto: `${IB.get(i).n} → ${p.n} (en la Argentina)` }));
});
XR.forEach(x => {
  if (x.r === "R03") REL.push({ id: x.id, r: "R03", a: x.de, b: x.a, ing: x.de, ing2: x.a, prep: x.prep, com: x.com, st: x.st, src: x.src, causa: x.causa, texto: x.texto });
  if (x.r === "R04") REL.push({ id: x.id, r: "R04", a: x.ing, b: x.t, ing: x.ing, st: x.st || "doc", src: x.src, d: x.d, h: x.h, p: x.p, texto: x.texto });
  if (x.r === "R01") REL.push({ id: x.id, r: "R01", a: x.de, b: x.a, ing: x.ing, st: x.st || "doc", src: x.src, d: x.d, h: x.h, p: x.p, texto: x.texto });
  if (x.r === "R08") REL.push({ id: x.id, r: "R08", a: x.prep, b: "C-" + x.com, com: x.com, prep: x.prep, st: x.st || "doc", src: x.src, texto: x.texto });
  if (x.r === "R09") REL.push({ id: x.id, r: "R09", a: x.ing, b: "IMPORT", ing: x.ing, st: "doc", src: x.src, texto: x.texto });
});
MAIN.filter(i => i.com.length > 1).forEach(i => REL.push({ id: "S-" + i.id, r: "R05", a: i.id, b: i.id, ing: i.id, coms: i.com, st: "doc", src: i.src, texto: `${i.n}: ${i.com.map(c => COM[c].nombre).join(" y ")}` }));
Object.keys(TEC).forEach(t => { const cs = CK.filter(c => tecOfCom(c).includes(t)); if (cs.length > 1) REL.push({ id: "TC-" + t, r: "R06", a: t, b: t, tec: t, coms: cs, st: "parcial", src: [], texto: `${TEC[t]}: ${cs.map(c => COM[c].nombre).join(", ")}` }); });

const srcLinks = (ids = []) => ids.length ? `<span class="srcs">${ids.filter(s => SRC[s]).map(s => `<a href="${esc(SRC[s].u)}" target="_blank" rel="noopener" title="${esc(SRC[s].t)}">${s}</a>`).join("")}</span>` : `<span class="sd"> · sin fuente</span>`;
const stName = { doc: "Confirmado", parcial: "Fuente parcial o divulgativa", pend: "Pendiente · no es un hecho" };
const fmtDate = (d, h, p, fecha) => { if (p === "desconocida" || (d == null && h == null)) return "Fecha sin documentar"; if (fecha) return fecha; if (p === "anio" || d === h) return String(d ?? h); return `${d ?? "…"}–${h ?? "hoy"}`; };
const comDot = c => `<span class="sw" style="background:${COM[c].color}"></span>`;
const nameOf = id => IB.get(id)?.n || PREP[id]?.n || TER[id]?.n || TEC[id] || (id?.startsWith("C-") ? "Comunidad " + COM[id.slice(2)].nombre.toLowerCase() : id);
const yearSrc = s => { const m = (SRC[s]?.t || "").match(/(1[89]\d\d|20\d\d)/); return m ? +m[1] : null; };

/* =============================================================================
   ATLAS · RECORRIDOS
   Procedencia → llegada a la Argentina → transformación.
   Cada estampilla es un ingrediente; cada recorrido, lo que le pasó.
   Los matasellos marcan procesos documentados y reúnen a los ingredientes
   que pasaron por el mismo proceso (convergencias). Nada se ubica al azar.
   ========================================================================== */
const $ = s => document.querySelector(s);
const YMAX = 2026;
// paleta institucional: oliva, celeste, coral, amarillo (tinta ciruela para el texto)
const COL = { ita: "#E4572E", jud: "#9B882A", arm: "#FAC748", cor: "#8DA7BE" };
const INK = "#49332F";
const STAMPS = { "I-PEPINO": "12-pepino-en-salmuera", "I-CORDERO": "13-cordero", "I-FENOGRECO": "14-fenogreco", "I-BULGUR": "15-bulgur", "I-PARRA": "16-hojas-de-parra", "I-AJIALEPO": "17-aji-de-alepo", "I-YOGUR": "18-yogur", "I-HAKUSAI": "19-hakusai", "I-GOCHU": "20-gochugaru", "I-ARROZ": "21-arroz", "I-SOJA": "22-soja", "I-SESAMO": "23-sesamo", "I-AJO": "24-ajo" };
MAIN.forEach(i => { if (!i.stamp && STAMPS[i.id]) { i.stamp = STAMPS[i.id]; i.ilusPend = true; } });
const PROC = T.procesos, RUT = T.recorridos.map(r => Object.assign({ i: IB.get(r.ing) }, r));
const S = { com: null, sel: null, level: 0 };

/* ---------- composición: la rueda ----------
   La llegada a la Argentina en el centro. A la izquierda, lo de antes: las
   estampillas en anillo y, afuera, las procedencias. A la derecha, lo de
   después: los matasellos de proceso y, afuera, las transformaciones. */
const VW = 2350, VH = 1400, SW = 104, SH = SW * 845 / 681;
const svg = d3.select("#lienzo");
const gAll = svg.append("g").attr("class", "todo-lienzo");
const gGuide = gAll.append("g"), gRoute = gAll.append("g"), gSeal = gAll.append("g"), gStamp = gAll.append("g"), gLab = gAll.append("g");
const GX0 = 1150, CY = 724;
const rad = d => d * Math.PI / 180, polar = (r, deg, rx = r, ry = r) => [GX0 + Math.cos(rad(deg)) * rx, CY + Math.sin(rad(deg)) * ry];
// estampillas: anillo a la izquierda (dos radios alternados), agrupadas por comunidad, de arriba abajo
const order = RUT.slice().sort((a, b) => CK.indexOf(a.com[0]) - CK.indexOf(b.com[0]));
const SPAN = 140;
order.forEach((r, k) => { const t = k / (order.length - 1), th = 180 + SPAN / 2 - SPAN * t;
  [r.sx, r.sy] = polar(k % 2 ? 600 : 440, th); r.k = k; r.th = th; r.rot = (th - 180) * .12 + ((k * 37) % 3 - 1) * 1.4; });
// procedencias: arco exterior a la izquierda, en el orden de sus estampillas
const PRO = [...d3.group(order, r => r.procedencia.n)].map(([n, rs]) => ({ n, rs, com: rs[0].com[0], y: d3.mean(rs, r => r.sy) }));
PRO.forEach(p => { const m = p.n.length > 16 && p.n.match(/^(.+?)\s(y\s.+)$/); p.l = m ? [m[1], m[2]] : [p.n]; });
PRO.sort((a, b) => a.y - b.y).forEach((p, k, A) => { const t = k / (A.length - 1); [p.x, p.y] = polar(0, 180 + 56 - 112 * t, 900, 620); });
// llegada: todos los recorridos se juntan al cruzar
const GX = GX0, gTop = CY - 50, gBot = CY + 50;
order.forEach(r => r.gy = gTop + (gBot - gTop) * r.k / (order.length - 1));
// matasellos de proceso: a la derecha, en el orden en que suelen ocurrir (los primeros más cerca del centro)
const SEAL = {};
[["pre", 400, -58], ["imp", 360, -18], ["sus", 440, 50], ["pro", 560, 12], ["exp", 610, -40]].forEach(([p, r, a]) => { const [x, y] = polar(r, a); SEAL[p] = { x, y }; });
const R0 = 92;
Object.entries(SEAL).forEach(([p, s]) => { s.rs = RUT.filter(r => r.pasos.some(x => x.p === p)); });
const off = (p, r) => { const rs = SEAL[p].rs.slice().sort((a, b) => a.gy - b.gy); const k = rs.indexOf(r), n = rs.length; return (k - (n - 1) / 2) * Math.min(7, 44 / n); };
// transformaciones: arco exterior a la derecha
const ENDS = [];
RUT.forEach(r => { const last = SEAL[r.pasos[r.pasos.length - 1].p]; r.final.forEach((f, j) => ENDS.push({ r, f, j, ky: last.y + off(r.pasos[r.pasos.length - 1].p, r) + j * .01 })); });
ENDS.sort((a, b) => a.ky - b.ky);
ENDS.forEach((e, k) => { const t = k / (ENDS.length - 1); e.x = GX0 + 570 + Math.sin(Math.PI * t) * 250; e.y = CY - 600 + 1200 * t; });

/* ---------- guías editoriales (no columnas) ---------- */
const cap = (x, t, anchor = "start") => gGuide.append("text").attr("class", "cap").attr("x", x).attr("y", 26).attr("text-anchor", anchor).text(t);
cap(60, "Procedencia"); cap(GX, "Llegada a la Argentina", "middle"); cap(VW - 60, "Transformación", "end");
// la rueda: un anillo apenas marcado que une el antes y el después
gGuide.append("circle").attr("class", "anillo").attr("cx", GX).attr("cy", CY).attr("r", 520);
gGuide.append("circle").attr("class", "anillo b").attr("cx", GX).attr("cy", CY).attr("r", 690);
// matasellos de llegada: tres líneas onduladas que cruzan el lienzo
const wave = (x, a) => { let d = `M${x},${48}`; for (let y = 48; y < VH - 20; y += 24) d += ` q${a},6 0,12 q${-a},6 0,12`; return d; };
[-8, 0, 8].forEach(dx => gGuide.append("path").attr("class", "onda").attr("d", wave(GX + dx, 4)));
const RA = 132, MS = window.MATASELLOS;
const gArr = gAll.append("g").attr("class", "llegada").attr("transform", `translate(${GX},${CY})`);
gArr.append("circle").attr("class", "fondo").attr("r", RA * .97);
gArr.append("g").attr("class", "msello").attr("transform", `scale(${RA / MS.llegada.r})`).html(MS.llegada.g);

/* ---------- recorridos ---------- */
const line = d3.line().curve(d3.curveBumpX), lineR = d3.line().curve(d3.curveCatmullRom.alpha(.5));
function pts(r, e) {
  const p = [[r.sx + SW / 2 + 2, r.sy], [GX, r.gy]];
  r.pasos.forEach(s => { const q = SEAL[s.p]; p.push([q.x - R0 * .55, q.y + off(s.p, r)], [q.x + R0 * .55, q.y + off(s.p, r)]); });
  p.push([e.x - 14, e.y - 4]);
  return p;
}
const ROUTES = [];
ENDS.forEach(e => ROUTES.push({ id: e.r.ing + "-" + e.j, r: e.r, e, d: line(pts(e.r, e)), st: e.r.pasos.some(s => s.st === "parcial") ? "parcial" : "doc" }));
// tramo procedencia → estampilla
const FEED = order.map(r => ({ id: "f-" + r.ing, r, p: PRO.find(x => x.n === r.procedencia.n) }));
const feedSel = gRoute.selectAll("path.feed").data(FEED, d => d.id).join("path").attr("class", "feed").attr("stroke", d => COL[d.r.com[0]]);
const routeSel = gRoute.selectAll("path.ruta").data(ROUTES, d => d.id).join("path").attr("class", d => "ruta " + d.st + (d.r.final.length > 1 ? " multi" : "")).attr("d", d => d.d).attr("stroke", d => COL[d.r.com[0]]);
routeSel.on("mouseenter", (e, d) => hover(d.r)).on("mouseleave", () => hover(null)).on("click", (e, d) => { e.stopPropagation(); select(d.r.ing); });

/* ---------- matasellos ---------- */
gArr.raise(); gSeal.raise(); gStamp.raise(); gLab.raise();
const sealSel = gSeal.selectAll("g.mat").data(Object.entries(SEAL).filter(([p, s]) => s.rs.length), d => d[0]).join("g").attr("class", "mat")
  .attr("transform", ([p, s]) => `translate(${s.x},${s.y}) rotate(${p === "sus" ? 6 : p === "imp" ? -8 : -3})`);
// cada proceso con su matasellos dibujado (nombre y cantidad de ingredientes ya están en el dibujo)
sealSel.append("circle").attr("class", "fondo").attr("r", R0 * .97);
sealSel.append("g").attr("class", "msello").attr("transform", ([p]) => `scale(${R0 / MS[p].r})`).html(([p]) => MS[p].g);
sealSel.append("circle").attr("r", R0).attr("fill", "transparent");
// el número dibujado en cada matasellos se toma de los datos, centrado donde estaba
function numerar(textNode, n) { if (!textNode) return; const b = textNode.getBBox(); textNode.setAttribute("text-anchor", "middle"); textNode.setAttribute("x", b.x + b.width / 2); textNode.textContent = n; }
sealSel.each(function ([p, s]) { numerar(this.querySelector(".msello .ms-3, .msello .ms-4"), s.rs.length); });
numerar(gArr.node().querySelector(".msello .ms-7"), RUT.length);
sealSel.on("mouseenter", (e, [p, s]) => hoverMany(s.rs)).on("mouseleave", () => hover(null));
sealSel.append("title").text(([p, s]) => `${PROC[p].n}: ${PROC[p].d} ${s.rs.length} ingrediente(s) en el Atlas.`);

/* ---------- procedencias y finales (rótulos) ---------- */
const proSel = gLab.selectAll("g.pro").data(PRO).join("g").attr("class", "pro").attr("transform", p => `translate(${p.x},${p.y - (p.l.length - 1) * 9})`);
proSel.append("path").attr("class", "ondita").attr("d", "M-30,-38 q5,-5.5 10,0 t10,0 t10,0").attr("stroke", p => COL[p.com]);
proSel.each(function (p) { const t = d3.select(this).append("text").attr("class", "pname").attr("text-anchor", "end"); p.l.forEach((s, j) => t.append("tspan").attr("x", 0).attr("y", j * 26).text(s)); });
proSel.append("text").attr("class", "pcom").attr("text-anchor", "end").attr("y", p => (p.l.length - 1) * 26 + 23).attr("fill", INK).text(p => "Comunidad " + COM[p.com].nombre.toLowerCase());
// el trazo sale del final real del nombre
function medir() {
  proSel.each(function (p) { p.w = d3.max(this.querySelectorAll(".pname tspan"), n => n.getComputedTextLength()) || 100; p.fy = p.y - (p.l.length - 1) * 9 + (p.l.length - 1) * 26 - 8; });
  feedSel.attr("d", d => line([[d.p.x + 16, d.p.fy], [d.r.sx - SW / 2 - 2, d.r.sy]]));
}
medir();
if (document.fonts) document.fonts.ready.then(() => { medir(); setTimeout(() => feedSel.interrupt().attr("stroke-dasharray", null).attr("stroke-dashoffset", null), 900); });
const endSel = gLab.selectAll("g.fin").data(ENDS).join("g").attr("class", "fin").attr("transform", e => `translate(${e.x},${e.y})`);
endSel.append("circle").attr("cx", -12).attr("cy", -5).attr("r", 4.2).attr("fill", e => COL[e.r.com[0]]);
endSel.append("text").attr("class", "fname").attr("x", 2).attr("y", 1).text(e => e.f.n);
endSel.append("text").attr("class", "fsub").attr("x", 2).attr("y", 21).text(e => e.f.sub);
endSel.on("mouseenter", (e, d) => hover(d.r)).on("mouseleave", () => hover(null)).on("click", (e, d) => select(d.r.ing));

/* ---------- estampillas ---------- */
const stSel = gStamp.selectAll("g.est").data(order, r => r.ing).join("g").attr("class", "est").attr("tabindex", 0).attr("role", "button")
  .attr("aria-label", r => `Estampilla ${r.i.num}, ${r.i.n}. ${r.pasos.map(s => PROC[s.p].n).join(", ")}`)
  .attr("transform", r => `translate(${r.sx},${r.sy}) rotate(${r.rot})`);
const face = stSel.append("g").attr("class", "face");
face.append("image").attr("href", r => `img/est2/${r.i.stamp}.webp`).attr("x", -SW / 2).attr("y", -SH / 2).attr("width", SW).attr("height", SH);
face.append("rect").attr("class", "marco").attr("x", -SW / 2 - 5).attr("y", -SH / 2 - 5).attr("width", SW + 10).attr("height", SH + 10);
stSel.on("mouseenter focus", (e, r) => hover(r)).on("mouseleave blur", () => hover(null))
  .on("click", (e, r) => { e.stopPropagation(); select(S.sel === r.ing ? null : r.ing); })
  .on("keydown", (e, r) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(S.sel === r.ing ? null : r.ing); } });
svg.on("click", e => { if (e.target === svg.node() && S.sel) select(null); });
// con una estampilla abierta, tocar el fondo blanco la cierra
document.querySelector(".escena").addEventListener("click", e => { if (S.sel && !e.target.closest(".postal, .ctrl")) select(null); });

/* ---------- estados (nada se mueve: cambian opacidad y trazo) ---------- */
let H = null;
function hover(r) { H = r ? new Set([r.ing]) : null; paint(); }
function hoverMany(rs) { H = new Set(rs.map(r => r.ing)); paint(); }
function paint() {
  const sel = S.sel, foc = H || (sel ? new Set([sel]) : null);
  const inCom = r => !S.com || r.com.includes(S.com);
  const lit = r => foc ? foc.has(r.ing) : inCom(r);
  routeSel.classed("lit", d => !!foc && foc.has(d.r.ing)).classed("dim", d => !lit(d.r));
  feedSel.classed("lit", d => !!foc && foc.has(d.r.ing)).classed("dim", d => !lit(d.r));
  stSel.classed("dim", r => !lit(r)).classed("on", r => r.ing === sel);
  endSel.classed("dim", e => !lit(e.r)).classed("lit", e => !!foc && foc.has(e.r.ing));
  proSel.classed("dim", p => !p.rs.some(lit));
  sealSel.classed("dim", ([p, s]) => !s.rs.some(lit));
  document.querySelectorAll("#coms button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.c || null) === S.com));
}
function setCom(c) { S.com = c; if (S.sel && c && !RUT.find(r => r.ing === S.sel).com.includes(c)) select(null); else paint(); }
$("#coms").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setCom(b.dataset.c || null); });

/* ---------- los recorridos se dibujan al entrar ---------- */
function draw(sel, delay = 0, dur = 1400) {
  sel.each(function (d, i) { const L = this.getTotalLength(); d3.select(this).attr("stroke-dasharray", `${L} ${L}`).attr("stroke-dashoffset", L)
    .transition().delay(delay + i * 60).duration(dur).ease(d3.easeCubicInOut).attr("stroke-dashoffset", 0)
    .on("end", function () { d3.select(this).attr("stroke-dasharray", this.classList.contains("parcial") ? "7 5" : null); }); });
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(feedSel, 0, 700); draw(routeSel, 500, 1500); sealSel.attr("opacity", 0).transition().delay((d, i) => 900 + i * 120).duration(500).attr("opacity", 1); }

/* ---------- pasaporte (nivel 2) y ficha documental (nivel 3) ---------- */
function select(id) {
  S.sel = id;
  if (id && document.fullscreenElement) document.exitFullscreen();   // la ficha vive fuera del Atlas
  if (id) { S.level = 2; openPanel(id); const r = RUT.find(x => x.ing === id); showPostal(r); document.body.classList.add("sel"); }
  else { S.level = 0; document.body.classList.remove("pon", "sel"); hidePostal(); }
  paint();
}
function openPanel(id) {
  document.body.classList.add("pon");
  $("#pBody").innerHTML = S.level === 3 ? dossier(id) : pasaporte(id);
  $("#pKind").textContent = S.level === 3 ? "Ficha documental" : "Pasaporte del ingrediente";
  $("#pBack").hidden = S.level !== 3;
  $("#pBody").scrollTop = 0; bindPanel();
}
const srcTxt = o => o && o.src && o.src.length ? srcLinks(o.src) : "";
function pasaporte(id) {
  const r = RUT.find(x => x.ing === id), i = r.i;
  const d = (k, v) => `<div><dt>${k}</dt><dd>${v ?? `<span class="sd">${SD}</span>`}</dd></div>`;
  const pasos = r.pasos.map(s => `<li><span class="sello">${PROC[s.p].n}</span><b>${esc(s.lugar || "")}</b>${s.prec !== "desconocida" ? ` · ${fmtDate(s.d, s.h, s.prec)}` : ""}<br>${esc(s.texto)}${srcTxt(s)}</li>`).join("");
  return `<div class="hueco" aria-hidden="true"></div>
  <p class="mini">Estampilla ${i.num}</p><h2>${esc(i.n)}</h2>
  <dl class="datos">
   ${d("Comunidad", r.com.map(c => `<span class="cdot" style="--c:${COL[c]}"></span>${COM[c].nombre}`).join("<br>"))}
   ${d("Dónde se usaba", `${esc(r.procedencia.n)} · ${esc(r.procedencia.texto)}${srcTxt(r.procedencia)}`)}
   ${d("Situación en la Argentina", r.situacion ? esc(r.situacion.texto) + srcTxt(r.situacion) : null)}
   ${d("Hoy", r.final.map(f => `${esc(f.n)}${f.sub ? ` <span class="sd">· ${esc(f.sub)}</span>` : ""}${srcTxt(f)}`).join("<br>"))}
  </dl>
  <p class="mini sucedio">Qué sucedió</p><ol class="pasos">${pasos}</ol>`;
}
$("#pX").onclick = () => select(null);
$("#pBack").onclick = () => { S.level = 2; openPanel(S.sel); };
function bindPanel() {
  const pb = $("#pBody");
  pb.querySelectorAll("[data-ing]").forEach(b => b.onclick = () => { if (RUT.some(r => r.ing === b.dataset.ing)) select(b.dataset.ing); });
  pb.querySelectorAll("[data-prep]").forEach(b => b.onclick = () => { $("#pBody").innerHTML = prepDoc(b.dataset.prep); $("#pKind").textContent = "Preparación"; $("#pBack").hidden = false; S.level = 3; bindPanel(); });
  const f = pb.querySelector("#toFicha"); if (f) f.onclick = () => { S.level = 3; openPanel(S.sel); };
}
document.addEventListener("keydown", e => { if (e.key === "Escape") { if (S.level === 3) { S.level = 2; openPanel(S.sel); } else if (S.sel) select(null); else if (S.com) setCom(null); } });

/* ---------- explorar: zoom progresivo, desplazamiento libre, vista inicial, pantalla completa ----------
   Rueda sola = la página sigue bajando. Ctrl/⌘ + rueda o pellizco = acercar.
   Arrastrar = recorrer. La vista inicial muestra el Atlas entero con aire alrededor. */
const escena = document.querySelector(".escena");
const PAD = 24;
let K0 = 1, T0 = d3.zoomIdentity;
function vistaInicial() {
  const W = escena.clientWidth, Hh = escena.clientHeight;
  if (W < 821) { const k = (Hh - PAD) / VH; return d3.zoomIdentity.translate(8, PAD / 2).scale(k); }    // celular: alto completo, se recorre de costado
  const TOPF = 44, BOT = 34, k = Math.min((W - PAD) / VW, (Hh - TOPF - BOT) / VH);
  return d3.zoomIdentity.translate((W - VW * k) / 2, TOPF + Math.max(0, (Hh - TOPF - BOT - VH * k) / 2)).scale(k);
}
const zoom = d3.zoom()
  .filter(e => e.type === "wheel" ? (e.ctrlKey || e.metaKey) : (!e.button && !(e.type === "dblclick")))
  .wheelDelta(e => -e.deltaY * (e.deltaMode === 1 ? .05 : e.deltaMode ? 1 : .002) * (e.ctrlKey ? 4 : 1))
  .on("zoom", e => { gAll.attr("transform", e.transform); nivel(e.transform.k); });
function nivel(k) { const p = Math.round(k / K0 * 100); $("#zNivel").textContent = p + "%"; $("#zOut").disabled = k <= K0 * .62; $("#zIn").disabled = k >= K0 * 4.9; }
function ajustar(anim) {
  T0 = vistaInicial(); K0 = T0.k;
  zoom.scaleExtent([K0 * .6, K0 * 5]).translateExtent([[-VW * .25, -VH * .25], [VW * 1.25, VH * 1.25]]).extent([[0, 0], [escena.clientWidth, escena.clientHeight]]);
  (anim ? svg.transition().duration(650).ease(d3.easeCubicInOut) : svg).call(zoom.transform, T0);
}
svg.call(zoom).on("dblclick.zoom", null);
ajustar(false);
$("#zIn").onclick = () => svg.transition().duration(450).call(zoom.scaleBy, 1.4);
$("#zOut").onclick = () => svg.transition().duration(450).call(zoom.scaleBy, 1 / 1.4);
$("#zReset").onclick = () => ajustar(true);
// doble clic sobre el fondo: acerca ahí; con Shift, aleja
svg.on("dblclick", e => { if (e.target.closest(".est,.fin,.ruta")) return; const p = d3.pointer(e, svg.node()); svg.transition().duration(500).call(zoom.scaleBy, e.shiftKey ? 1 / 1.6 : 1.6, p); });
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => ajustar(false), 150); });
// pantalla completa: oculta la navegación general; si el navegador no deja, se simula
const ax = $("#atlasx");
function enFull() { return document.fullscreenElement === ax || document.body.classList.contains("fs"); }
function marcarFull() { const on = enFull(); $("#zFull").querySelector(".txtb").textContent = on ? "Salir" : "Pantalla completa"; $("#zFull").setAttribute("aria-label", on ? "Salir de pantalla completa" : "Pantalla completa"); requestAnimationFrame(() => ajustar(true)); }
$("#zFull").onclick = () => {
  if (enFull()) { if (document.fullscreenElement) document.exitFullscreen(); else { document.body.classList.remove("fs"); marcarFull(); } return; }
  if (ax.requestFullscreen) ax.requestFullscreen().catch(() => { document.body.classList.add("fs"); marcarFull(); });
  else { document.body.classList.add("fs"); marcarFull(); }
};
document.addEventListener("fullscreenchange", marcarFull);
document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("fs") && !S.sel) { document.body.classList.remove("fs"); marcarFull(); } });

/* ---------- movimiento leve: cartas en tránsito ----------
   Puntos que avanzan despacio sobre cada recorrido, siempre de la procedencia
   a la transformación: muestran la dirección del viaje. Se apagan con
   «reducir movimiento». */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce) {
  const gMove = gRoute.append("g").attr("class", "transito");
  const pathsArr = [...routeSel.nodes(), ...feedSel.nodes()];
  const dots = [];
  pathsArr.forEach(node => { const d = d3.select(node).datum(), L = node.getTotalLength(), feed = node.classList.contains("feed");
    const n = feed ? 1 : 2;
    for (let j = 0; j < n; j++) dots.push({ node, d, L, feed, ph: Math.random() + j / n, c: d3.select(node).attr("stroke"),
      el: gMove.append("circle").attr("r", feed ? 2.6 : 4).attr("fill", d3.color(d3.select(node).attr("stroke")).darker(.6)).attr("class", "carta").datum(d) }); });
  const v = 1 / 16000;   // una vuelta cada ~16 s
  let last = performance.now();
  d3.timer(now => {
    const dt = now - last; last = now;
    dots.forEach(o => { const lit = H ? H.has(o.d.r.ing) : S.sel ? S.sel === o.d.r.ing : true;
      o.ph = (o.ph + dt * v * (lit && (H || S.sel) ? 1.8 : 1)) % 1;
      const p = o.node.getPointAtLength(o.ph * o.L);
      o.el.attr("cx", p.x).attr("cy", p.y).attr("opacity", (lit && (!S.com || o.d.r.com.includes(S.com)) ? .9 : .06) * Math.sin(Math.PI * o.ph)); });
  });
}

/* ---------- la postal: la estampilla elegida crece y recibe sus matasellos ---------- */
const postal = $("#postal"), pcard = postal.querySelector(".pcard");
let postalFrom = null;
function sealSVG(s, k) {
  const R1 = 54, R2 = 41, id = "ps" + k + Math.random().toString(36).slice(2, 6);
  const fecha = s.prec !== "desconocida" ? fmtDate(s.d, s.h, s.prec) : "";
  const lugar = (s.lugar || "").replace(/^Desde /, "desde ");
  // matasellos dibujado (por ahora, Preexistente): el nombre va en el dibujo; adentro, el lugar y la fecha
  // Preexistente tiene su dibujo; los demás usan el mismo sello con su nombre alrededor
  const SP = window.SELLOS_POSTAL || {};
  let dib = SP[s.p];
  if (!dib && SP.anillo) {
    const nom = PROC[s.p].n.toUpperCase(), R = 41.6, C = 2 * Math.PI * R;
    const k = Math.max(2, Math.round(C / ((nom.length + 3) * 5.6)));
    const th = 150 * Math.PI / 180, x0 = Math.cos(th) * R, y0 = Math.sin(th) * R, pid = "pr" + k + Math.random().toString(36).slice(2, 7);
    dib = SP.anillo + `<path id="${pid}" fill="none" d="M${x0},${y0} A${R},${R} 0 1 1 ${-x0},${-y0} A${R},${R} 0 1 1 ${x0},${y0}"/>` +
      `<text class="sl"><textPath href="#${pid}" textLength="${(C - 4).toFixed(1)}" lengthAdjust="spacing">${Array(k).fill(nom).join("    ")}    </textPath></text>`;
  }
  if (dib) {
    // adentro: el lugar en líneas cortas (máx. 3) y la fecha
    const lug = lugar.replace(/^desde /i, ""), lin = [];
    lug.split(" ").forEach(w => { const L = lin[lin.length - 1]; if (L !== undefined && (L + " " + w).length <= 11) lin[lin.length - 1] = L + " " + w; else lin.push(w); });
    const max = fecha ? 2 : 3; if (lin.length > max) { lin.length = max; lin[max - 1] = lin[max - 1].replace(/,?$/, "…"); }
    if (fecha) lin.push(fecha);
    const fs = lin.length > 2 ? 6.6 : 7.6, lh = fs + 2.6, y0 = -(lin.length - 1) * lh / 2 + fs * .36;
    return `<svg viewBox="-62 -62 124 124" class="pm dib" style="--i:${k}">${dib}${lin.map((t, j) => `<text class="tc" text-anchor="middle" style="font-size:${fs}px" y="${(y0 + j * lh).toFixed(1)}">${esc(t)}</text>`).join("")}</svg>`;
  }
  return `<svg viewBox="-62 -62 124 124" class="pm" style="--i:${k}"><circle r="${R1}" class="c1"/><circle r="${R2}" class="c2"/>
   <path id="${id}t" d="M${-R1 + 7},0 A${R1 - 7},${R1 - 7} 0 0 1 ${R1 - 7},0" fill="none"/><path id="${id}b" d="M${-R1 + 2},0 A${R1 - 2},${R1 - 2} 0 0 0 ${R1 - 2},0" fill="none"/>
   <text class="t1"><textPath href="#${id}t" startOffset="50%" text-anchor="middle">${esc(PROC[s.p].n)}</textPath></text>
   <text class="t2" dy="-1"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">${esc(lugar.length > 26 ? lugar.slice(0, 25) + "…" : lugar)}</textPath></text>
   <text class="t3" text-anchor="middle" y="${fecha.length > 9 ? 4 : 6}">${esc(fecha || "·")}</text></svg>`;
}
const SPOTS = [[80, 4], [26, 12], [6, 52], [24, 92]];   // arriba y a la izquierda: lo que no tapa la postal
function showPostal(r) {
  const i = r.i;
  postal.querySelector(".f").src = `img/est2/${i.stamp}.webp`;
  postal.querySelector(".f").alt = `Estampilla ${i.num}, ${i.n}`;
  postal.querySelector(".cancel").innerHTML = `<svg class="ondas" viewBox="0 0 160 60" style="left:${SPOTS[0][0] + 14}%;top:${SPOTS[0][1] - 2}%">${[0, 1, 2, 3].map(j => `<path d="M0,${8 + j * 13} q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0"/>`).join("")}</svg>` +
    r.pasos.map((s, k) => `<div class="pmw" style="left:${SPOTS[k][0]}%;top:${SPOTS[k][1]}%;--r:${[-14, 9, -6, 12][k]}deg">${sealSVG(s, k)}</div>`).join("");
  postal.querySelector(".pcap").innerHTML = `<span>${esc(r.procedencia.n)}</span> → <span>Argentina</span> → <span>${r.final.map(f => esc(f.n)).join(" · ")}</span>`;
  postal.hidden = false; postal.classList.remove("in");
  // FLIP: parte desde la estampilla del lienzo
  const node = stSel.filter(d => d === r).select("image").node(), a = node.getBoundingClientRect(), b = pcard.getBoundingClientRect();
  postalFrom = { x: a.left - b.left, y: a.top - b.top, s: a.width / b.width };
  pcard.style.transition = "none";
  pcard.style.transform = `translate(${postalFrom.x}px,${postalFrom.y}px) scale(${postalFrom.s})`;
  pcard.getBoundingClientRect();
  pcard.style.transition = "";
  requestAnimationFrame(() => { pcard.style.transform = ""; postal.classList.add("in"); });
}
function hidePostal() {
  if (postal.hidden) return;
  postal.classList.remove("in");
  if (postalFrom) pcard.style.transform = `translate(${postalFrom.x}px,${postalFrom.y}px) scale(${postalFrom.s})`;
  setTimeout(() => { postal.hidden = true; pcard.style.transform = ""; }, 650);
}
postal.querySelector(".px").onclick = () => select(null);

let GEO = null;
async function loadGeo() { if (GEO) return GEO; const [w, r] = await Promise.all([fetch("geo-mundo.json").then(r => r.json()), fetch("geo-region.json").then(r => r.json())]); GEO = { land: topojson.feature(w, w.objects.land), region: r }; return GEO; }
function dossier(id) {
  const i = IB.get(id), evs = EV.filter(e => e.ing === id).sort((a, b) => (yearOf(a) ?? 9999) - (yearOf(b) ?? 9999));
  const sub = REL.filter(r => r.r === "R03" && (r.a === id || r.b === id)), prodR = REL.filter(r => r.r === "R04" && r.ing === id), imp = REL.filter(r => r.r === "R09" && r.ing === id);
  const v = x => x == null || x === "" ? `<span class="sd">${SD}</span>` : esc(x);
  const blk = (o, label) => o ? `${esc(o.texto)}${o.t?.length ? ` <span class="sd">(${o.t.map(t => TER[t].n).join(", ")})</span>` : ""}${o.estado ? ` <span class="st-${o.estado}">· ${stName[o.estado]}</span>` : ""}${srcLinks(o.src)}` : `<span class="sd">${SD}</span>`;
  let h = "";
  if (i.stamp) h += `<div class="stampbox"><img src="img/est2/${i.stamp}.webp" alt="Estampilla ${i.num}, ${esc(i.n)}"></div>`;
  else if (i.rol === "estampilla") h += `<div class="plain">Estampilla ${i.num}<br>dibujo pendiente</div>`;
  h += `<span class="k">${i.rol === "estampilla" ? "Estampilla " + i.num : "Ingrediente sustituto"} · ${i.cat}</span><h2>${esc(i.n)}</h2>${i.sci ? `<div class="sci">${esc(i.sci)}${SCI_DOC.has(id) ? "" : " · nomenclatura botánica estándar, sin fuente cargada"}</div>` : ""}`;
  if (i.estado === "pend") h += `<p><span class="badge st-pend">Registro pendiente</span></p>`;
  h += `<div class="sec"><h4>Identificación</h4><dl class="kv"><dt>Otras denominaciones</dt><dd>${i.otras ? esc(i.otras.join(" · ")) : `<span class="sd">${SD}</span>`}</dd><dt>Comunidades</dt><dd>${i.com.map(c => `<span class="chipl">${COM[c].nombre}</span>`).join("")}</dd><dt>Modalidad</dt><dd>${v(i.mod)}</dd><dt>Origen botánico</dt><dd>${blk(i.origenBot)}</dd><dt>Incorporación cultural</dt><dd>${blk(i.incorporacion)}</dd><dt>Llegada a la Argentina</dt><dd>${i.llegada ? `${fmtDate(i.llegada.d, i.llegada.h, i.llegada.p)} · ${esc(i.llegada.texto)}${srcLinks(i.llegada.src)}` : `<span class="sd">${SD}</span>`}</dd><dt>¿Ligada a una migración?</dt><dd>${v(i.migracion)}</dd></dl></div>`;
  // trayectoria histórica: microcronología
  h += `<div class="sec"><h4>Trayectoria histórica <button data-goview="crono">ver en la cronología</button></h4>${microTime(evs)}${evs.map(e => `<div class="item"><span class="k">${fmtDate(e.d, e.h, e.p, e.fecha)} · ${e.tipo} · ${TER[e.t]?.n || ""}</span>${esc(e.texto)}${e.nota ? ` <i class="sd">${esc(e.nota)}</i>` : ""} <span class="st-${e.estado}">${e.estado !== "doc" ? "· " + stName[e.estado] : ""}</span>${srcLinks(e.src)}</div>`).join("") || `<p class="sd">${SD}</p>`}</div>`;
  // trayectoria geográfica: micromapa
  h += `<div class="sec"><h4>Trayectoria geográfica <button data-goview="geo" data-scale="mundo">ver en el mapa</button></h4>${microMap(i)}</div>`;
  h += `<div class="sec"><h4>Transformaciones <button data-goview="sust">ver sustituciones</button></h4>${sub.map(r => `<div class="item"><span class="k">${RELDEF.R03.n} · ${stName[r.st]}</span>${r.a === id ? `Reemplazado por <button class="lnk" data-ing="${r.b}">${esc(nameOf(r.b))}</button>` : `Reemplazó a <button class="lnk" data-ing="${r.a}">${esc(nameOf(r.a))}</button>`}${r.prep ? ` en ${esc(nameOf(r.prep))}` : ""} · causa: ${r.causa || "sin documentar"}${srcLinks(r.src)}</div>`).join("")}${prodR.map(r => `<div class="item"><span class="k">${RELDEF.R04.n}</span>${esc(TER[r.b].n)} · ${fmtDate(r.d, r.h, r.p)} · ${esc(r.texto)}${srcLinks(r.src)}</div>`).join("")}${i.prep.filter(p => PREP[p].adapt).map(p => `<div class="item"><span class="k">${RELDEF.R08.n}</span><button class="lnk" data-prep="${p}">${esc(PREP[p].n)}</button>${PREP[p].nota ? " · " + esc(PREP[p].nota) : ""}</div>`).join("") || (sub.length || prodR.length ? "" : `<p class="sd">${SD}</p>`)}</div>`;
  const tecs = tecOfIng(i), rel = MAIN.filter(o => o.id !== id && o.prep.some(p => i.prep.includes(p)));
  h += `<div class="sec"><h4>Relaciones gastronómicas <button data-goview="saberes">ver saberes</button></h4><dl class="kv"><dt>Preparaciones</dt><dd>${i.prep.map(p => `<button class="chipl" data-prep="${p}">${esc(PREP[p].n)}</button>`).join("") || `<span class="sd">${SD}</span>`}</dd><dt>Técnicas</dt><dd>${tecs.map(t => `<button class="chipl" data-goview="saberes" data-tec="${t}">${esc(TEC[t])}</button>`).join("") || `<span class="sd">${SD}</span>`}</dd><dt>Ingredientes vinculados</dt><dd>${rel.map(o => `<button class="chipl" data-ing="${o.id}">${esc(o.n)}</button>`).join("") || `<span class="sd">${SD}</span>`}</dd></dl></div>`;
  h += `<div class="sec"><h4>Situación actual</h4><dl class="kv"><dt>Producción local</dt><dd>${v(i.prodLocal)}${(i.regiones || []).length ? ` <span class="sd">(${i.regiones.map(t => TER[t].n).join(", ")})</span>` : ""}</dd><dt>Importación</dt><dd>${i.importacion ? "Sí, documentada" + imp.map(r => " · " + esc(r.texto)).join("") : `<span class="sd">${SD}</span>`}</dd><dt>Disponibilidad</dt><dd>${v(i.disponibilidad)}</dd><dt>¿Existía antes en la Argentina?</dt><dd>${v(i.preexistente)}</dd></dl></div>`;
  const all = [...new Set([...(i.src || []), ...evs.flatMap(e => e.src), ...sub.flatMap(r => r.src || [])])].filter(s => SRC[s]);
  h += `<div class="sec"><h4>Fuentes (${all.length})</h4>${all.map(s => `<div class="item"><span class="k">${s} · ${esc(SRC[s].k)}${yearSrc(s) ? " · " + yearSrc(s) : ""}</span><a class="lnk" href="${esc(SRC[s].u)}" target="_blank" rel="noopener">${esc(SRC[s].t)}</a><br><span class="sd">Respalda: ${respalda(s, id)}</span></div>`).join("") || `<p class="sd">Sin fuentes cargadas.</p>`}</div>`;
  return h;
}
function respalda(s, id) { const r = []; EV.filter(e => e.ing === id && e.src.includes(s)).forEach(e => r.push(e.tipo)); REL.filter(x => x.ing === id && (x.src || []).includes(s) && x.r !== "R02").forEach(x => r.push(RELDEF[x.r].n.toLowerCase())); const i = IB.get(id); ["origenBot", "incorporacion", "llegada"].forEach(k => i[k]?.src?.includes(s) && r.push({ origenBot: "origen botánico", incorporacion: "incorporación cultural", llegada: "llegada" }[k])); return [...new Set(r)].join(", ") || "datos generales del registro"; }
function microTime(evs) {
  const d = evs.filter(e => e.p !== "desconocida" && yearOf(e) != null); if (!d.length) return `<p class="sd">Ningún acontecimiento fechado.</p>`;
  const w = 390, h = 46, a = Math.min(1850, d3.min(d, e => e.d ?? e.h)), x = d3.scaleLinear([a, YMAX], [10, w - 10]);
  const marks = d.map(e => { const xa = x(e.d ?? e.h), xb = x(e.h ?? e.d); const c = COM[e.com || IB.get(e.ing).com[0]].color; return e.p === "intervalo" ? `<line x1="${xa}" x2="${Math.max(xb, xa + 2)}" y1="20" y2="20" stroke="${c}" stroke-width="6" opacity=".8"><title>${esc(e.texto)}</title></line>` : e.p === "exacta" ? `<circle cx="${xa}" cy="20" r="4.5" fill="${c}" stroke="#49332F"><title>${esc(e.texto)}</title></circle>` : `<rect x="${xa - 4}" y="16" width="8" height="8" fill="${c}"><title>${esc(e.texto)}</title></rect>`; }).join("");
  const ticks = x.ticks(5).map(t => `<text x="${x(t)}" y="42" font-size="8.5" text-anchor="middle" fill="#8C8478">${t}</text><line x1="${x(t)}" x2="${x(t)}" y1="28" y2="31" stroke="#49332F"/>`).join("");
  return `<svg class="mini" viewBox="0 0 ${w} ${h}"><line x1="10" x2="${w - 10}" y1="30" y2="30" stroke="#49332F" stroke-width=".6"/>${ticks}${marks}</svg><p class="sd" style="font-size:10.5px">${d.length} de ${evs.length} acontecimientos tienen fecha; el resto figura abajo como «fecha sin documentar».</p>`;
}
function microMap(i) {
  if (!GEO) { loadGeo().then(() => { if (S.focus?.id === i.id) { $("#pBody").querySelector(".mmap") && ($("#pBody").querySelector(".mmap").outerHTML = microMap(i)); } }); return `<div class="mmap sd">cargando mapa…</div>`; }
  const w = 390, h = 200, proj = d3.geoEqualEarth().fitExtent([[4, 4], [w - 4, h - 4]], { type: "Sphere" }), path = d3.geoPath(proj);
  const pts = [], P = (t, k) => { if (TER[t]) pts.push([t, k]); };
  (i.origenBot?.t || []).forEach(t => P(t, "o")); (i.incorporacion?.t || []).forEach(t => P(t, "c")); (i.regiones || []).forEach(t => P(t, "p")); EV.filter(e => e.ing === i.id && e.t).forEach(e => P(e.t, "e"));
  const routes = REL.filter(r => r.r === "R01" && r.ing === i.id);
  const c = COM[i.com[0]]?.color || "#49332F";
  const s = `<svg class="mini mmap" viewBox="0 0 ${w} ${h}"><path d="${path(GEO.land)}" fill="#EFE8DA" stroke="#C9BFAE" stroke-width=".4"/>${routes.map(r => `<path d="${path({ type: "LineString", coordinates: [TER[r.a].ll, TER[r.b].ll] })}" fill="none" stroke="${c}" stroke-width="1.6"/>`).join("")}${[...new Map(pts.map(p => [p[0] + p[1], p])).values()].map(([t, k]) => { const [x, y] = proj(TER[t].ll); return k === "o" ? `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#49332F" stroke-dasharray="1.5 1.5"><title>Origen: ${esc(TER[t].n)}</title></circle>` : k === "c" ? `<circle cx="${x}" cy="${y}" r="4" fill="${c}"><title>Incorporación: ${esc(TER[t].n)}</title></circle>` : `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" fill="#49332F"><title>${k === "p" ? "Producción" : "Acontecimiento"}: ${esc(TER[t].n)}</title></rect>`; }).join("")}</svg>`;
  const names = [...new Set(pts.map(p => TER[p[0]].n))];
  return s + `<p class="sd" style="font-size:10.5px">${names.length ? "Territorios: " + names.join(", ") : SD} · círculo punteado: origen · punto: incorporación · cuadrado: producción o acontecimiento${routes.length ? " · línea: circulación documentada" : ""}</p>`;
}
function prepDoc(id) {
  const p = PREP[id], adapt = REL.filter(r => r.r === "R08" && r.prep === id), sub = REL.filter(r => r.r === "R03" && r.prep === id);
  return `<span class="k">Preparación · comunidad ${p.com.map(c => COM[c].nombre.toLowerCase()).join(", ")}</span><h2>${esc(p.n)}</h2>${p.estado === "pend" ? `<p><span class="badge st-pend">Registro pendiente</span></p>` : ""}${p.nota ? `<p style="font-size:12.5px;margin-top:6px">${esc(p.nota)}</p>` : ""}
  <div class="sec"><h4>Ingredientes</h4><dl class="kv"><dt>Originales documentados</dt><dd>${(p.ing || []).map(i => `<button class="chipl" data-ing="${i}">${esc(nameOf(i))}</button>`).join("") || `<span class="sd">${SD}</span>`}</dd><dt>Usados en la Argentina</dt><dd>${(p.ingArg || []).map(i => `<button class="chipl" data-ing="${i}">${esc(nameOf(i))}</button>`).join("") || `<span class="sd">Los mismos (sin cambio registrado)</span>`}</dd></dl></div>
  <div class="sec"><h4>Sustituciones</h4>${sub.map(r => `<div class="item">${esc(nameOf(r.a))} → ${esc(nameOf(r.b))} · causa: ${r.causa || "sin documentar"} <span class="st-${r.st}">${r.st !== "doc" ? "· " + stName[r.st] : ""}</span>${srcLinks(r.src)}</div>`).join("") || `<p class="sd">Ninguna registrada.</p>`}</div>
  <div class="sec"><h4>Técnicas <button data-goview="saberes">ver saberes</button></h4>${(p.tec || []).map(([t, st]) => `<div class="item"><button class="lnk" data-goview="saberes" data-tec="${t}">${esc(TEC[t])}</button> <span class="sd">· ${st === "doc" ? "descripta por la fuente" : "clasificación del Atlas"}</span></div>`).join("") || `<p class="sd">${SD}</p>`}</div>
  <div class="sec"><h4>Adaptación en la Argentina</h4>${adapt.map(r => `<div class="item">${esc(r.texto)}${srcLinks(r.src)}</div>`).join("") || `<p class="sd">Ninguna registrada.</p>`}</div>
  <div class="sec"><h4>Fuentes</h4>${p.src.filter(s => SRC[s]).map(s => `<div class="item"><span class="k">${s}</span><a class="lnk" href="${esc(SRC[s].u)}" target="_blank" rel="noopener">${esc(SRC[s].t)}</a></div>`).join("") || `<p class="sd">Sin fuentes cargadas.</p>`}</div>`;
}
function relDoc(id) {
  const r = REL.find(x => x.id === id); if (!r) return "";
  return `<span class="k">${r.r} · ${RELDEF[r.r].n}</span><h2>${esc(nameOf(r.a))}${r.a !== r.b ? " → " + esc(nameOf(r.b)) : ""}</h2><p style="font-size:12.5px;margin:8px 0">${esc(r.texto)}</p><dl class="kv"><dt>Estado</dt><dd class="st-${r.st}">${stName[r.st]}</dd>${r.causa !== undefined ? `<dt>Causa</dt><dd>${r.causa || `<span class="sd">${SD}</span>`}</dd>` : ""}${r.prep ? `<dt>Preparación</dt><dd><button class="lnk" data-prep="${r.prep}">${esc(nameOf(r.prep))}</button></dd>` : ""}${r.com ? `<dt>Comunidad</dt><dd>${COM[r.com].nombre}</dd>` : ""}${r.d != null || r.h != null ? `<dt>Período</dt><dd>${fmtDate(r.d, r.h, r.p)}</dd>` : ""}<dt>Definición</dt><dd>${RELDEF[r.r].d}</dd></dl>
  <div class="sec"><h4>Rastrear</h4>${[r.ing, r.ing2].filter(Boolean).map(i => `<button class="chipl" data-ing="${i}">${esc(nameOf(i))}</button>`).join("")}${r.r === "R03" ? `<button class="chipl" data-goview="sust">ver en sustituciones</button>` : ""}</div>
  <div class="sec"><h4>Fuentes</h4>${(r.src || []).filter(s => SRC[s]).map(s => `<div class="item"><span class="k">${s}</span><a class="lnk" href="${esc(SRC[s].u)}" target="_blank" rel="noopener">${esc(SRC[s].t)}</a></div>`).join("") || `<p class="sd">Sin fuente: ${r.r === "R06" || r.r === "R05" ? "relación calculada a partir de los registros." : "no es una conexión confirmada."}</p>`}</div>`;
}


paint();
})();
