/* =============================================================================
   ATLAS · TODOS A LA MESA — RECORRIDOS MIGRATORIOS DE LOS INGREDIENTES
   Capa que se suma a la base (atlas-data.js) sin borrarla.
   Pregunta: ¿qué sucede con los ingredientes cuando las comunidades que los
   utilizan migran a un nuevo territorio?
   Solo entran ingredientes con una transformación documentada en la Argentina.
   Reglas:
   · procedencia = dónde se usaba en la cocina de la comunidad (cultural), no el
     origen botánico (que sigue en la ficha).
   · cada paso lleva su fuente; si la fuente no atribuye el cambio a la
     comunidad, el texto no lo hace.
   · null = sin documentación disponible.
   Procesos: imp (importado) · pro (producido localmente) · sus (sustituido) ·
             pre (preexistente) · exp (expansión productiva)
   ========================================================================== */
(() => {
const T = window.TALM;

/* fuentes nuevas (se agregan a las existentes) */
Object.assign(T.fuentes, {
  N40: { t: "RIVAR 10 (30), USACH (2024): Los avatares de la olivicultura argentina en la región cuyana", u: "https://revistas.usach.cl/ojs/index.php/rivar/article/view/5750/26004742", k: "Artículo académico" },
  N41: { t: "P. Castillo, CIEA-UBA: El complejo olivícola argentino. Principales tendencias para el aceite de oliva y aceituna de mesa", u: "https://www.ciea.com.ar/web/wp-content/uploads/2016/11/Doc9_7.pdf", k: "Documento académico" },
  N42: { t: "F. Rodríguez Vázquez y P. Barrio (2018): Diversificación agroproductiva en Mendoza. El tomate fresco y procesado en la década de 1930. Región y Sociedad 73", u: "https://www.redalyc.org/journal/102/10256031009/10256031009.pdf", k: "Artículo académico" },
  N43: { t: "H. Atencio et al. (2019): Conservación ex situ de variedades de papas nativas. Caso ‘Collareja’ del noroeste de la Argentina. RIA 45 (2), INTA", u: "https://www.redalyc.org/journal/864/86460707010/86460707010.pdf", k: "Artículo académico" }
});

T.procesos = {
  pre: { n: "Preexistente", d: "El ingrediente ya existía o se cultivaba en la Argentina." },
  imp: { n: "Importado", d: "Se importó para responder a una demanda gastronómica." },
  exp: { n: "Expansión productiva", d: "Ya se producía, y su producción se amplió." },
  pro: { n: "Producido localmente", d: "Empezó a cultivarse o elaborarse en la Argentina." },
  sus: { n: "Sustituido", d: "Al no estar disponible, se reemplazó por otro ingrediente." }
};

T.recorridos = [
  { ing: "I-TOMATE", com: ["ita"],
    procedencia: { n: "Italia", texto: "Se volvió popular en la cocina mediterránea a comienzos del siglo XIX", src: ["S16", "S17"] },
    uso: { texto: "Base del tuco y de las salsas de la cocina italiana", src: ["S21"] },
    situacion: null,
    pasos: [
      { p: "imp", d: 1870, h: 1930, prec: "intervalo", lugar: "Desde Italia", texto: "La demanda de los inmigrantes italianos sostiene la importación de tomate en lata y extractos; el pico de importación de pasta de tomate se registra hacia 1930.", src: ["S18", "N42"] },
      { p: "pro", d: 1933, h: 1935, prec: "intervalo", lugar: "Mendoza", texto: "Fábricas mendocinas empiezan a elaborar conservas de tomate y reemplazan parte de lo importado; entre los empresarios hay firmas de origen italiano.", src: ["N42"] }
    ],
    final: [{ n: "Conserva de tomate local", sub: "Mendoza · década de 1930" }] },

  { ing: "I-ACEITE", com: ["ita"],
    procedencia: { n: "Italia", texto: "Producto de la cocina mediterránea, importado desde Italia", src: ["S19", "N40"] },
    uso: { texto: "Base de la cocina mediterránea", src: ["N40"] },
    situacion: { texto: "El olivo llegó en la colonia; un olivar sobrevivió en La Rioja y desde allí resurgió el cultivo", src: ["N41"] },
    pasos: [
      { p: "pre", d: null, h: null, prec: "desconocida", lugar: "La Rioja", texto: "El olivo ya se cultivaba en el país desde la época colonial.", src: ["N41"] },
      { p: "imp", d: 1905, h: 1915, prec: "intervalo", lugar: "Desde Italia y España", texto: "La demanda creciente de inmigrantes españoles e italianos se cubre con importaciones; hacia 1910 la Argentina es la principal compradora de aceite de oliva italiano.", src: ["S19", "N41"] },
      { p: "exp", d: 1932, h: 1932, prec: "anio", lugar: "Cuyo, Buenos Aires y Entre Ríos", texto: "Ante la escasez de aceite importado, la Ley 11.643 de Fomento del Olivo impulsa la expansión del cultivo.", src: ["N41"] }
    ],
    final: [{ n: "Expansión del olivar", sub: "Cuyo, Buenos Aires y Entre Ríos · 1932" }] },

  { ing: "I-ALCAUCIL", com: ["ita"],
    procedencia: { n: "Sur de Italia", texto: "Cocina del sur de Italia (Calabria)", src: ["S04"] },
    uso: null, situacion: null,
    pasos: [
      { p: "pro", d: 1940, h: 1960, prec: "intervalo", lugar: "La Plata", texto: "Inmigrantes italianos inician el cultivo en el cinturón hortícola de La Plata (otra fuente lo ubica a fines del siglo XIX).", src: ["S01", "S03", "S05"] }
    ],
    final: [{ n: "Alcauciles Platenses", sub: "Indicación Geográfica · 2016", src: ["S06"] }] },

  { ing: "I-TRIGO", com: ["ita"],
    procedencia: { n: "Nápoles y Génova", texto: "Pasta seca de Nápoles y Génova", src: ["N01"] },
    uso: { texto: "Pasta seca", src: ["N01"] },
    situacion: null,
    pasos: [
      { p: "imp", d: null, h: 1899, prec: "intervalo", lugar: "Desde Nápoles y Génova", texto: "La pasta seca llegaba importada.", src: ["N01"] },
      { p: "pro", d: 1870, h: 1899, prec: "intervalo", lugar: "Buenos Aires y Rosario", texto: "Inmigrantes italianos abren fábricas de pasta.", src: ["N01"] }
    ],
    final: [{ n: "Pasta de fábrica local", sub: "Semolín de trigo candeal argentino", src: ["N02"] }] },

  { ing: "I-PROVOLONE", com: ["ita"],
    procedencia: { n: "Sur de Italia", texto: "Queso del sur de Italia", src: ["S33"] },
    uso: null, situacion: null,
    pasos: [
      { p: "pro", d: 1940, h: 1940, prec: "anio", lugar: "Arroyo Algodón, Córdoba", texto: "Un queso de tipo provolone se elabora para la parrilla: nace la provoleta, creada por un inmigrante italiano.", src: ["S33"] }
    ],
    final: [{ n: "Provoleta", sub: "Arroyo Algodón · 1940" }] },

  { ing: "I-PARM", com: ["ita"],
    procedencia: { n: "Norte de Italia", texto: "Queso del norte de Italia", src: ["S32"] },
    uso: null, situacion: null,
    pasos: [
      { p: "sus", d: null, h: null, prec: "desconocida", lugar: "Argentina", texto: "Su lugar lo ocupa el Reggianito, queso de pasta dura creado en el país por inmigrantes italianos. La fuente no documenta la causa.", src: ["S32"] }
    ],
    final: [{ n: "Reggianito", sub: "Queso de pasta dura argentino" }] },

  { ing: "I-CARPA", com: ["jud"],
    procedencia: { n: "Europa central y oriental", texto: "Pescado tradicional del guefilte asquenazí", src: ["S09"] },
    uso: { texto: "Guefilte fish", src: ["S09"] },
    situacion: { texto: "Casi no se comercializa fresca en la Argentina", src: ["S10", "S11"] },
    pasos: [
      { p: "sus", d: 2007, h: 2007, prec: "anio", lugar: "Buenos Aires", texto: "El guefilte porteño se prepara con pescados de río y de mar disponibles en lugar de carpa (registro de 2007).", src: ["S07", "S08"] }
    ],
    final: [{ n: "Boga", sub: "pescado de río" }, { n: "Dorado", sub: "pescado de río" }, { n: "Trucha", sub: "" }, { n: "Merluza", sub: "pescado de mar" }] },

  { ing: "I-PAPA", com: ["jud"],
    procedencia: { n: "Europa oriental", texto: "Lugar central en la cocina asquenazí", src: ["N08", "N09"] },
    uso: { texto: "Knishes y varenikes", src: ["N07", "N08"] },
    situacion: { texto: "La papa andina se cultiva desde hace milenios en el noroeste argentino", src: ["N43"] },
    pasos: [
      { p: "pre", d: null, h: null, prec: "desconocida", lugar: "Noroeste argentino", texto: "Ingrediente ya disponible: permitió mantener las preparaciones tradicionales.", src: ["N43"] }
    ],
    final: [{ n: "Knishes en la calle", sub: "Barrios judíos de Buenos Aires · 1889–1914", src: ["N07"] }] },

  { ing: "I-CORDERO", com: ["arm"],
    procedencia: { n: "Anatolia", texto: "Carne del lehmeyun, el mante y la bastermá", src: ["S12", "S13"] },
    uso: { texto: "Lehmeyun, mante y bastermá", src: ["S12", "S13"] },
    situacion: { texto: "En Buenos Aires no se conseguían los mismos corderos", src: ["S12"] },
    pasos: [
      { p: "sus", d: null, h: null, prec: "desconocida", lugar: "Buenos Aires", texto: "Se cambia por carne vacuna, cuidando la grasa para mantener la jugosidad.", src: ["S12", "S13"] }
    ],
    final: [{ n: "Carne vacuna", sub: "Lehmeyun · mante · bastermá" }] },

  { ing: "I-BULGUR", com: ["arm"],
    procedencia: { n: "Anatolia y Medio Oriente", texto: "Trigo partido y precocido, base de la cocina armenia", src: ["N12"] },
    uso: { texto: "Keppe y tabule", src: ["N12"] },
    situacion: null,
    pasos: [
      { p: "pro", d: 1992, h: 1992, prec: "anio", lugar: "Córdoba", texto: "Molinos Sytari empieza a producirlo para las comunidades árabe, griega y armenia.", src: ["N11"] }
    ],
    final: [{ n: "Bulgur cordobés", sub: "Molinos Sytari · 1992" }] },

  { ing: "I-HAKUSAI", com: ["cor"],
    procedencia: { n: "Corea", texto: "Base del kimchi más popular", src: ["S23"] },
    uso: { texto: "Kimchi", src: ["S23"] },
    situacion: null,
    pasos: [
      { p: "pro", d: null, h: null, prec: "desconocida", lugar: "Cinturones hortícolas", texto: "Se cultiva a pequeña escala. La fuente no atribuye el cultivo a la comunidad coreana.", src: ["S25", "S26"] }
    ],
    final: [{ n: "Hakusai de cinturón verde", sub: "pequeña escala" }] },

  { ing: "I-GOCHU", com: ["cor"],
    procedencia: { n: "Corea", texto: "Ají en escamas esencial para el kimchi", src: ["S27"] },
    uso: { texto: "Kimchi y gochujang", src: ["S27"] },
    situacion: { texto: "No se producía en el país: dependía de la importación", src: ["S27"] },
    pasos: [
      { p: "imp", d: null, h: 2025, prec: "intervalo", lugar: "Desde Corea", texto: "Se conseguía solo importado.", src: ["S27"] },
      { p: "pro", d: 2025, h: 2025, prec: "anio", lugar: "Salta", texto: "Con semilla traída de Corea, los emprendedores del restaurante Una Canción Coreana cultivan el primer gochugaru argentino (marca Picor).", src: ["S27", "S28"] }
    ],
    final: [{ n: "Gochugaru salteño", sub: "Salta · 2025" }] }
];

/* ingredientes del Atlas anterior que quedan fuera: sin una transformación documentada en la Argentina */
T.fueraDelAtlas = ["I-REMOLACHA", "I-RABANO", "I-AMAPOLA", "I-PEPINO", "I-FENOGRECO", "I-PARRA", "I-AJIALEPO", "I-YOGUR", "I-ARROZ", "I-SOJA", "I-SESAMO", "I-AJO"];
})();
