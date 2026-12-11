/* =============================================================================
   ATLAS · TODOS A LA MESA — CAPA DE DATOS
   Base relacional separada de la visualización. Todas las vistas leen de acá.
   Reglas:
   · Nada se completa de memoria: si no hay fuente, el campo queda en null y la
     interfaz muestra «Sin documentación disponible».
   · Origen botánico ≠ incorporación cultural ≠ llegada a la Argentina.
   · Fechas: {d: desde, h: hasta, p: precisión}
       p = "exacta" (día/mes/año) · "anio" (año documentado) · "intervalo" (aproximado) · "desconocida"
   · estado de cada registro: "doc" confirmado por la fuente · "parcial" la fuente
     respalda una parte o es divulgativa · "pend" pregunta abierta, NO es un hecho.
   Para ampliar: sumar registros con el mismo formato; las vistas se recalculan solas.
   ========================================================================== */
window.TALM = {

meta: {
  universo: "Universo de investigación del Atlas: 24 ingredientes con estampilla y los ingredientes sustitutos que aparecen en sus registros. Los resultados describen esta muestra, no la totalidad de cada gastronomía.",
  actualizado: "2026-11"
},

/* ---------------------------------------------------------------- comunidades */
comunidades: {
  ita: { nombre: "Italiana", color: "#E2682D",
    procedencia: [
      { t: "T-ITN", texto: "Noroeste de Italia: mayoría de los arribos entre 1880 y 1884", src: ["S39"] },
      { t: "T-ITS", texto: "Sur de Italia: mayoría de los arribos hacia 1910–1914", src: ["S39"] } ],
    periodos: [
      { d: 1880, h: 1884, p: "intervalo", texto: "Mayoría de arribos desde el noroeste de Italia", src: ["S39"] },
      { d: 1910, h: 1914, p: "intervalo", texto: "Mayoría de arribos desde el sur de Italia", src: ["S39"] } ],
    asentamiento: [] },
  jud: { nombre: "Judía", color: "#9B882A",
    procedencia: [
      { t: "T-EUOR", texto: "Asquenazíes de Europa central y oriental", src: ["S37", "S38"] },
      { t: "T-ALEPO", texto: "Judíos de Alepo (Siria)", src: ["S45"] },
      { t: null, texto: "Sefaradíes: región de procedencia sin documentar en el Atlas", src: ["S37"] } ],
    periodos: [
      { d: 1889, h: 1914, p: "intervalo", texto: "Inmigración asquenazí (período citado en las fuentes de cocina)", src: ["N07", "N09"] },
      { d: 1904, h: 1924, p: "intervalo", texto: "Llegada de judíos de Alepo a Once y Flores", src: ["S45"] } ],
    asentamiento: ["T-ONCE", "T-FLORES"] },
  arm: { nombre: "Armenia", color: "#FAC748",
    procedencia: [
      { t: "T-ANAT", texto: "Anatolia (Kayseri, entre otras)", src: ["S12", "S40"] },
      { t: "T-ALEPO", texto: "Paso por Alepo de armenios deportados de Anatolia", src: ["S46"] },
      { t: "T-EGIPTO", texto: "Familias armenias de Egipto", src: ["S12"] },
      { t: "T-GRECIA", texto: "Familias armenias de Grecia", src: ["S12"] } ],
    periodos: [
      { d: 1909, h: null, p: "anio", texto: "Primeros arribos tras las masacres de Adana", src: ["S40", "S41"] },
      { d: 1915, h: null, p: "anio", texto: "Refugiados después del genocidio iniciado en 1915", src: ["S40", "S41"] } ],
    asentamiento: ["T-PALERMO"] },
  cor: { nombre: "Coreana", color: "#8DA7BE",
    procedencia: [ { t: "T-COREA", texto: "Corea del Sur", src: ["S42"] } ],
    periodos: [ { d: 1965, h: null, p: "anio", texto: "Primer contingente oficial", src: ["S42", "S30"] } ],
    asentamiento: ["T-BAJOFLORES"] }
},

/* ---------------------------------------------------------------- territorios
   fn: origen · circulacion · produccion · asentamiento · consumo */
territorios: {
  "T-AMER":      { n: "Mesoamérica y Andes", pais: null, region: "América", ll: [-80, 0], esc: "mundo", fn: ["origen"], area: true },
  "T-MED":       { n: "Mediterráneo", region: "Europa · Asia · África", ll: [15, 38], esc: "mundo", fn: ["origen"], area: true },
  "T-EUROPA":    { n: "Europa", region: "Europa", ll: [5, 47], esc: "mundo", fn: ["circulacion"], area: true },
  "T-ITALIA":    { n: "Italia", pais: "Italia", ll: [12.5, 42.5], esc: "mundo", fn: ["origen", "circulacion"] },
  "T-ITN":       { n: "Italia del norte", pais: "Italia", region: "Liguria · Piamonte", ll: [8.5, 44.8], esc: "mundo", fn: ["origen"] },
  "T-ITS":       { n: "Italia del sur", pais: "Italia", region: "Calabria · Campania", ll: [15.8, 39.5], esc: "mundo", fn: ["origen"] },
  "T-NAPOLES":   { n: "Nápoles", pais: "Italia", localidad: "Nápoles", ll: [14.27, 40.85], esc: "mundo", fn: ["circulacion"] },
  "T-GENOVA":    { n: "Génova", pais: "Italia", localidad: "Génova", ll: [8.93, 44.41], esc: "mundo", fn: ["circulacion"] },
  "T-EUOR":      { n: "Europa central y oriental", region: "Europa", ll: [24, 51], esc: "mundo", fn: ["origen"], area: true },
  "T-ANAT":      { n: "Anatolia", region: "Asia Menor", ll: [33, 39], esc: "mundo", fn: ["origen"], area: true },
  "T-KAYSERI":   { n: "Kayseri", pais: "Turquía", localidad: "Kayseri", ll: [35.48, 38.72], esc: "mundo", fn: ["origen"] },
  "T-ALEPO":     { n: "Alepo", pais: "Siria", localidad: "Alepo", ll: [37.16, 36.2], esc: "mundo", fn: ["origen", "circulacion"] },
  "T-EGIPTO":    { n: "Egipto", pais: "Egipto", ll: [31.2, 30.0], esc: "mundo", fn: ["circulacion"] },
  "T-GRECIA":    { n: "Grecia", pais: "Grecia", ll: [22.9, 39.5], esc: "mundo", fn: ["circulacion"] },
  "T-MEDORIENTE":{ n: "Medio Oriente", region: "Asia occidental", ll: [40, 33], esc: "mundo", fn: ["origen"], area: true },
  "T-CHINAN":    { n: "Norte de China", pais: "China", ll: [116, 40], esc: "mundo", fn: ["origen"], area: true },
  "T-COREA":     { n: "Corea", pais: "Corea del Sur", ll: [127.5, 36.5], esc: "mundo", fn: ["origen", "circulacion"] },
  "T-ARG":       { n: "Argentina", pais: "Argentina", ll: [-64, -34], esc: "mundo", fn: ["consumo"] },
  "T-CABA":      { n: "Buenos Aires", pais: "Argentina", provincia: "CABA", localidad: "Ciudad de Buenos Aires", ll: [-58.42, -34.6], esc: "arg", fn: ["asentamiento", "consumo", "produccion"] },
  "T-ONCE":      { n: "Once", pais: "Argentina", provincia: "CABA", localidad: "Balvanera (Once)", ll: [-58.405, -34.607], esc: "arg", fn: ["asentamiento"] },
  "T-FLORES":    { n: "Flores", pais: "Argentina", provincia: "CABA", localidad: "Flores", ll: [-58.465, -34.63], esc: "arg", fn: ["asentamiento"] },
  "T-BAJOFLORES":{ n: "Bajo Flores", pais: "Argentina", provincia: "CABA", localidad: "Bajo Flores", ll: [-58.45, -34.65], esc: "arg", fn: ["asentamiento", "consumo"] },
  "T-PALERMO":   { n: "Palermo", pais: "Argentina", provincia: "CABA", localidad: "Palermo", ll: [-58.43, -34.58], esc: "arg", fn: ["consumo"] },
  "T-LAPLATA":   { n: "La Plata", pais: "Argentina", provincia: "Buenos Aires", localidad: "Cinturón hortícola de La Plata", ll: [-57.95, -34.92], esc: "arg", fn: ["produccion"] },
  "T-ROSARIO":   { n: "Rosario", pais: "Argentina", provincia: "Santa Fe", localidad: "Rosario", ll: [-60.64, -32.95], esc: "arg", fn: ["produccion"] },
  "T-ALGODON":   { n: "Arroyo Algodón", pais: "Argentina", provincia: "Córdoba", localidad: "Arroyo Algodón", ll: [-63.16, -32.2], esc: "arg", fn: ["produccion"] },
  "T-CORDOBA":   { n: "Córdoba", pais: "Argentina", provincia: "Córdoba", localidad: null, ll: [-64.18, -31.42], esc: "arg", fn: ["produccion"] },
  "T-SALTA":     { n: "Salta", pais: "Argentina", provincia: "Salta", localidad: null, ll: [-65.41, -24.79], esc: "arg", fn: ["produccion"] },
  "T-MENDOZA":   { n: "Mendoza", pais: "Argentina", provincia: "Mendoza", localidad: null, ll: [-68.84, -32.89], esc: "arg", fn: ["produccion"] },
  "T-SANJUAN":   { n: "San Juan", pais: "Argentina", provincia: "San Juan", localidad: null, ll: [-68.54, -31.54], esc: "arg", fn: ["produccion"] },
  "T-CUENCA":    { n: "Cuenca del Plata", pais: "Argentina", region: "Ríos Paraná y de la Plata", ll: [-59.5, -32.0], esc: "arg", fn: ["produccion"], area: true },
  "T-CINTURONES":{ n: "Cinturones hortícolas", pais: "Argentina", region: "Periurbanos (sin localidad precisa)", ll: [-58.75, -34.5], esc: "arg", fn: ["produccion"], area: true }
},

/* ---------------------------------------------------------------- técnicas */
tecnicas: {
  fermentacion: "Fermentación", amasado: "Amasado", rellenado: "Rellenado", horneado: "Horneado",
  secado: "Secado", encurtido: "Encurtido", salazon: "Salazón", aceite: "Conservación en aceite",
  humeda: "Cocción húmeda", directa: "Cocción directa", rallado: "Rallado y aliño (otra técnica documentada)",
  adobo: "Adobo o marinado (otra técnica documentada)", molienda: "Molienda y precocción del grano (otra técnica documentada)"
},

/* ---------------------------------------------------------------- preparaciones
   tec: [técnica, estado] — "doc" cuando la fuente describe la técnica; "parcial" cuando
   es la clasificación técnica del Atlas sobre una preparación documentada. */
preparaciones: {
  "P-TUCO":     { n: "Tuco", com: ["ita"], ing: ["I-TOMATE"], tec: [["humeda", "parcial"]], src: ["S21"] },
  "P-PASTA":    { n: "Pasta", com: ["ita"], ing: ["I-TRIGO"], tec: [["amasado", "doc"], ["secado", "doc"]], src: ["N01", "N02"],
                  nota: "Pasta seca importada y, desde fines del siglo XIX, fabricada en Buenos Aires y Rosario; pasta fresca hecha en las casas." },
  "P-PROVOLETA":{ n: "Provoleta", com: ["ita"], ing: ["I-PROVOLONE"], tec: [["directa", "doc"]], src: ["S33"], adapt: true,
                  nota: "Queso pensado para la parrilla argentina (1940, Arroyo Algodón)." },
  "P-GUEF":     { n: "Guefilte fish", com: ["jud"], ing: ["I-CARPA"], ingArg: ["I-BOGA", "I-DORADO", "I-TRUCHA", "I-MERLUZA"], tec: [["humeda", "parcial"]], src: ["S07", "S08", "S09"], adapt: true },
  "P-JREIN":    { n: "Jrein", com: ["jud"], ing: ["I-REMOLACHA", "I-RABANO"], tec: [["rallado", "doc"]], src: ["S08", "N04", "N05"],
                  nota: "Remolacha rallada y cocida con rábano picante, sal, vinagre y azúcar. Hoy también hay jrein fermentado de emprendimientos argentinos." },
  "P-VARENIKES":{ n: "Varenikes", com: ["jud"], ing: ["I-PAPA"], tec: [["rellenado", "parcial"], ["humeda", "parcial"]], src: ["N06", "N08"] },
  "P-KNISHES":  { n: "Knishes", com: ["jud"], ing: ["I-PAPA"], tec: [["rellenado", "parcial"], ["horneado", "parcial"]], src: ["N07"] },
  "P-STRUDEL":  { n: "Strudel y pastelería", com: ["jud"], ing: ["I-AMAPOLA"], tec: [], src: [], estado: "pend" },
  "P-PEPINOS":  { n: "Pepinos agridulces (acompañan guefilte y pastrón)", com: ["jud"], ing: ["I-PEPINO"], tec: [["encurtido", "doc"]], src: ["N10", "N19"] },
  "P-LEHMEYUN": { n: "Lehmeyun", com: ["arm"], ing: ["I-CORDERO"], ingArg: ["I-VACUNA"], tec: [["amasado", "parcial"], ["horneado", "parcial"]], src: ["S12", "S13"], adapt: true },
  "P-MANTE":    { n: "Mante", com: ["arm"], ing: ["I-CORDERO", "I-YOGUR", "I-AJO"], ingArg: ["I-VACUNA"], tec: [["rellenado", "doc"], ["horneado", "doc"]], src: ["S12", "N12", "N13"], adapt: true,
                  nota: "Pequeñas pastas de carne horneadas, bañadas en yogur con ajo y caldo caliente." },
  "P-BASTERMA": { n: "Bastermá", com: ["arm"], ing: ["I-CORDERO", "I-FENOGRECO"], ingArg: ["I-VACUNA"], tec: [["salazon", "doc"], ["secado", "doc"]], src: ["S12", "S35"], adapt: true,
                  nota: "Carne curada cubierta con pasta de fenogreco (çemen). En Egipto, una familia armenia la hacía con camello." },
  "P-KEPPE":    { n: "Keppe", com: ["arm"], ing: ["I-BULGUR"], tec: [["amasado", "parcial"]], src: ["N11", "N12"] },
  "P-TABULE":   { n: "Tabule", com: ["arm"], ing: ["I-BULGUR"], tec: [], src: ["N12"] },
  "P-SARMA":    { n: "Sarma", com: ["arm"], ing: ["I-PARRA"], tec: [["rellenado", "doc"]], src: ["S13", "S36"], adapt: true,
                  nota: "En la Argentina se volvió agridulce." },
  "P-NINOS":    { n: "Niños envueltos", com: ["jud"], ing: ["I-PARRA"], tec: [["rellenado", "doc"]], src: ["N06"],
                  nota: "Hojas de parra sobre arroz agridulce." },
  "P-KIMCHI":   { n: "Kimchi baechu", com: ["cor"], ing: ["I-HAKUSAI", "I-GOCHU", "I-AJO"], ingArg: ["I-REPOLLO", "I-PIMENTON"], tec: [["fermentacion", "doc"]], src: ["S23", "S24", "S31"], adapt: true,
                  nota: "La receta «adaptada» de los medios cambia hakusai por repollo y gochugaru por pimentón: adaptación difundida por los medios, no necesariamente por la comunidad." },
  "P-BAP":      { n: "Bap · bibimbap · juk", com: ["cor"], ing: ["I-ARROZ", "I-SESAMO"], tec: [["humeda", "parcial"]], src: ["N14", "N15"] },
  "P-SALSAS":   { n: "Doenjang · ganjang · gochujang", com: ["cor"], ing: ["I-SOJA"], tec: [["fermentacion", "doc"]], src: ["N16"] },
  "P-BULGOGI":  { n: "Bulgogi", com: ["cor"], ing: ["I-SESAMO", "I-AJO", "I-SOJA"], tec: [["adobo", "doc"], ["directa", "parcial"]], src: ["N15", "N18"] },
  "P-ARROZGUISO":{ n: "Guisos y rellenos con arroz", com: ["arm"], ing: ["I-ARROZLARGO"], ingArg: ["I-ARROZCAR"], tec: [["humeda", "parcial"]], src: ["S13"], adapt: true }
},

/* ---------------------------------------------------------------- ingredientes
   rol: "estampilla" (los 24 del Atlas) · "sustituto" (aparecen en sus registros) */
ingredientes: {
  "I-TOMATE":   { n: "Tomate", num: "01", rol: "estampilla", cat: "Hortaliza", sci: "Solanum lycopersicum", otras: null, com: ["ita"], mod: "Traslado",
    origenBot: { t: ["T-AMER"], texto: "Domesticado entre Mesoamérica y los Andes", src: ["S16", "S17"] },
    incorporacion: { t: ["T-EUROPA", "T-ITALIA"], texto: "Llegó a Europa en el siglo XVI; se volvió popular en la cocina mediterránea a comienzos del XIX", src: ["S16", "S17"] },
    llegada: { d: 1870, h: 1899, p: "intervalo", texto: "Fines del siglo XIX: importación de tomate en lata y extractos para la demanda migrante", src: ["S18"] },
    migracion: "Vinculada: la importación respondía a la demanda de los inmigrantes italianos", preexistente: null,
    importacion: true, prodLocal: null, regiones: [], disponibilidad: null, prep: ["P-TUCO"], src: ["S16", "S17", "S18", "S21"],
    stamp: "01-tomate" },
  "I-ACEITE":   { n: "Aceite de oliva", num: "02", rol: "estampilla", cat: "Aceite", sci: "Olea europaea (olivo)", otras: null, com: ["ita"], mod: "Traslado",
    origenBot: null, incorporacion: { t: ["T-ITALIA"], texto: "Producto mediterráneo, importado desde Italia", src: ["S19"] },
    llegada: { d: 1905, h: 1915, p: "intervalo", texto: "Hacia 1910 la Argentina importaba más aceite de oliva italiano que cualquier otro país", src: ["S19"] },
    migracion: "Vinculada: demanda migrante", preexistente: null, importacion: true, prodLocal: null, regiones: [], disponibilidad: null, prep: [], src: ["S19"], stamp: "02-aceite-de-oliva" },
  "I-ALCAUCIL": { n: "Alcaucil", num: "03", rol: "estampilla", cat: "Hortaliza", sci: "Cynara cardunculus var. scolymus", otras: null, com: ["ita"], mod: "Producción local",
    origenBot: { t: ["T-MED"], texto: "Originario del Mediterráneo", src: ["S03"] },
    incorporacion: { t: ["T-ITS"], texto: "Cocina del sur de Italia (Calabria)", src: ["S04"], estado: "parcial" },
    llegada: { d: 1940, h: 1960, p: "intervalo", texto: "Mediados del siglo XX (otra fuente: fines del XIX)", src: ["S01", "S03"], alt: { d: 1880, h: 1899, src: ["S05"] } },
    migracion: "Vinculada: inmigrantes italianos iniciaron el cultivo en La Plata", preexistente: null,
    importacion: null, prodLocal: "Sí", regiones: ["T-LAPLATA"], disponibilidad: "La Plata concentra casi el 60 % de la superficie cultivada del país; Indicación Geográfica desde 2016", prep: [], src: ["S01", "S02", "S03", "S05", "S06"], stamp: "03-alcaucil" },
  "I-TRIGO":    { n: "Trigo duro · sémola", num: "04", rol: "estampilla", cat: "Cereal", sci: "Triticum durum", otras: ["trigo candeal (Argentina)"], com: ["ita"], mod: "Producción local",
    origenBot: null, incorporacion: { t: ["T-NAPOLES", "T-GENOVA"], texto: "Pasta seca de Nápoles y Génova", src: ["N01"] },
    llegada: { d: 1870, h: 1899, p: "intervalo", texto: "Primero llegaba pasta seca importada; a fines del siglo XIX se abrieron fábricas", src: ["N01"] },
    migracion: "Vinculada: fábricas abiertas por inmigrantes italianos", preexistente: null,
    importacion: true, prodLocal: "Sí", regiones: ["T-CABA", "T-ROSARIO"], disponibilidad: "El semolín se elabora con trigo candeal argentino", prep: ["P-PASTA"], src: ["N01", "N02"], stamp: "04-trigo" },
  "I-PROVOLONE":{ n: "Provolone", num: "05", rol: "estampilla", cat: "Lácteo", sci: null, otras: null, com: ["ita"], mod: "Adaptación",
    origenBot: null, incorporacion: { t: ["T-ITS"], texto: "Queso del sur de Italia", src: ["S33"] },
    llegada: null, migracion: "Vinculada: la provoleta la creó un inmigrante italiano", preexistente: null,
    importacion: null, prodLocal: "Sí", regiones: ["T-ALGODON"], disponibilidad: null, prep: ["P-PROVOLETA"], src: ["S33"], stamp: "05-provolone" },
  "I-PARM":     { n: "Parmesano", num: "06", rol: "estampilla", cat: "Lácteo", sci: null, otras: ["Parmigiano Reggiano"], com: ["ita"], mod: "Adaptación",
    origenBot: null, incorporacion: { t: ["T-ITN"], texto: "Queso del norte de Italia", src: ["S32"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [], disponibilidad: null, prep: [], src: ["S32"], stamp: "06-parmesano" },
  "I-CARPA":    { n: "Carpa", num: "07", rol: "estampilla", cat: "Pescado", sci: "Cyprinus carpio", otras: null, com: ["jud"], mod: "Adaptación",
    origenBot: null, incorporacion: { t: ["T-EUOR"], texto: "Pescado tradicional del guefilte asquenazí", src: ["S09"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [],
    disponibilidad: "Casi no se comercializa fresca en la Argentina", prep: ["P-GUEF"], src: ["S07", "S08", "S09", "S10", "S11"], stamp: "07-carpa" },
  "I-REMOLACHA":{ n: "Remolacha", num: "08", rol: "estampilla", cat: "Hortaliza", sci: "Beta vulgaris", otras: null, com: ["jud"], mod: "Traslado",
    origenBot: null, incorporacion: { t: ["T-EUOR"], texto: "Base del jrein del Séder de Pésaj", src: ["S08", "N04"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [], disponibilidad: null, prep: ["P-JREIN"], src: ["S08", "N04"], stamp: "08-remolacha" },
  "I-RABANO":   { n: "Rábano picante", num: "09", rol: "estampilla", cat: "Hortaliza", sci: "Armoracia rusticana", otras: ["jrein / krein (preparación)"], com: ["jud"], mod: "Traslado",
    origenBot: null, incorporacion: { t: ["T-EUOR"], texto: "Base picante del jrein", src: ["S08", "N04"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: "Elaboración local de jrein (emprendimientos)", regiones: ["T-MENDOZA"],
    disponibilidad: "Emprendimientos argentinos elaboran jrein, incluso fermentado", prep: ["P-JREIN"], src: ["S08", "N04", "N05"], stamp: "09-rabano-picante" },
  "I-PAPA":     { n: "Papa", num: "10", rol: "estampilla", cat: "Tubérculo", sci: "Solanum tuberosum", otras: null, com: ["jud"], mod: "Traslado",
    origenBot: null, incorporacion: { t: ["T-EUOR"], texto: "Lugar central en la cocina asquenazí", src: ["N08", "N09"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [],
    disponibilidad: null, prep: ["P-VARENIKES", "P-KNISHES"], src: ["N06", "N07", "N08", "N09"], stamp: "10-papa" },
  "I-AMAPOLA":  { n: "Amapola", num: "11", rol: "estampilla", cat: "Semilla", sci: null, otras: null, com: ["jud"], mod: "Traslado", estado: "pend",
    origenBot: null, incorporacion: { t: ["T-EUOR"], texto: "Europa central (sin fuente cargada)", src: [], estado: "pend" },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [], disponibilidad: null, prep: ["P-STRUDEL"], src: [], stamp: "11-amapola" },
  "I-PEPINO":   { n: "Pepino en salmuera", num: "12", rol: "estampilla", cat: "Hortaliza", sci: "Cucumis sativus", otras: null, com: ["jud"], mod: "Traslado",
    origenBot: null, incorporacion: { t: ["T-EUOR"], texto: "Cocina judía de Europa oriental", src: ["N10"], estado: "parcial" },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [],
    disponibilidad: "Rotiserías y mesas judías", prep: ["P-PEPINOS"], src: ["N10", "N19"] },
  "I-CORDERO":  { n: "Cordero", num: "13", rol: "estampilla", cat: "Carne", sci: null, otras: null, com: ["arm"], mod: "Adaptación",
    origenBot: null, incorporacion: { t: ["T-ANAT", "T-GRECIA"], texto: "Carne del lehmeyun, el mante y la bastermá", src: ["S12", "S13"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [],
    disponibilidad: "En Buenos Aires no se conseguían los mismos corderos", prep: ["P-LEHMEYUN", "P-MANTE", "P-BASTERMA"], src: ["S12", "S13", "S14", "S15"] },
  "I-FENOGRECO":{ n: "Fenogreco · çemen", num: "14", rol: "estampilla", cat: "Especia", sci: "Trigonella foenum-graecum", otras: ["çemen (pasta)"], com: ["arm"], mod: "Traslado",
    origenBot: null, incorporacion: { t: ["T-KAYSERI"], texto: "Pasta especiada de la bastermá", src: ["S12", "S35"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [],
    disponibilidad: "Se usa solo para la bastermá", prep: ["P-BASTERMA"], src: ["S12", "S35"] },
  "I-BULGUR":   { n: "Bulgur · trigo burgol", num: "15", rol: "estampilla", cat: "Cereal", sci: null, otras: ["burgol"], com: ["arm"], mod: "Producción local",
    origenBot: null, incorporacion: { t: ["T-ANAT", "T-MEDORIENTE"], texto: "Trigo partido y precocido, base de la cocina armenia", src: ["N12"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: "Sí", regiones: ["T-CORDOBA"],
    disponibilidad: "Producido en Córdoba para las comunidades árabe, griega y armenia", prep: ["P-KEPPE", "P-TABULE"], src: ["N11", "N12"] },
  "I-PARRA":    { n: "Hojas de parra", num: "16", rol: "estampilla", cat: "Hoja", sci: "Vitis vinifera", otras: null, com: ["arm", "jud"], mod: "Encuentro",
    origenBot: null, incorporacion: { t: ["T-MEDORIENTE"], texto: "Cocinas de Medio Oriente", src: ["S13"], estado: "parcial" },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [],
    disponibilidad: "Se consiguen en la Confitería Damasco", prep: ["P-SARMA", "P-NINOS"], src: ["S13", "S36", "N06"] },
  "I-AJIALEPO": { n: "Ají de Alepo", num: "17", rol: "estampilla", cat: "Especia", sci: null, otras: null, com: ["jud", "arm"], mod: "Encuentro",
    origenBot: null, incorporacion: { t: ["T-ALEPO"], texto: "Asociado a Alepo", src: ["S45"], estado: "parcial" },
    llegada: null, migracion: "Sin evidencia: falta documentar cómo llegó el ají (la llegada de judíos alepinos, 1904–1924, es contexto, no prueba)", preexistente: null,
    importacion: null, prodLocal: null, regiones: [], disponibilidad: null, prep: [], src: ["S45"] },
  "I-YOGUR":    { n: "Yogur · matzún", num: "18", rol: "estampilla", cat: "Lácteo", sci: null, otras: ["madzun", "matzún"], com: ["arm"], mod: "Traslado",
    origenBot: null, incorporacion: { t: ["T-ANAT"], texto: "Mesa armenia", src: ["N12"], estado: "parcial" },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [], disponibilidad: null, prep: ["P-MANTE"], src: ["N12", "N13"] },
  "I-HAKUSAI":  { n: "Hakusai · repollo napa", num: "19", rol: "estampilla", cat: "Hortaliza", sci: "Brassica rapa var. pekinensis", otras: ["baechu (kimchi)", "hakusai"], com: ["cor"], mod: "Adaptación",
    origenBot: { t: ["T-CHINAN"], texto: "Originario del norte de China", src: ["S25"] },
    incorporacion: { t: ["T-COREA"], texto: "Base del kimchi más popular", src: ["S23"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: "Pequeña escala", regiones: ["T-CINTURONES"],
    disponibilidad: "Cultivo a pequeña escala en los cinturones verdes", prep: ["P-KIMCHI"], src: ["S23", "S24", "S25", "S26", "S31"] },
  "I-GOCHU":    { n: "Gochugaru", num: "20", rol: "estampilla", cat: "Especia", sci: "Capsicum annuum", otras: null, com: ["cor"], mod: "Producción local",
    origenBot: { t: ["T-AMER"], texto: "El género Capsicum es americano; falta documentar cómo llegó el ají a Corea", src: [], estado: "parcial" },
    incorporacion: { t: ["T-COREA"], texto: "Ají en escamas esencial para el kimchi", src: ["S27"] },
    llegada: null, migracion: null, preexistente: null, importacion: true, prodLocal: "Sí", regiones: ["T-SALTA"],
    disponibilidad: "Importado hasta 2025; desde 2025 producido en Salta", prep: ["P-KIMCHI"], src: ["S27", "S28", "S31"] },
  "I-ARROZ":    { n: "Arroz", num: "21", rol: "estampilla", cat: "Cereal", sci: "Oryza sativa", otras: ["bap"], com: ["cor"], mod: "Traslado",
    origenBot: null, incorporacion: { t: ["T-COREA"], texto: "Acompaña cada comida coreana", src: ["N14", "N15"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [],
    disponibilidad: "Casas de arroz en el barrio coreano del Bajo Flores", prep: ["P-BAP"], src: ["N14", "N15"] },
  "I-SOJA":     { n: "Soja · doenjang", num: "22", rol: "estampilla", cat: "Legumbre", sci: "Glycine max", otras: ["doenjang (pasta)", "ganjang (salsa)"], com: ["cor"], mod: "Traslado",
    origenBot: null, incorporacion: { t: ["T-COREA"], texto: "Dos de las tres salsas básicas de la cocina coreana", src: ["N16"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [], disponibilidad: null, prep: ["P-SALSAS", "P-BULGOGI"], src: ["N16"] },
  "I-SESAMO":   { n: "Sésamo", num: "23", rol: "estampilla", cat: "Semilla", sci: "Sesamum indicum", otras: null, com: ["cor"], mod: "Traslado",
    origenBot: null, incorporacion: { t: ["T-COREA"], texto: "Aceite de sésamo en adobos y arroces", src: ["N15", "N18"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [], disponibilidad: null, prep: ["P-BULGOGI", "P-BAP"], src: ["N15", "N18"] },
  "I-AJO":      { n: "Ajo", num: "24", rol: "estampilla", cat: "Hortaliza", sci: "Allium sativum", otras: null, com: ["cor", "arm"], mod: "Encuentro",
    origenBot: null, incorporacion: { t: ["T-COREA", "T-ANAT"], texto: "Marina el bulgogi; se mezcla con el yogur del mante", src: ["N13", "N15", "N18"] },
    llegada: null, migracion: null, preexistente: null, importacion: null, prodLocal: null, regiones: [], disponibilidad: null, prep: ["P-BULGOGI", "P-MANTE", "P-KIMCHI"], src: ["N13", "N15", "N18"] },

  /* sustitutos y variantes documentadas */
  "I-BOGA":     { n: "Boga", rol: "sustituto", cat: "Pescado", sci: "Megaleporinus obtusidens", com: ["jud"], regiones: ["T-CUENCA"], prodLocal: "Pesca continental", src: ["S07", "S10", "S11"] },
  "I-DORADO":   { n: "Dorado", rol: "sustituto", cat: "Pescado", sci: "Salminus brasiliensis", com: ["jud"], regiones: ["T-CUENCA"], prodLocal: "Pesca continental", src: ["S07", "S08", "S11"] },
  "I-TRUCHA":   { n: "Trucha", rol: "sustituto", cat: "Pescado", sci: null, com: ["jud"], regiones: [], prodLocal: null, src: ["S07", "S08"] },
  "I-MERLUZA":  { n: "Merluza", rol: "sustituto", cat: "Pescado", sci: null, com: ["jud"], regiones: [], prodLocal: null, src: ["S07", "S08"] },
  "I-SABALO":   { n: "Sábalo", rol: "sustituto", cat: "Pescado", sci: "Prochilodus lineatus", com: ["jud"], regiones: ["T-CUENCA"], prodLocal: "Especie de mayor captura en la Cuenca del Plata", src: ["S11"], estado: "pend" },
  "I-VACUNA":   { n: "Carne vacuna", rol: "sustituto", cat: "Carne", sci: null, com: ["arm"], regiones: [], prodLocal: "Disponible en abundancia en la Argentina", src: ["S12", "S13"] },
  "I-REGG":     { n: "Reggianito", rol: "sustituto", cat: "Lácteo", sci: null, com: ["ita"], regiones: [], prodLocal: "Queso creado en la Argentina", src: ["S32"] },
  "I-REPOLLO":  { n: "Repollo común", rol: "sustituto", cat: "Hortaliza", sci: null, com: ["cor"], regiones: [], prodLocal: null, src: ["S31"] },
  "I-PIMENTON": { n: "Pimentón dulce", rol: "sustituto", cat: "Especia", sci: null, com: ["cor"], regiones: [], prodLocal: null, src: ["S31"] },
  "I-ARROZLARGO":{ n: "Arroz de grano largo de Medio Oriente", rol: "sustituto", cat: "Cereal", sci: null, com: ["arm"], regiones: [], prodLocal: null, src: ["S13"] },
  "I-ARROZCAR": { n: "Arroz doble Carolina", rol: "sustituto", cat: "Cereal", sci: null, com: ["arm"], regiones: [], prodLocal: "Disponible en la Argentina", src: ["S13"] }
},

/* ---------------------------------------------------------------- acontecimientos
   tipo: primera · incorporacion · importacion · produccion · expansion · sustitucion · adaptacion · disponibilidad · comercializacion */
acontecimientos: [
  { id: "E01", tipo: "incorporacion", ing: "I-TOMATE", com: null, t: "T-EUROPA", d: 1500, h: 1599, p: "intervalo", texto: "El tomate llega a Europa desde América.", src: ["S16", "S17"] },
  { id: "E02", tipo: "incorporacion", ing: "I-TOMATE", com: null, t: "T-ITALIA", d: 1800, h: 1830, p: "intervalo", texto: "Se vuelve popular en la cocina mediterránea a comienzos del siglo XIX.", src: ["S16", "S17"] },
  { id: "E03", tipo: "importacion", ing: "I-TOMATE", com: "ita", t: "T-CABA", d: 1870, h: 1899, p: "intervalo", texto: "La demanda migrante sostiene la importación de tomate en lata y extractos desde Italia (p. ej., Cirio).", src: ["S18"] },
  { id: "E04", tipo: "importacion", ing: "I-ACEITE", com: "ita", t: "T-ARG", d: 1905, h: 1915, p: "intervalo", texto: "Hacia 1910 la Argentina importa más aceite de oliva italiano que cualquier otro país.", src: ["S19"] },
  { id: "E05", tipo: "produccion", ing: "I-ALCAUCIL", com: "ita", t: "T-LAPLATA", d: 1940, h: 1960, p: "intervalo", texto: "Inmigrantes italianos inician el cultivo en el cinturón hortícola de La Plata.", src: ["S01", "S03"],
    nota: "Otra fuente ubica los comienzos del cultivo en el país a fines del siglo XIX (S05). Las fechas no coinciden." },
  { id: "E06", tipo: "produccion", ing: "I-ALCAUCIL", com: null, t: "T-ARG", d: 1880, h: 1899, p: "intervalo", estado: "parcial", texto: "Fecha alternativa para el inicio del cultivo en el país (inmigrantes italianos y españoles).", src: ["S05"] },
  { id: "E07", tipo: "comercializacion", ing: "I-ALCAUCIL", com: null, t: "T-LAPLATA", d: 2016, h: 2016, p: "exacta", fecha: "21/04/2016", texto: "Resolución 31/2016: Indicación Geográfica «Alcauciles Platenses».", src: ["S06"] },
  { id: "E08", tipo: "importacion", ing: "I-TRIGO", com: "ita", t: "T-ARG", d: null, h: 1899, p: "intervalo", texto: "La pasta seca llega importada desde Nápoles y Génova.", src: ["N01"] },
  { id: "E09", tipo: "produccion", ing: "I-TRIGO", com: "ita", t: "T-CABA", d: 1870, h: 1899, p: "intervalo", texto: "Inmigrantes italianos abren fábricas de pasta en Buenos Aires y Rosario.", src: ["N01"] },
  { id: "E10", tipo: "disponibilidad", ing: "I-TRIGO", com: null, t: "T-ARG", d: null, h: null, p: "desconocida", texto: "El semolín se elabora con trigo candeal argentino.", src: ["N02"] },
  { id: "E11", tipo: "adaptacion", ing: "I-PROVOLONE", com: "ita", t: "T-ALGODON", d: 1940, h: 1940, p: "anio", prep: "P-PROVOLETA", texto: "En Arroyo Algodón (Córdoba) el provolone se convierte en provoleta, un queso para la parrilla.", src: ["S33"] },
  { id: "E12", tipo: "sustitucion", ing: "I-PARM", com: "ita", t: "T-ARG", d: null, h: null, p: "desconocida", sust: "I-REGG", texto: "Su lugar lo ocupa el Reggianito, queso de pasta dura creado por inmigrantes italianos.", src: ["S32"] },
  { id: "E13", tipo: "sustitucion", ing: "I-CARPA", com: "jud", t: "T-CABA", d: 2007, h: 2007, p: "anio", prep: "P-GUEF", texto: "Registro del guefilte porteño hecho con boga, dorado, trucha o merluza en lugar de carpa.", src: ["S07", "S08"],
    nota: "El año corresponde a la fuente que lo documenta, no al inicio de la sustitución." },
  { id: "E14", tipo: "disponibilidad", ing: "I-CARPA", com: null, t: "T-ARG", d: null, h: null, p: "desconocida", texto: "La carpa casi no se comercializa fresca en la Argentina.", src: ["S10", "S11"] },
  { id: "E15", tipo: "adaptacion", ing: "I-REMOLACHA", com: "jud", t: "T-CABA", d: null, h: null, p: "desconocida", prep: "P-JREIN", texto: "Se mantiene en el jrein que acompaña el guefilte fish en el Séder de Pésaj.", src: ["S08", "N04"] },
  { id: "E16", tipo: "comercializacion", ing: "I-RABANO", com: null, t: "T-MENDOZA", d: null, h: null, p: "desconocida", texto: "Emprendimientos argentinos elaboran jrein (krein), incluso fermentado.", src: ["N05"] },
  { id: "E17", tipo: "comercializacion", ing: "I-PAPA", com: "jud", t: "T-CABA", d: 1889, h: 1914, p: "intervalo", prep: "P-KNISHES", texto: "Knishes de papa vendidos en la calle a trabajadores inmigrantes en los barrios judíos.", src: ["N07"] },
  { id: "E18", tipo: "comercializacion", ing: "I-PEPINO", com: "jud", t: "T-CABA", d: null, h: null, p: "desconocida", texto: "Pepinos agridulces en rotiserías y mesas judías, junto al guefilte y el pastrón.", src: ["N10", "N19"] },
  { id: "E19", tipo: "sustitucion", ing: "I-CORDERO", com: "arm", t: "T-CABA", d: 1901, h: 2000, p: "intervalo", sust: "I-VACUNA", texto: "Al no conseguir los mismos corderos, se cambia por carne vacuna, cuidando la grasa para mantener la jugosidad.", src: ["S12", "S13"] },
  { id: "E20", tipo: "disponibilidad", ing: "I-FENOGRECO", com: "arm", t: "T-CABA", d: null, h: null, p: "desconocida", texto: "En la Argentina se usa solo para la bastermá: es lo que se mantiene de la receta original.", src: ["S12", "S35"] },
  { id: "E21", tipo: "produccion", ing: "I-BULGUR", com: null, t: "T-CORDOBA", d: 1992, h: 1992, p: "anio", texto: "Molinos Sytari empieza a producirlo en Córdoba para las comunidades árabe, griega y armenia.", src: ["N11"] },
  { id: "E22", tipo: "comercializacion", ing: "I-PARRA", com: null, t: "T-CABA", d: null, h: null, p: "desconocida", texto: "Se consiguen en la Confitería Damasco (más de 70 años en 2023).", src: ["S36"] },
  { id: "E23", tipo: "adaptacion", ing: "I-PARRA", com: "arm", t: "T-CABA", d: null, h: null, p: "desconocida", prep: "P-SARMA", texto: "El sarma armenio se vuelve agridulce en la Argentina.", src: ["S13"] },
  { id: "E24", tipo: "primera", ing: "I-AJIALEPO", com: "jud", t: "T-ONCE", d: 1904, h: 1924, p: "intervalo", estado: "pend", texto: "Pregunta abierta: ¿llegó el ají con los judíos de Alepo (1904–1924)? Sin evidencia directa.", src: ["S45"] },
  { id: "E25", tipo: "produccion", ing: "I-HAKUSAI", com: null, t: "T-CINTURONES", d: null, h: null, p: "desconocida", texto: "Cultivo a pequeña escala en los cinturones verdes.", src: ["S25", "S26"] },
  { id: "E26", tipo: "sustitucion", ing: "I-HAKUSAI", com: null, t: "T-ARG", d: null, h: null, p: "desconocida", estado: "parcial", sust: "I-REPOLLO", prep: "P-KIMCHI", texto: "Una receta difundida como «kimchi adaptado» lo cambia por repollo común (adaptación de los medios, no necesariamente de la comunidad).", src: ["S31"] },
  { id: "E27", tipo: "importacion", ing: "I-GOCHU", com: "cor", t: "T-ARG", d: null, h: 2025, p: "intervalo", texto: "Dependía de la importación.", src: ["S27"] },
  { id: "E28", tipo: "produccion", ing: "I-GOCHU", com: "cor", t: "T-SALTA", d: 2025, h: 2025, p: "anio", texto: "Con semillas traídas de Corea empieza a producirse en Salta (primer gochugaru argentino).", src: ["S27", "S28"] },
  { id: "E29", tipo: "sustitucion", ing: "I-GOCHU", com: null, t: "T-ARG", d: null, h: null, p: "desconocida", estado: "parcial", sust: "I-PIMENTON", prep: "P-KIMCHI", texto: "La misma receta adaptada lo reemplaza por pimentón dulce.", src: ["S31"] },
  { id: "E30", tipo: "comercializacion", ing: "I-ARROZ", com: "cor", t: "T-BAJOFLORES", d: null, h: null, p: "desconocida", texto: "Casas de arroz entre los comercios del barrio coreano.", src: ["N14", "N15"] },
  { id: "E31", tipo: "sustitucion", ing: "I-ARROZLARGO", com: "arm", t: "T-CABA", d: 1901, h: 2000, p: "intervalo", sust: "I-ARROZCAR", prep: "P-ARROZGUISO", texto: "Las abuelas adoptan el arroz doble Carolina para guisos y rellenos ante la falta de arroz de grano largo.", src: ["S13"] },
  { id: "E32", tipo: "comercializacion", ing: "I-SOJA", com: "cor", t: "T-CABA", d: 2024, h: 2024, p: "anio", texto: "Semana de la Gastronomía Coreana: salsas de soja fermentada en la oferta local.", src: ["N16"], estado: "parcial" },
  { id: "E33", tipo: "adaptacion", ing: "I-CORDERO", com: "arm", t: "T-EGIPTO", d: null, h: null, p: "desconocida", prep: "P-BASTERMA", texto: "En Egipto, una familia armenia hacía la bastermá con camello (variante previa, no argentina).", src: ["S12"] }
],

/* ---------------------------------------------------------------- relaciones explícitas
   R01 circulación · R03 sustitución · R04 producción local · R08 adaptación · R09 importación
   (R02 adopción, R05 uso compartido, R06 técnica compartida y R07 asociación se derivan de los registros) */
relaciones: [
  { id: "X01", r: "R01", ing: "I-TOMATE", de: "T-AMER", a: "T-EUROPA", d: 1500, h: 1599, p: "intervalo", src: ["S16", "S17"], texto: "Circulación transatlántica del tomate" },
  { id: "X02", r: "R01", ing: "I-TOMATE", de: "T-ITALIA", a: "T-CABA", d: 1870, h: 1899, p: "intervalo", src: ["S18"], texto: "Tomate en lata y extractos importados desde Italia" },
  { id: "X03", r: "R01", ing: "I-ACEITE", de: "T-ITALIA", a: "T-ARG", d: 1905, h: 1915, p: "intervalo", src: ["S19"], texto: "Aceite de oliva importado desde Italia" },
  { id: "X04", r: "R01", ing: "I-TRIGO", de: "T-NAPOLES", a: "T-ARG", d: null, h: 1899, p: "intervalo", src: ["N01"], texto: "Pasta seca importada desde Nápoles" },
  { id: "X05", r: "R01", ing: "I-TRIGO", de: "T-GENOVA", a: "T-ARG", d: null, h: 1899, p: "intervalo", src: ["N01"], texto: "Pasta seca importada desde Génova" },
  { id: "X06", r: "R01", ing: "I-GOCHU", de: "T-COREA", a: "T-SALTA", d: 2025, h: 2025, p: "anio", src: ["S28"], texto: "Semillas traídas de Corea para producir en Salta" },
  { id: "X07", r: "R01", ing: "I-GOCHU", de: "T-COREA", a: "T-ARG", d: null, h: 2025, p: "intervalo", src: ["S27"], texto: "Gochugaru importado" },
  { id: "X10", r: "R09", ing: "I-TOMATE", src: ["S18"], texto: "Disponibilidad ligada a la importación desde Italia (fines del XIX)" },
  { id: "X11", r: "R09", ing: "I-ACEITE", src: ["S19"], texto: "Importación desde Italia (hacia 1910)" },
  { id: "X12", r: "R09", ing: "I-TRIGO", src: ["N01"], texto: "Pasta seca importada antes de las fábricas locales" },
  { id: "X13", r: "R09", ing: "I-GOCHU", src: ["S27"], texto: "Importado hasta 2025" },
  { id: "X20", r: "R03", de: "I-CARPA", a: "I-BOGA", prep: "P-GUEF", com: "jud", causa: "disponibilidad", st: "doc", src: ["S07", "S08"], texto: "Casi no se comercializa fresca: se usan pescados de río y de mar" },
  { id: "X21", r: "R03", de: "I-CARPA", a: "I-DORADO", prep: "P-GUEF", com: "jud", causa: "disponibilidad", st: "doc", src: ["S07", "S08"], texto: "Ídem" },
  { id: "X22", r: "R03", de: "I-CARPA", a: "I-TRUCHA", prep: "P-GUEF", com: "jud", causa: "disponibilidad", st: "doc", src: ["S07", "S08"], texto: "Ídem" },
  { id: "X23", r: "R03", de: "I-CARPA", a: "I-MERLUZA", prep: "P-GUEF", com: "jud", causa: "disponibilidad", st: "doc", src: ["S07", "S08"], texto: "Ídem; la fuente menciona el costo frente a la trucha y la boga", causa2: "costo" },
  { id: "X24", r: "R03", de: "I-CARPA", a: "I-SABALO", prep: "P-GUEF", com: "jud", causa: null, st: "pend", src: ["S11"], texto: "Pregunta abierta: ¿se usó sábalo? No hay fuente." },
  { id: "X25", r: "R03", de: "I-CORDERO", a: "I-VACUNA", prep: "P-LEHMEYUN", com: "arm", causa: "disponibilidad", st: "doc", src: ["S12", "S13"], texto: "Al no conseguir los mismos corderos" },
  { id: "X26", r: "R03", de: "I-CORDERO", a: "I-VACUNA", prep: "P-MANTE", com: "arm", causa: "disponibilidad", st: "doc", src: ["S12", "S13"], texto: "Al no conseguir los mismos corderos" },
  { id: "X27", r: "R03", de: "I-CORDERO", a: "I-VACUNA", prep: "P-BASTERMA", com: "arm", causa: "disponibilidad", st: "doc", src: ["S12"], texto: "Al no conseguir los mismos corderos" },
  { id: "X28", r: "R03", de: "I-PARM", a: "I-REGG", prep: null, com: "ita", causa: null, st: "doc", src: ["S32"], texto: "Reggianito, creado en la Argentina, ocupa su lugar (causa sin documentar)" },
  { id: "X29", r: "R03", de: "I-HAKUSAI", a: "I-REPOLLO", prep: "P-KIMCHI", com: "cor", causa: null, st: "parcial", src: ["S31"], texto: "Receta «adaptada» difundida por medios; no necesariamente de la comunidad" },
  { id: "X30", r: "R03", de: "I-GOCHU", a: "I-PIMENTON", prep: "P-KIMCHI", com: "cor", causa: null, st: "parcial", src: ["S31"], texto: "Misma receta adaptada" },
  { id: "X31", r: "R03", de: "I-ARROZLARGO", a: "I-ARROZCAR", prep: "P-ARROZGUISO", com: "arm", causa: "disponibilidad", st: "doc", src: ["S13"], texto: "Ante la falta de arroz de grano largo de Medio Oriente" },
  { id: "X40", r: "R04", ing: "I-ALCAUCIL", t: "T-LAPLATA", d: 1940, h: 1960, p: "intervalo", src: ["S01", "S03"], texto: "Cultivo iniciado por inmigrantes italianos" },
  { id: "X41", r: "R04", ing: "I-TRIGO", t: "T-CABA", d: 1870, h: 1899, p: "intervalo", src: ["N01"], texto: "Fábricas de pasta (Buenos Aires)" },
  { id: "X42", r: "R04", ing: "I-TRIGO", t: "T-ROSARIO", d: 1870, h: 1899, p: "intervalo", src: ["N01"], texto: "Fábricas de pasta (Rosario)" },
  { id: "X43", r: "R04", ing: "I-BULGUR", t: "T-CORDOBA", d: 1992, h: 1992, p: "anio", src: ["N11"], texto: "Molinos Sytari" },
  { id: "X44", r: "R04", ing: "I-GOCHU", t: "T-SALTA", d: 2025, h: 2025, p: "anio", src: ["S27", "S28"], texto: "Primer gochugaru argentino" },
  { id: "X45", r: "R04", ing: "I-HAKUSAI", t: "T-CINTURONES", d: null, h: null, p: "desconocida", src: ["S25", "S26"], texto: "Pequeña escala" },
  { id: "X46", r: "R04", ing: "I-PROVOLONE", t: "T-ALGODON", d: 1940, h: 1940, p: "anio", src: ["S33"], texto: "Provoleta" },
  { id: "X47", r: "R04", ing: "I-RABANO", t: "T-MENDOZA", d: null, h: null, p: "desconocida", src: ["N05"], texto: "Jrein de emprendimientos" },
  { id: "X50", r: "R08", prep: "P-PROVOLETA", com: "ita", src: ["S33"], texto: "Provolone convertido en queso para la parrilla" },
  { id: "X51", r: "R08", prep: "P-GUEF", com: "jud", src: ["S07", "S08"], texto: "Pescados de río y de mar en lugar de carpa" },
  { id: "X52", r: "R08", prep: "P-SARMA", com: "arm", src: ["S13"], texto: "Se volvió agridulce" },
  { id: "X53", r: "R08", prep: "P-LEHMEYUN", com: "arm", src: ["S12", "S13"], texto: "Carne vacuna en lugar de cordero" },
  { id: "X54", r: "R08", prep: "P-MANTE", com: "arm", src: ["S12", "S13"], texto: "Carne vacuna en lugar de cordero" },
  { id: "X55", r: "R08", prep: "P-BASTERMA", com: "arm", src: ["S12"], texto: "Carne vacuna; el çemen se mantiene" },
  { id: "X56", r: "R08", prep: "P-KIMCHI", com: "cor", st: "parcial", src: ["S31"], texto: "Repollo y pimentón en recetas de medios" },
  { id: "X57", r: "R08", prep: "P-ARROZGUISO", com: "arm", src: ["S13"], texto: "Arroz doble Carolina" }
],

/* fuentes: se completan abajo (código → registro) */
fuentes: {
 "S01": {
  "t": "Ministerio de Desarrollo Agrario PBA (20/11/2020): Alcauciles Platenses",
  "u": "https://gba.gob.ar/desarrollo_agrario/newsletters/alcauciles_platenses",
  "k": "Organismo público"
 },
 "S02": {
  "t": "Gobierno de la Provincia de Buenos Aires: Alcauciles platenses, identificación geográfica y producción",
  "u": "https://www.gba.gob.ar/node/28812",
  "k": "Organismo público"
 },
 "S03": {
  "t": "Bichos de Campo (23/09/2020): El alcaucil resiste en tiempos de comida chatarra",
  "u": "https://bichosdecampo.com/el-alcaucil-resiste-en-tiempos-de-comida-chatarra-y-su-tradicional-fiesta-tambien-resiste-a-estos-tiempos-de-coronavirus/",
  "k": "Prensa agropecuaria"
 },
 "S04": {
  "t": "Agrofy News (23/09/2020): La tradicional fiesta del alcaucil platense no se suspende (testimonio de Carmelo Mancuso)",
  "u": "https://news.agrofy.com.ar/noticia/189483/tradicional-fiesta-alcaucil-platense-no-se-suspende-habra-charlas-y-recetas-online",
  "k": "Prensa agropecuaria"
 },
 "S05": {
  "t": "Agrofy News: El superalimento que pasó de moda porque las abuelas dejaron de cocinar",
  "u": "https://news.agrofy.com.ar/noticia/196316/superalimento-que-paso-moda-porque-abuelas-dejaron-cocinar",
  "k": "Prensa agropecuaria"
 },
 "S06": {
  "t": "Resolución 31/2016 de la Secretaría de Agregado de Valor (Boletín Oficial, 21/04/2016): IG \"Alcauciles/Alcachofas Platenses\" — resumen de Marval O'Farrell Mairal",
  "u": "https://www.marval.com/publicacion/nueva-indicacion-geografica-12768",
  "k": "Norma oficial"
 },
 "S07": {
  "t": "JTA, 29/03/2007, F. Arbiser: Buenos Aires revels in Passover fest",
  "u": "https://jta.org/?p=415344",
  "k": "Prensa"
 },
 "S08": {
  "t": "La Nación, Recetas: Guefilte fish al horno",
  "u": "https://www.lanacion.com.ar/recetas/guefilte-fish-al-horno-nid10042023/",
  "k": "Prensa · receta"
 },
 "S09": {
  "t": "Wikipedia (en): Gefilte fish",
  "u": "https://en.wikipedia.org/wiki/Gefilte_fish",
  "k": "Enciclopedia"
 },
 "S10": {
  "t": "INTI Mar del Plata, Booman, Marquez, Parin y Zugarramurdi: Ventajas de la tecnología adecuada para pequeña escala en productos pesqueros",
  "u": "https://app.inti.gob.ar/greenstone3/sites/localsite/collect/works/index/assoc/AL-104_p.dir/doc.pdf",
  "k": "Informe técnico"
 },
 "S11": {
  "t": "Ministerio de Agricultura, Ganadería y Pesca (2022): Cadena pesquera continental — La pesca en la Cuenca del Plata",
  "u": "https://magyp.gob.ar/sitio/areas/promocion_consumo/kit/2022-Cadena-Pesquera-Continental.pdf",
  "k": "Organismo público"
 },
 "S12": {
  "t": "La Nación, 15/08/2025, S. A. Ríos: Abrió solo para socios y hoy es un clásico (Restaurante Armenia)",
  "u": "https://www.lanacion.com.ar/sabado/abrio-solo-para-socios-y-hoy-es-un-clasico-nuestros-platos-hacen-recordar-a-los-de-las-abuelas-nid15082025/",
  "k": "Prensa"
 },
 "S13": {
  "t": "El Planeta Urbano, 31/08/2026, B. Ramos: Cocina armenia, un puente hecho de sabores, rituales y tradiciones",
  "u": "https://elplanetaurbano.com/2026/08/cocina-armenia-un-puente-hecho-de-sabores-rituales-y-tradiciones/",
  "k": "Prensa"
 },
 "S14": {
  "t": "Perfil (Noticias), G. Winkler: Shawarma, todo sobre el boom de un clásico árabe en Buenos Aires",
  "u": "https://noticias.perfil.com/noticias/costumbres/shawarma-todo-sobre-el-boom-del-emparedado-arabe-en-buenos-aires.phtml",
  "k": "Prensa"
 },
 "S15": {
  "t": "Cucinare (24/06/2022): Shawarma, 5 lugares para comer este clásico en Buenos Aires",
  "u": "https://www.cucinare.tv/2022/06/24/shawarma-5-lugares-para-comer-este-clasico-de-la-cocina-de-medio-oriente-en-buenos-aires/",
  "k": "Prensa"
 },
 "S16": {
  "t": "FAO (07/04/2022): El periplo del tomate, de curiosidad venenosa a ingrediente universal",
  "u": "https://www.fao.org/fao-stories/article/es/c/1479579/",
  "k": "Organismo internacional"
 },
 "S17": {
  "t": "La Nación (08/04/2022): Historia del tomate, del desprecio de las élites al éxito industrial",
  "u": "https://www.lanacion.com.ar/lifestyle/historia-del-tomate-del-desprecio-de-las-elites-al-exito-industrial-nid08042022/",
  "k": "Prensa · divulgación científica"
 },
 "S18": {
  "t": "E. Zanoni, Bridge to Argentina: Canned tomatoes",
  "u": "https://bridgetoargentina.com/canned-tomatoes/",
  "k": "Historiadora · recurso educativo"
 },
 "S19": {
  "t": "E. Zanoni, Bridge to Argentina: Olive oil",
  "u": "https://bridgetoargentina.com/olive-oil/",
  "k": "Historiadora · recurso educativo"
 },
 "S20": {
  "t": "Italiani.it: Argentine and Uruguay, the fusion cuisine of Italian immigration",
  "u": "https://en.italiani.it/Argentine-and-Uruguay-the-fusion-cuisine-of-Italian-immigration/",
  "k": "Divulgación"
 },
 "S21": {
  "t": "D. M. Perlman: Il Tocco, U Tuccu, la salsa tuco",
  "u": "https://dmperlman.substack.com/p/il-tocco-u-tuccu-la-salsa-tuco",
  "k": "Divulgación"
 },
 "S22": {
  "t": "Ley 27.720, Día Nacional del Kimchi (Decreto 376/2023, Boletín Oficial 35.217, 24/07/2023) — dictamen HCDN",
  "u": "https://www3.hcdn.gob.ar/dependencias/dcomisiones/periodo-140/140-271.pdf",
  "k": "Norma oficial"
 },
 "S23": {
  "t": "El Cronista, Clase: Día Nacional del Kimchi, por qué se celebra en la Argentina",
  "u": "https://www.cronista.com/clase/gourmet/dia-nacional-del-kimchi-por-que-se-celebra-en-la-argentina-donde-comerlo-y-las-actividades-para-festejarlo",
  "k": "Prensa"
 },
 "S24": {
  "t": "Diario de Cuyo (06/04/2026): Kokumi, un emprendimiento de kimchi y alimentos vivos",
  "u": "https://www.diariodecuyo.com.ar/economia/kokumi-un-emprendimiento-kimchi-y-alimentos-vivos-que-pone-prueba-el-paladar-sanjuanino-n6569888",
  "k": "Prensa"
 },
 "S25": {
  "t": "Universidad Nacional de Luján (2015): póster Hakusai — producción en la Argentina",
  "u": "https://www.hort.unlu.edu.ar/sites/www.hort.unlu.edu.ar/files/site/poster%20HAKUSAI%202015.pdf",
  "k": "Universidad"
 },
 "S26": {
  "t": "SEDICI-UNLP: Efecto del sustrato sobre plantines de hakusai (Brassica rapa var. pekinensis)",
  "u": "https://sedici.unlp.edu.ar/bitstream/handle/10915/56461/Documento_completo.pdf?sequence=1",
  "k": "Universidad"
 },
 "S27": {
  "t": "Mercado (14/10/2025): Una Canción Coreana presenta Picor, primer gochugaru argentino",
  "u": "https://mercado.com.ar/vida-y-estilo/una-cancion-coreana-presenta-picor-primer-gochugaru-argentino",
  "k": "Prensa"
 },
 "S28": {
  "t": "iProfesional: Trajo semillas desde Corea y empezó un negocio inédito en Argentina",
  "u": "https://www.iprofesional.com/negocios/439712-trajo-semillas-desde-corea-y-empezo-negocio-inedito-en-argentina",
  "k": "Prensa"
 },
 "S29": {
  "t": "Turismo Buenos Aires (GCBA): Almuerzo coreano en Flores",
  "u": "https://turismo.buenosaires.gob.ar/es/atractivo/1230-h-almuerzo-coreano-en-flores",
  "k": "Organismo público"
 },
 "S30": {
  "t": "La Nación: En Flores, Corea Soho, el nuevo polo gastronómico",
  "u": "https://www.lanacion.com.ar/lifestyle/en-flores-corea-soho-el-nuevo-polo-gastronomico-nid2339938",
  "k": "Prensa"
 },
 "S31": {
  "t": "A24: Kimchi, receta fácil — el sabor coreano adaptado a la cocina argentina",
  "u": "https://www.a24.com/trends/kimchi-receta-el-sabor-coreano-adaptado-la-cocina-argentina-n1093132",
  "k": "Prensa · receta"
 },
 "S32": {
  "t": "Wikipedia (en): Reggianito",
  "u": "https://en.wikipedia.org/wiki/Reggianito",
  "k": "Enciclopedia"
 },
 "S33": {
  "t": "El Cronista (Apertura): La historia detrás de la provoleta",
  "u": "https://www.cronista.com/apertura/empresas/la-historia-detras-de-la-provoleta-la-invento-un-italiano-en-cordoba-y-termino-con-un-juicio",
  "k": "Prensa"
 },
 "S34": {
  "t": "El Cronista (Apertura): La historia detrás de Branca",
  "u": "https://www.cronista.com/apertura/empresas/la-historia-detras-de-branca-la-creacion-de-un-boticario-que-solo-se-fabrica-en-italia-y-argentina",
  "k": "Prensa"
 },
 "S35": {
  "t": "Wikipedia (en): Pastirma",
  "u": "https://en.wikipedia.org/wiki/Pastirma",
  "k": "Enciclopedia"
 },
 "S36": {
  "t": "La Nación (07/04/2023): Confitería Damasco, más de 70 años",
  "u": "https://www.lanacion.com.ar/lifestyle/mas-de-70-anos-comenzo-como-un-pequeno-almacen-y-hoy-es-el-guardian-de-recetas-artesanales-nid07042023/",
  "k": "Prensa"
 },
 "S37": {
  "t": "AMIA: Los judíos en Argentina",
  "u": "https://artsandculture.google.com/story/VgWBQgRjtBQA8A?hl=es",
  "k": "Institución comunitaria"
 },
 "S38": {
  "t": "Wikipedia (en): History of the Jews in Argentina",
  "u": "https://en.wikipedia.org/wiki/History_of_the_Jews_in_Argentina",
  "k": "Enciclopedia"
 },
 "S39": {
  "t": "Universidad Nacional del Litoral: Emigrantes italianos a la Argentina por regiones, 1880–1929",
  "u": "https://www.fhuc.unl.edu.ar/portalgringo/crear/gringa/itinerarios/pdf/tesis_lebihan.pdf",
  "k": "Universidad"
 },
 "S40": {
  "t": "EIAL: artículo sobre la comunidad armenia de Buenos Aires",
  "u": "https://eialonline.org/index.php/eial/article/download/658/619/2548",
  "k": "Revista académica"
 },
 "S41": {
  "t": "Embajada de Armenia: Información general — comunidad armenia",
  "u": "https://argentina.mfa.am/es/community-overview",
  "k": "Organismo público"
 },
 "S42": {
  "t": "Wikipedia (en): Koreans in Argentina",
  "u": "https://en.wikipedia.org/wiki/Koreans_in_Argentina",
  "k": "Enciclopedia"
 },
 "S43": {
  "t": "INADI / Argentina.gob.ar: Hacia un plan nacional contra la discriminación",
  "u": "https://www.argentina.gob.ar/sites/default/files/hacia_un_plan_nacional_contra_la_discriminacion.pdf",
  "k": "Organismo público"
 },
 "S44": {
  "t": "Germes Castro, O. y Hansman, S. (2023): Tradiciones culinarias e historias familiares de la migración askenazí en la Argentina. Arquivo Maaravi 17(32)",
  "u": "https://periodicos.ufmg.br/index.php/maaravi/article/view/45599",
  "k": "Revista académica"
 },
 "S45": {
  "t": "EIAL: artículo sobre los judíos de Alepo en Buenos Aires",
  "u": "https://eialonline.org/index.php/eial/article/download/996/1031/3966",
  "k": "Revista académica"
 },
 "S47": {
  "t": "Parlamentario.com: Promulgan la ley que establece el Día Nacional del Kimchi (Ley 27.720)",
  "u": "https://www.parlamentario.com/tag/dia-nacional-del-kimchi/",
  "k": "Prensa parlamentaria"
 },
 "S48": {
  "t": "Infobae, 07/10/2021: El Senado aprobó la creación del Día Nacional del Kimchi",
  "u": "https://www.infobae.com/politica/2021/10/07/en-la-primera-sesion-presencial-tras-un-ano-y-medio-el-senado-aprobo-la-creacion-del-dia-nacional-del-kimchi-en-la-argentina/",
  "k": "Prensa"
 },
 "S46": {
  "t": "Facing History & Ourselves: How Armenians in Aleppo aided deported Anatolian Armenians",
  "u": "https://www.facinghistory.org/resource-library/how-armenians-aleppo-aided-deported-anatolian-armenians",
  "k": "Recurso educativo"
 },
 "N01": {
  "t": "E. Zanoni, Bridge to Argentina: Pasta",
  "u": "https://bridgetoargentina.com/pasta/",
  "k": "Historiadora · recurso educativo"
 },
 "N02": {
  "t": "MAGyP, Alimentos Argentinos: Pastas alimenticias (semolín de trigo candeal)",
  "u": "https://alimentosargentinos.magyp.gob.ar/contenido/revista/pdfs/57/57_07_PASTASALIM.pdf",
  "k": "Organismo público"
 },
 "N04": {
  "t": "La Nación (2024): Empezó el Pésaj, según el rabino de la AMIA",
  "u": "https://www.lanacion.com.ar/sociedad/empezo-el-pesaj-cual-es-el-significado-y-como-se-saluda-segun-el-rabino-de-la-amia-nid24042024/",
  "k": "Prensa"
 },
 "N05": {
  "t": "Gobierno de Mendoza, Catálogo de economía social: Krein picante",
  "u": "https://www.mendoza.gov.ar/catalogoeconomiasocial/producto/krein",
  "k": "Organismo público"
 },
 "N06": {
  "t": "Página/12, Radar (2014): Mishiguene",
  "u": "https://www.pagina12.com.ar/diario/suplementos/radar/18-10230-2014-12-07.html",
  "k": "Prensa"
 },
 "N07": {
  "t": "Forward: Knishes and Empanadas in Buenos Aires",
  "u": "https://forward.com/food/152921/knishes-and-empanadas-in-buenos-aires/",
  "k": "Prensa"
 },
 "N08": {
  "t": "La Nación: Mazel tov (la papa en la cocina judía)",
  "u": "https://www.lanacion.com.ar/lifestyle/mazel-tov-felicidades-nid1827207/",
  "k": "Prensa"
 },
 "N09": {
  "t": "El Economista (2022): Cocina judía, una gastronomía en auge en Buenos Aires",
  "u": "https://eleconomista.com.ar/sociedad-redes/cocina-judia-una-gastronomia-auge-buenos-aires-n57703",
  "k": "Prensa"
 },
 "N10": {
  "t": "AMIA en Google Arts & Culture: Flavors of Jewish Cuisine in Argentina",
  "u": "https://artsandculture.google.com/story/EgVBTihGWuzrJA",
  "k": "Institución comunitaria"
 },
 "N11": {
  "t": "Bichos de Campo (2024): Molinos Sytari, firma cordobesa que mira a la comunidad árabe",
  "u": "https://bichosdecampo.com/?p=176281",
  "k": "Prensa agropecuaria"
 },
 "N12": {
  "t": "Caras (Perfil): Qué es la cocina armenia y sus platos tradicionales",
  "u": "https://caras.perfil.com/noticias/gourmet/cocina-armenia-cuales-son-platos-tradicionales-que-combinan-sabores-mediterraneo-oriente-proximo.phtml",
  "k": "Prensa"
 },
 "N13": {
  "t": "Noticias Perfil (2025): Restaurante Armenia, cuatro décadas de historia",
  "u": "https://noticias.perfil.com/noticias/restaurante/sabores-de-armenia-en-buenos-aires-cuatro-decadas-de-historia.phtml",
  "k": "Prensa"
 },
 "N14": {
  "t": "Turismo Buenos Aires: Almuerzo coreano en Flores",
  "u": "https://turismo.buenosaires.gob.ar/es/atractivo/1230-h-almuerzo-coreano-en-flores",
  "k": "Organismo público"
 },
 "N15": {
  "t": "Tiempo Argentino: Corea del centro de mesa",
  "u": "https://www.tiempoar.com.ar/nota/corea-del-centro-de-mesa",
  "k": "Prensa"
 },
 "N16": {
  "t": "El Cronista (2024): Semana de la Gastronomía Coreana",
  "u": "https://www.cronista.com/clase/gourmet/semana-de-la-gastronomia-coreana-2024-promociones-locales-adheridos-y-platos-tradicionales/",
  "k": "Prensa"
 },
 "N18": {
  "t": "iProfesional (2026): Furor por la cocina coreana (bulgogi)",
  "u": "https://www.iprofesional.com/guia/362347-furor-por-cocina-coreana-que-platos-pedir-y-en-que-restaurantes",
  "k": "Prensa"
 },
 "N19": {
  "t": "La Nación (2025): Pésaj en clave gourmet (guefilte con jrein y pepinillos)",
  "u": "https://www.lanacion.com.ar/que-sale/pesaj-en-clave-gourmet-platos-tipicos-y-reinterpretaciones-para-celebrar-las-pascuas-judias-nid11042025/",
  "k": "Prensa"
 }
}
};
