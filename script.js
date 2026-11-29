// LEGÍTIMO 4x4 (Naira Tg8597/8623, 29/11): o app original app-8765 agora le
// a Biblia de biblia.js (window.BIBLIA: PT Almeida 1911, EN KJV, ES RV1909) e as
// 16 licoes de licoes.js (window.LICOES: 4 licoes x 4 idades, texto revisado da Naira).
const bibleData = window.BIBLIA || [];
const LIC = window.LICOES || { series: [], idades: [], ordem: [], licoes: {} };
const SERIES = Object.fromEntries(LIC.series.map((s) => [s.id, s]));

// Piloto 6-10 do Nascimento (texto auditado): vira abas extras da licao nasc-7.
const pilotModules = {
  "nasc-jesus-pt": {
    historia: `<p class="eyebrow">Lição auditada - 6 a 10 anos - PT-BR - Almeida 1911</p><h2>O nascimento de Jesus</h2><p>Uma viagem enorme, um rei com medo e uma fuga de madrugada - e nada disso atrapalhou, porque Deus já cuidava de Jesus antes mesmo de Ele nascer.</p><ol class="story"><li><b>Nazaré.</b> O anjo Gabriel aparece a Maria acordada; ela pergunta, ouve a resposta e aceita: "eis aqui a serva do Senhor".<small>Lucas 1.26-38</small></li><li><b>O sonho de José.</b> Um anjo fala a José dentro de um sonho; ele acorda e obedece em tudo, sem discutir nem adiar.<small>Mateus 1.18-25</small></li><li><b>Viagem a Belém.</b> Um decreto do imperador manda recensear o povo. A família de José vem de Davi, então vão a Belém. Não há lugar, e o menino é posto numa manjedoura.<small>Lucas 2.1-7</small></li><li><b>Os pastores.</b> De noite, no campo, o anjo anuncia o Salvador; uma multidão celestial louva a Deus. Os pastores vão depressa e acham tudo como foi dito.<small>Lucas 2.8-20</small></li><li><b>Os magos e Herodes.</b> Homens do Oriente seguem uma estrela até Jerusalém. Herodes se perturba. Eles encontram o menino numa casa, o adoram e abrem ouro, incenso e mirra.<small>Mateus 2.1-12</small></li><li><b>Fuga e volta.</b> Avisado em sonho, José parte de madrugada para o Egito. Depois da morte de Herodes, a família volta e vai morar em Nazaré.<small>Mateus 2.13-23</small></li></ol><p class="note">Texto bíblico da lição auditada. O cheiro, a palha e os animais da manjedoura são <span class="tag">dramatização</span> - Lucas 2.7 diz apenas que não havia lugar e que o menino foi posto numa manjedoura.</p>`,
    cenas: `<p class="eyebrow">6 cenas ilustradas</p><h2>Plano de cenas</h2><div class="scenes"><div class="scene"><span>01</span><strong>Gabriel e Maria em Nazaré</strong><small>Foco: o rosto de Maria ouvindo o anjo</small></div><div class="scene"><span>02</span><strong>O sonho de José</strong><small>Foco: José adormecido, a luz do anjo</small></div><div class="scene"><span>03</span><strong>A estrada até Belém</strong><small>Foco: os dois pequenos numa estrada larga</small></div><div class="scene"><span>04</span><strong>A manjedoura</strong><small>Foco: o menino enrolado em panos</small></div><div class="scene"><span>05</span><strong>O anúncio aos pastores</strong><small>Foco: a luz rompendo o campo escuro</small></div><div class="scene"><span>06</span><strong>A casa dos magos</strong><small>Foco: os tesouros abertos diante do menino</small></div></div><p class="note">Ilustrações <span class="tag">pendente: método de arte</span>. Não mostrar os magos como três reis nem junto da manjedoura (Mateus 2.11 diz "casa"). <span class="tag">dramatização</span>: número de animais e roupa de figurantes.</p>`,
    mapa: `<p class="eyebrow">Mapa da história</p><h2>Seis lugares para percorrer</h2><div class="route"><div><span>1</span><strong>Nazaré</strong></div><div><span>2</span><strong>Belém</strong></div><div><span>3</span><strong>Jerusalém</strong></div><div><span>4</span><strong>Belém</strong></div><div><span>5</span><strong>Egito</strong></div><div><span>6</span><strong>Nazaré</strong></div></div><p>Em cada ponto, conte o que aconteceu ali: o anúncio a Maria (Nazaré), o nascimento (Belém), a pergunta dos magos (Jerusalém), o encontro na casa (Belém), a fuga (Egito) e a volta (Nazaré).</p><p>Miqueias 5.2: Belém foi anunciada séculos antes como a cidade de onde viria aquele que governaria Israel (Mateus 2.4-6).</p>`,
    contexto: `<h2>Leia com cuidado</h2><div class="contexts"><article><b>Quatro relatos, dois nascimentos</b><p>Mateus, Marcos, Lucas e João contam a vida de Jesus; só Mateus e Lucas narram o nascimento. Mateus conta pelo lado de José; Lucas, pelo lado de Maria.</p></article><article><b>Anjo acordada, anjo em sonho</b><p>A Maria o anjo aparece acordada, e ela conversa (Lucas 1.28-38). A José o anjo aparece sempre em sonho, e ele nunca responde - só acorda e faz (Mateus 1.20; 2.13; 2.19).</p></article><article><b>O que o texto não diz</b><p>Lucas 2.7 não cita estábulo, animais nem dono de hospedaria. Mateus não diz que os magos eram três, nem reis, nem que chegaram na noite dos pastores.</p></article></div>`,
    desafio: `<p class="eyebrow">Tela de desafio</p><h2>O que a Bíblia não diz?</h2><p>Procure cada frase no texto bíblico antes de responder. As três são falsas.</p><ul class="checks"><li>Eram três reis magos, chamados Belchior, Gaspar e Baltazar.<small>Conferir: Mateus 2.1 e 2.11</small></li><li>Os homens do Oriente chegaram a manjedoura na mesma noite dos pastores.<small>Conferir: Mateus 2.11 e Lucas 2.16</small></li><li>O dono da hospedaria mandou a família embora.<small>Conferir: Lucas 2.7</small></li></ul><p class="note">Para fechar: por que aprendemos essas coisas se elas não estão escritas? Qual é a melhor maneira de saber se algo é verdade?</p>`,
    quiz: `<p class="eyebrow">Mini quiz</p><h2>Quatro perguntas</h2><ol class="story"><li>Quem apareceu a Maria em Nazaré? <b>O anjo Gabriel.</b><small>Lucas 1.26-27</small></li><li>Como o anjo falou com José? <b>Dentro de um sonho.</b><small>Mateus 1.20</small></li><li>Onde os magos encontraram o menino? <b>Numa casa, não na manjedoura.</b><small>Mateus 2.11</small></li><li>Para onde a família fugiu por causa de Herodes? <b>Para o Egito.</b><small>Mateus 2.13-14</small></li></ol>`,
    conversa: `<p class="eyebrow">Conversa em família</p><h2>Uma pergunta para abrir</h2><blockquote>"Olhando esse caminho todo - Nazaré, Belém, Egito, Nazaré de novo - quantas vezes a família teve que mudar de lugar por causa de um aviso de Deus?"</blockquote><p>Depois: Deus deu a notícia primeiro a uns pastores que trabalhavam de noite, e não aos reis nem aos ricos. Por que será que Ele escolheu assim?</p>`,
    missao: `<p class="eyebrow">Missão fora da tela</p><h2>Olhar para quem passa despercebido</h2><p>Nesta semana, junto com um adulto, escolha uma pessoa que quase ninguém nota - alguém que limpa, vigia ou atende - e faça algo concreto por ela: um bilhete de agradecimento, um lanche, uma ajuda.</p>`,
  },
};
const PILOT = Object.assign({}, window.EXTRAS || {}, { "nasc-7": pilotModules["nasc-jesus-pt"] });

// Midia real: audios Luz 15-18 + podcasts + videos nasc-7/temp-7.
const MEDIA = [
  { lesson: "luz-15", type: "podcast", format: "audio", src: "./media/luz-15-etapa-1.mp3", title: { pt: "A Criação e a Luz Verdadeira · 15-18 · Etapa 1", en: "Creation and the True Light · 15-18 · Part 1", es: "La Creación y la Luz Verdadera · 15-18 · Etapa 1" }, status: "ok" },
  { lesson: "luz-15", type: "podcast", format: "audio", src: "./media/luz-15-etapa-2.mp3", title: { pt: "A Criação e a Luz Verdadeira · 15-18 · Etapa 2", en: "Creation and the True Light · 15-18 · Part 2", es: "La Creación y la Luz Verdadera · 15-18 · Etapa 2" }, status: "ok" },
  // EM CONFERENCIA, arquivo ausente: { lesson: "luz-15", type: "podcast", format: "audio", src: "./media/luz-15-podcast-pt.m4a", title: { pt: "Podcast · A Criação e a primeira luz · A luz do mundo antes do sol · 15-18 (PT)", en: "Podcast · Creation and the first light · The light of the world before the sun · 15-18 (PT)", es: "Podcast · La Creación y la primera luz · La luz del mundo antes del sol · 15-18 (PT)" }, status: "pendente" },
  // EM CONFERENCIA, arquivo ausente: { lesson: "luz-15", type: "podcast", format: "audio", src: "./media/luz-15-podcast-en.m4a", title: { pt: "Podcast · A Criação e a primeira luz · The Light Before the Sun · 15-18 (EN)", en: "Podcast · Creation and the first light · The Light Before the Sun · 15-18 (EN)", es: "Podcast · La Creación y la primera luz · The Light Before the Sun · 15-18 (EN)" }, status: "pendente" },
  // EM CONFERENCIA, arquivo ausente: { lesson: "nasc-7", serie: "nasc", type: "video", format: "video", src: "./media/nasc-7-video.mp4", title: { pt: "Vídeo · Nascimento de Jesus · Rei nascido numa manjedoura · 7-10", en: "Video · The Birth of Jesus · A King born in a manger · 7-10 (PT)", es: "Video · El Nacimiento de Jesús · Rey nacido en un pesebre · 7-10 (PT)" }, status: "pendente" },
  // EM CONFERENCIA, arquivo ausente: { lesson: "temp-7", serie: "temp", type: "video", format: "video", src: "./media/temp-7-video.mp4", title: { pt: "Vídeo · Jesus e a tempestade · Jesus acalma a tempestade · 7-10", en: "Video · Jesus and the storm · Jesus calms the storm · 7-10 (PT)", es: "Video · Jesús y la tempestad · Jesús calma la tempestad · 7-10 (PT)" }, status: "pendente" },
  ...LIC.series.filter((s) => s.id === "luz" || s.id === "dan").map((s) => ({ lesson: "", serie: s.id, type: "video", format: "video", src: "", title: s.titulo, status: "planned" })),
];

const T = {
  pt: {
    nav: { bible: "Bíblia", reader: "Leitura", lessons: "MERGULHANDO NA PALAVRA", media: "Mídia", path: "Minha trilha", access: "Acesso", admin: "Painel", preflight: "Preflight" },
    kick: { reader: "Modo leitura", lessons: "4 mergulhos × 4 idades", media: "Áudios e vídeos", path: "Sequência de estudo", access: "Produto internacional", admin: "Dados locais", preflight: "Checklist técnico" },
    brandSub: "Bíblia e mergulhos em contexto", bookmark: "Marcador", savedHere: "Salvo neste dispositivo", continue: "Continuar leitura", search: "Buscar", searchPh: "Livro, mergulho ou tema", lang: "Idioma",
    all: "Todos", allAges: "Todas", old: "Antigo", new: "Novo", openBookmark: "Abrir marcador", oldT: "Antigo Testamento", newT: "Novo Testamento",
    readChapter: "Ler capítulo", usedIn: (n) => (n ? "Usado em " + n + (n === 1 ? " mergulho" : " mergulhos") : "Leitura"),
    back: "Voltar", backLesson: "Voltar ao mergulho", prev: "Anterior", next: "Próximo", mark: "Marcador", copy: "Copiar", fav: "Favorito",
    years: "anos", open: "Abrir mergulho", done: "Feito", markDone: "Marcar feito", undone: "Desmarcar", noLesson: "Nenhum mergulho para este filtro.", noChapter: "Nenhum capítulo para este filtro.",
    tabs: { inicio: "Para começar", historia: "A história", biblia: "Na Bíblia", desafio: "Desafio", aprend: "Aprendemos", orar: "Oração", diario: "Mergulho no mistério", midia: "Vídeo e podcast", midiaPod: "Podcast", midiaVid: "Vídeo", mapa: "Mapa", contexto: "Contexto", quiz: "Quiz", conversa: "Conversa", missao: "Missão" },
    answers: "Ver respostas", central: "Frase central", passage: "Passagem", refsHelp: "Toque numa referência para ler o versículo na Bíblia, destacado.",
    diaryHelp: "Mergulho no mistério é o seu diário. Aqui é o seu tempo em secreto, em que você conversa com o Espírito Santo e anota tudo o que Ele traz ao seu coração. Fica salvo só neste aparelho.", diaryPh: "Hoje eu aprendi que...", saved: "Salvo", empty: "Esta parte ainda não foi escrita nesta faixa.", soon: "O vídeo e o podcast desta lição estão sendo preparados e chegam em breve.", soonPod: "O podcast desta lição está sendo preparado e chega em breve.", soonVid: "O vídeo desta lição está sendo preparado e chega em breve.",
    trans: "", lessonsWord: "MERGULHANDO NA PALAVRA", progress: "Progresso", languages: "Idiomas", doneLocal: "feitos neste aparelho",
    chapters: "Capítulos", testaments: "Testamentos", favs: "Favoritos", offline: "no app, offline", oldnew: "antigo e novo", local: "salvos localmente",
    audios: "Áudios", videos: "Vídeos", planned: "em preparação", ready: "pronto", videoOf: "Vídeo do mergulho",
    pathTitle: "4 mergulhos × 4 idades", pathText: (d) => d + " de 16 mergulhos feitos neste aparelho.", summaryNone: "Este capítulo aparece nos mergulhos:", summaryNoLessons: "Resumo ainda não escrito para este capítulo.",
    copied: "Copiado.",
  },

  en: {
    nav: { bible: "Bible", reader: "Reading", lessons: "DIVING INTO THE WORD", media: "Media", path: "My path", access: "Access", admin: "Panel", preflight: "Preflight" },
    kick: { reader: "Reading mode", lessons: "4 dives × 4 ages", media: "Audio and video", path: "Study sequence", access: "International product", admin: "Local data", preflight: "Technical checklist" },
    brandSub: "Bible and dives in context", bookmark: "Bookmark", savedHere: "Saved on this device", continue: "Continue reading", search: "Search", searchPh: "Book, dive or theme", lang: "Language",
    all: "All", allAges: "All", old: "Old", new: "New", openBookmark: "Open bookmark", oldT: "Old Testament", newT: "New Testament",
    readChapter: "Read chapter", usedIn: (n) => (n ? "Used in " + n + (n === 1 ? " dive" : " dives") : "Reading"),
    back: "Back", backLesson: "Back to the dive", prev: "Previous", next: "Next", mark: "Bookmark", copy: "Copy", fav: "Favorite",
    years: "years", open: "Open dive", done: "Done", markDone: "Mark done", undone: "Unmark", noLesson: "No dives for this filter.", noChapter: "No chapters for this filter.",
    tabs: { inicio: "Getting started", historia: "The story", biblia: "In the Bible", desafio: "Challenge", aprend: "What we learned", orar: "Prayer", diario: "Into the mystery", midia: "Video and podcast", midiaPod: "Podcast", midiaVid: "Video", mapa: "Map", contexto: "Context", quiz: "Quiz", conversa: "Talk", missao: "Mission" },
    answers: "Show answers", central: "Key sentence", passage: "Passage", refsHelp: "Tap a reference to read the highlighted verse in the Bible.",
    diaryHelp: "Into the mystery is your journal. This is your secret time to talk with the Holy Spirit and write down everything He brings to your heart. It is saved only on this device.", diaryPh: "Today I learned that...", saved: "Saved", empty: "This part has not been written for this age group yet.", soon: "The video and podcast for this lesson are being prepared and are coming soon.", soonPod: "The podcast for this lesson is being prepared and is coming soon.", soonVid: "The video for this lesson is being prepared and is coming soon.",
    transOk: "English translation of the dive, under review. Bible verses: KJV.", trans: "Translation of the dive text is under review: the text below is in Portuguese. Bible verses are in English (KJV).", lessonsWord: "DIVING INTO THE WORD", progress: "Progress", languages: "Languages", doneLocal: "done on this device",
    chapters: "Chapters", testaments: "Testaments", favs: "Favorites", offline: "in the app, offline", oldnew: "old and new", local: "saved locally",
    audios: "Audio", videos: "Videos", planned: "in preparation", ready: "ready", videoOf: "Dive video",
    pathTitle: "4 dives × 4 ages", pathText: (d) => d + " of 16 dives done on this device.", summaryNone: "This chapter appears in the dives:", summaryNoLessons: "Summary not written yet for this chapter.",
    copied: "Copied.",
  },

  es: {
    nav: { bible: "Biblia", reader: "Lectura", lessons: "SUMERGIDOS EN LA PALABRA", media: "Medios", path: "Mi camino", access: "Acceso", admin: "Panel", preflight: "Preflight" },
    kick: { reader: "Modo lectura", lessons: "4 inmersiones × 4 edades", media: "Audios y videos", path: "Secuencia de estudio", access: "Producto internacional", admin: "Datos locales", preflight: "Lista técnica" },
    brandSub: "Biblia e inmersiones en contexto", bookmark: "Marcador", savedHere: "Guardado en este dispositivo", continue: "Seguir leyendo", search: "Buscar", searchPh: "Libro, inmersión o tema", lang: "Idioma",
    all: "Todos", allAges: "Todas", old: "Antiguo", new: "Nuevo", openBookmark: "Abrir marcador", oldT: "Antiguo Testamento", newT: "Nuevo Testamento",
    readChapter: "Leer capítulo", usedIn: (n) => (n ? "Usado en " + n + (n === 1 ? " inmersión" : " inmersiones") : "Lectura"),
    back: "Volver", backLesson: "Volver a la inmersión", prev: "Anterior", next: "Siguiente", mark: "Marcador", copy: "Copiar", fav: "Favorito",
    years: "años", open: "Abrir inmersión", done: "Hecha", markDone: "Marcar hecha", undone: "Desmarcar", noLesson: "Ninguna inmersión para este filtro.", noChapter: "Ningún capítulo para este filtro.",
    tabs: { inicio: "Para empezar", historia: "La historia", biblia: "En la Biblia", desafio: "Desafío", aprend: "Aprendimos", orar: "Oración", diario: "Inmersión en el misterio", midia: "Video y podcast", midiaPod: "Podcast", midiaVid: "Video", mapa: "Mapa", contexto: "Contexto", quiz: "Quiz", conversa: "Conversación", missao: "Misión" },
    answers: "Ver respuestas", central: "Frase central", passage: "Pasaje", refsHelp: "Toca una referencia para leer el versículo destacado en la Biblia.",
    diaryHelp: "Inmersión en el misterio es tu diario. Aquí es tu tiempo en lo secreto, donde conversas con el Espíritu Santo y anotas todo lo que Él trae a tu corazón. Se guarda solo en este dispositivo.", diaryPh: "Hoy aprendí que...", saved: "Guardado", empty: "Esta parte aún no fue escrita para esta edad.", soon: "El video y el podcast de esta lección se están preparando y llegan pronto.", soonPod: "El podcast de esta lección se está preparando y llega pronto.", soonVid: "El video de esta lección se está preparando y llega pronto.",
    trans: "Traducción del texto de la inmersión en revisión: el texto de abajo está en portugués. Los versículos están en español (RV 1909).", lessonsWord: "SUMERGIDOS EN LA PALABRA", progress: "Progreso", languages: "Idiomas", doneLocal: "hechas en este dispositivo",
    chapters: "Capítulos", testaments: "Testamentos", favs: "Favoritos", offline: "en la app, sin conexión", oldnew: "antiguo y nuevo", local: "guardados localmente",
    audios: "Audios", videos: "Videos", planned: "en preparación", ready: "listo", videoOf: "Video de la inmersión",
    pathTitle: "4 inmersiones × 4 edades", pathText: (d) => d + " de 16 inmersiones hechas en este dispositivo.", summaryNone: "Este capítulo aparece en las inmersiones:", summaryNoLessons: "Resumen aún no escrito para este capítulo.",
    copied: "Copiado.",
  },
};
const t = () => T[state.language] || T.pt;
const L3 = (obj) => (obj ? obj[state.language] || obj.pt || "" : "");


const state = {
  view: "lessons",
  testament: "all",
  mediaType: "all",
  podcastFormat: "all",
  query: "",
  lessonSerie: "all",
  lessonAge: "all",
  language: localStorage.getItem("bible-atmos-language") || "pt",
  theme: localStorage.getItem("bible-atmos-theme") || "light",
  plan: "individual",
  loggedIn: false,
  activeIndex: 0,
  highlight: null,
  returnLesson: null,
  watched: loadWatched(),
  favoriteChapters: JSON.parse(localStorage.getItem("bible-atmos-favorites") || "[]"),
  blue: loadBlueLight(),
  veil: loadVeil(),
  activeModulePanel: "inicio",
  activeModuleLesson: null,
};

const preflightItems = [
  { status: "ok", label: "Bíblia", text: "132 capítulos citados nas 16 lições, em PT (Almeida 1911), EN (KJV) e ES (RV 1909), domínio público." },
  { status: "ok", label: "Lições 4x4", text: "16 lições (Luz Verdadeira, Nascimento, Tempestade, Daniel 6) x (3-6, 7-10, 11-14, 15-18), texto revisado da Naira." },
  { status: "warn", label: "Tradução", text: "Corpo das lições em EN/ES em revisão: aparece em português, com aviso. Títulos, frase central e Bíblia já traduzidos." },
  { status: "warn", label: "Vídeos", text: "Vídeos das lições em preparação." },
];

function loadWatched() {
  try { return JSON.parse(localStorage.getItem("cv-feitas") || "[]"); } catch { return []; }
}
function saveWatched() {
  localStorage.setItem("cv-feitas", JSON.stringify(state.watched));
}

function getBookmark() {
  return JSON.parse(localStorage.getItem("bible-atmos-bookmark") || '{"book":"GEN","chapter":1}');
}

function saveBookmark(book, chapter) {
  localStorage.setItem("bible-atmos-bookmark", JSON.stringify({ book, chapter }));
  renderBookmarkLabel();
}

function loadBlueLight() {
  try {
    const saved = JSON.parse(localStorage.getItem("bible-atmos-bluelight") || "null");
    if (saved && typeof saved === "object") {
      return { on: Boolean(saved.on), level: Number.isFinite(saved.level) ? saved.level : 0 };
    }
  } catch (error) {
    console.log("bluelight parse", error);
  }
  // Naira 09/09 (7a rodada): sem valor salvo, a luz azul comeca DESLIGADA (nivel 0).
  // Antes o fallback 35 fazia applyBlueLight() ligar o ambar sozinho (level > 0).
  return { on: false, level: 0 };
}

function saveBlueLight() {
  localStorage.setItem("bible-atmos-bluelight", JSON.stringify(state.blue));
}

// Correcao #5: overlay quente com potencia real (mix-blend no CSS).
function applyBlueLight({ persist = true } = {}) {
  const overlay = document.getElementById("blueLight");
  const level = document.getElementById("blueLightLevel");
  // Naira 09/09: sem botao liga/desliga - a propria regua manda (0 = desligado).
  // Filtro bem mais suave, sem mix-blend: nivel 50 ~= .10, nivel 100 ~= .17.
  // So um aquecimento discreto, nao distorce a cor da tela.
  state.blue.on = state.blue.level > 0;
  const opacity = state.blue.on ? (0.03 + state.blue.level / 100 * 0.14) : 0;
  overlay.style.opacity = opacity.toFixed(3);
  overlay.hidden = !state.blue.on;
  // Espelha a opacidade numa CSS var: o #blueLight sozinho (z-index 40) nao
  // alcanca uma licao aberta com showModal() - o dialog sobe pro top layer.
  // Os pseudo-elementos .module-dialog::after & cia leem esta var.
  document.documentElement.style.setProperty("--blue-opacity", opacity.toFixed(3));
  if (level.value !== String(state.blue.level)) level.value = String(state.blue.level);
  if (persist) saveBlueLight();
}

function setBlueLight(on, options) {
  state.blue.on = Boolean(on);
  applyBlueLight(options);
}

function setBlueLevel(level) {
  state.blue.level = Math.max(0, Math.min(100, Number(level) || 0));
  applyBlueLight();
}

// Barra Clean<->Dark (Naira 09/09; 10a rodada 09/09: refeita com potencia real).
// Antes: veu branco so no Dia (nunca escurecia) + veu preto so no Noite, cada um
// preso num gradiente do <body> - efeito ~10%, "so na borda". Agora e UM overlay
// unico bipolar (#veilLayer, fixo, igual ao da luz azul), independente de tema:
//   nivel 50 = neutro (sem veu) | <50 clareia (veu BRANCO) | >50 escurece (veu PRETO).
// Os mesmos --veil-color/--veil-opacity alimentam os pseudos dos dialogos, entao
// a licao aberta escurece/clareia junto com a pagina - 100% em qualquer tela.
function loadVeil() {
  try {
    const saved = JSON.parse(localStorage.getItem("bible-atmos-veil") || "null");
    if (saved && typeof saved === "object" && Number.isFinite(saved.level)) {
      return { level: Math.max(0, Math.min(100, saved.level)) };
    }
  } catch (error) {
    console.log("veil parse", error);
  }
  // 44 ~= o veu branco leve (.066) que o Dia abria antes; slider vivo nos 2 lados.
  return { level: 44 };
}

function saveVeil() {
  localStorage.setItem("bible-atmos-veil", JSON.stringify(state.veil));
}

// level: 0 = clean total (branco .55), 50 = neutro (0), 100 = dark total (preto .72).
function veilLayer(level) {
  if (level < 50) {
    return { color: "255, 255, 255", opacity: ((50 - level) / 50) * 0.55 };
  }
  return { color: "9, 12, 15", opacity: ((level - 50) / 50) * 0.72 };
}

function applyVeil({ persist = true } = {}) {
  const root = document.documentElement;
  const range = document.getElementById("veilLevel");
  const layer = veilLayer(state.veil.level);
  root.style.setProperty("--veil-color", layer.color);
  root.style.setProperty("--veil-opacity", layer.opacity.toFixed(3));
  if (range && range.value !== String(state.veil.level)) range.value = String(state.veil.level);
  if (persist) saveVeil();
}

function setVeilLevel(level) {
  state.veil.level = Math.max(0, Math.min(100, Number(level) || 0));
  applyVeil();
}


// ---------- Licoes 4x4 ----------
function getLesson(id) {
  return LIC.licoes[id];
}
// Tg1264: 3-10 so video; 11-14 video e podcast; 15-18 so podcast.
function mediaKind(id) {
  const l = getLesson(id), a = l ? String(l.idade) : "";
  return (a === "3-6" || a === "7-10") ? "vid" : a === "11-14" ? "both" : "pod";
}
function mediaLabel(tr, id) { const k = mediaKind(id); return k === "vid" ? tr.tabs.midiaVid : k === "both" ? tr.tabs.midia : tr.tabs.midiaPod; }
function mediaSoon(tr, id) { const k = mediaKind(id); return k === "vid" ? tr.soonVid : k === "both" ? tr.soon : tr.soonPod; }
function isKids(id) {
  const l = getLesson(id);
  return !!l && ["3-6", "7-10", "11-14"].includes(String(l.idade));
}

function diveAge(lesson) {
  const [a, b] = String(lesson.idade).split("-");
  if (state.language === "en") return `DIVING INTO THE WORD, AGES ${a} TO ${b}`;
  if (state.language === "es") return `SUMERGIDOS EN LA PALABRA DE ${a} A ${b} AÑOS`;
  return `MERGULHANDO NA PALAVRA DE ${a} A ${b} ANOS`;
}

function lessonTitle(lesson) {
  return L3(SERIES[lesson.serie] && SERIES[lesson.serie].titulo);
}
function lessonTheme(lesson) {
  return L3(SERIES[lesson.serie] && SERIES[lesson.serie].tema);
}
function lessonPassage(lesson) {
  return state.language === "pt" ? lesson.passagem_pt : L3(SERIES[lesson.serie].passagem);
}
function esc(text) {
  return String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

function lessonTabs(id) {
  const tabs = ["inicio", "historia", "biblia", "desafio", "aprend", "orar", "diario"];
  tabs.push("midia");
  if (PILOT[id]) tabs.push("mapa", "contexto", "quiz", "conversa", "missao");
  return tabs;
}

function chapterIndex(book, chapter) {
  return bibleData.findIndex((item) => item.livro_id === book && item.capitulo === chapter);
}

function refLabel(ref) {
  const index = chapterIndex(ref.b, ref.c);
  const chapter = bibleData[index];
  const name = chapter ? getBookName(chapter) : ref.label;
  if (!ref.v) return `${name} ${ref.c}`;
  const sep = state.language === "pt" ? "." : ":";
  return `${name} ${ref.c}${sep}${ref.v}${ref.v2 && ref.v2 > ref.v ? "-" + ref.v2 : ""}`;
}

function verseText(chapter, verse) {
  const lines = chapter.textos_biblicos[state.language] || chapter.textos_biblicos.pt;
  const line = lines.find((item) => item.split(" ")[0] === String(verse));
  return line ? line.slice(line.indexOf(" ") + 1) : "";
}

function refPreview(ref) {
  const chapter = bibleData[chapterIndex(ref.b, ref.c)];
  if (!chapter || !ref.v) return "";
  const text = verseText(chapter, ref.v);
  return text.length > 150 ? text.slice(0, 147) + "..." : text;
}

const TAB_SUM = {
  inicio: "A porta de entrada da lição. A frase central e a passagem bíblica que vamos mergulhar.",
  historia: "A história bíblica contada parte por parte, para ler com calma.",
  biblia: "Os versículos da lição. Toque em cada um para ler direto na Bíblia.",
  desafio: "Atividade para pensar e conferir no texto bíblico. As respostas ficam no final.",
  aprend: "O resumo do que esta lição nos ensina.",
  orar: "Uma oração para fechar a lição com Deus.",
  diario: "",
  midia: "Para ver e ouvir a lição.",
  mapa: "Os lugares por onde a história passa.",
  contexto: "Detalhes do tempo e do texto bíblico que ajudam a entender melhor a história.",
  quiz: "Perguntas rápidas para ver o que ficou da lição. A resposta certa vem em negrito.",
  conversa: "Perguntas para conversar em família ou no grupo depois da lição.",
  missao: "Uma tarefa prática para viver a lição durante a semana, fora da tela.",
};

function moduleHtml(id, panel) {
  const sum = state.language === "pt" && TAB_SUM[panel] ? `<p class="tab-sum">${TAB_SUM[panel]}</p>` : "";
  return sum + moduleHtmlBody(id, panel);
}

function moduleHtmlBody(id, panel) {
  const base = getLesson(id);
  const trd = base.tr && base.tr[state.language];
  const lesson = trd ? Object.assign({}, base, trd) : base;
  const tr = t();
  const notice = trd ? (tr.transOk ? `<p class="note trans">${tr.transOk}</p>` : "") : (tr.trans ? `<p class="note trans">${tr.trans}</p>` : "");
  const emptyBox = `<p class="note">${tr.empty}</p>`;
  if (PILOT[id] && PILOT[id][panel] && ["mapa", "contexto", "quiz", "conversa", "missao"].includes(panel)) {
    return notice + PILOT[id][panel];
  }
  if (panel === "inicio") {
    return (L3(lesson.frase) ? `<blockquote class="frase"><small>${tr.central}</small>${esc(L3(lesson.frase))}</blockquote>` : "") +
      `<p class="passagem"><b>${tr.passage}:</b> ${esc(lessonPassage(lesson))}</p>` + notice + (lesson.inicio || (PILOT[id] && PILOT[id].inicio) || emptyBox);
  }
  if (panel === "historia") {
    if (!lesson.partes.length) return notice + emptyBox;
    return notice + lesson.partes.map((part, i) =>
      `<section class="parte"><h3><span class="parte-num">${i + 1}</span>${part.t ? esc(part.t) : ""}</h3>${part.h}</section>`).join("");
  }
  if (panel === "biblia") {
    return `<p class="eyebrow">${esc(lessonPassage(lesson))}</p><h2>${tr.tabs.biblia}</h2><p>${tr.refsHelp}</p><div class="refs">` +
      lesson.refs.map((ref, i) => `<button type="button" class="ref-btn" data-ref="${i}"><b>${esc(refLabel(ref))}</b><span>${esc(refPreview(ref))}</span></button>`).join("") + "</div>";
  }
  if (panel === "desafio") {
    return notice + (lesson.desafio || emptyBox) + (lesson.resp ? `<details class="respostas"><summary>${tr.answers}</summary>${lesson.resp}</details>` : "");
  }
  if (panel === "aprend") return notice + (lesson.aprend || emptyBox);
  if (panel === "orar") return notice + (lesson.orar || emptyBox);
  if (panel === "diario") {
    const saved = localStorage.getItem(`cv-diario-${id}`) || "";
    return `<h2>${tr.tabs.diario}</h2><p>${tr.diaryHelp}</p>` +
      `<textarea id="diaryText" class="diary" rows="9" placeholder="${esc(tr.diaryPh)}">${esc(saved)}</textarea><p class="result-text" id="diaryStatus"></p>`;
  }
  if (panel === "midia") {
    const k = mediaKind(id);
    const items = MEDIA.filter((m) => m.lesson === id && m.src && m.status === "ok" && !(k === "vid" && m.format !== "video") && !(k === "pod" && m.format === "video"));
    const head = `<h2>${mediaLabel(tr, id)}</h2>`;
    if (!items.length) return head + `<p>${mediaSoon(tr, id)}</p>`;
    return head + items.map((m) =>
      `<div class="audio-item"><b>${esc(L3(m.title))}</b>${m.format === "video" ? `<video controls playsinline preload="metadata" src="${m.src}"></video>` : `<audio controls preload="none" src="${m.src}"></audio>`}</div>`).join("");
  }
  return emptyBox;
}


function renderModuleNav(id) {
  const nav = document.getElementById("moduleNav");
  const scenes = ["a", "b", "c", "d"];
  nav.replaceChildren(...lessonTabs(id).map((panel, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.panel = panel;
    button.dataset.scene = scenes[i % 4];
    button.textContent = panel === "midia" ? mediaLabel(t(), id) : t().tabs[panel];
    button.addEventListener("click", () => renderModulePanel(panel));
    return button;
  }));
}

function renderModulePanel(panel) {
  const id = state.activeModuleLesson;
  if (!id || !getLesson(id)) return;
  if (!lessonTabs(id).includes(panel)) panel = "inicio";
  state.activeModulePanel = panel;
  const content = document.getElementById("moduleContent");
  content.innerHTML = moduleHtml(id, panel);
  content.scrollTop = 0;
  let sceneLetter = "";
  document.querySelectorAll("#moduleNav button").forEach((button) => {
    const on = button.dataset.panel === panel;
    button.classList.toggle("active", on);
    if (on && button.dataset.scene) sceneLetter = button.dataset.scene;
  });
  const dlg = document.getElementById("lessonModuleDialog");
  if (dlg && sceneLetter) dlg.dataset.scene = sceneLetter;
  content.querySelectorAll(".ref-btn").forEach((button) => {
    button.addEventListener("click", () => openRef(id, getLesson(id).refs[Number(button.dataset.ref)]));
  });
  content.querySelectorAll("a.vref").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const d = link.dataset;
      const v = Number(d.v) || 0;
      openRef(id, { b: d.b, c: Number(d.c), v, v2: Number(d.v2) || v }, panel);
    });
  });
  const diary = document.getElementById("diaryText");
  if (diary) {
    diary.addEventListener("input", () => {
      localStorage.setItem(`cv-diario-${id}`, diary.value);
      document.getElementById("diaryStatus").textContent = `${t().saved} · ${new Date().toLocaleTimeString()}`;
    });
  }
}

function renderModuleHeader(id) {
  const lesson = getLesson(id);
  document.getElementById("moduleMeta").textContent = diveAge(lesson);
  document.getElementById("moduleTitle").textContent = lessonTitle(lesson).toUpperCase();
  const done = document.getElementById("moduleDone");
  done.textContent = state.watched.includes(id) ? `✓ ${t().done}` : t().markDone;
  done.classList.toggle("active", state.watched.includes(id));
}

function openLessonModule(id, panel = "inicio") {
  if (!getLesson(id)) return;
  state.activeModuleLesson = id;
  renderModuleHeader(id);
  renderModuleNav(id);
  renderModulePanel(panel);
  const dlg = document.getElementById("lessonModuleDialog");
  if (!dlg.open) dlg.showModal();
  history.replaceState(null, "", `#lesson=${id}`);
}

function toggleDone(id) {
  const index = state.watched.indexOf(id);
  if (index >= 0) state.watched.splice(index, 1);
  else state.watched.push(id);
  saveWatched();
  renderLessons();
  renderTimeline();
  if (state.activeModuleLesson === id) renderModuleHeader(id);
}

function openRef(id, ref, panel = "biblia") {
  const index = chapterIndex(ref.b, ref.c);
  if (index < 0) return;
  state.returnLesson = { id, panel };
  state.highlight = ref.v ? { book: ref.b, chapter: ref.c, from: ref.v, to: Math.max(ref.v, ref.v2 || ref.v) } : null;
  document.getElementById("lessonModuleDialog").close();
  openChapter(index, { keepHighlight: true });
  const first = document.querySelector("#verseList p.hl");
  if (first) first.scrollIntoView({ block: "center" });
}

function backFromReader() {
  if (state.returnLesson) {
    const back = state.returnLesson;
    state.returnLesson = null;
    state.highlight = null;
    setView("lessons");
    openLessonModule(back.id, back.panel);
    return;
  }
  setView("bible");
}


// ---------- Biblia e telas (base do app-8765) ----------
function getChapter(index = state.activeIndex) {
  return bibleData[index] || bibleData[0];
}
function getBookName(chapter = getChapter()) {
  return chapter.book_names[state.language] || chapter.book_names.pt;
}
function getUi(chapter = getChapter()) {
  return chapter.interface_traducoes[state.language] || chapter.interface_traducoes.pt;
}

function setView(view) {
  if (!document.getElementById(`${view}View`)) return;
  state.view = view;
  document.querySelectorAll(".nav-tab").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  document.querySelectorAll(".view").forEach((section) => section.classList.toggle("active", section.id === `${view}View`));
  const sceneTab = document.querySelector(`.nav-tab[data-view="${view}"]`);
  if (sceneTab && sceneTab.dataset.scene) document.body.dataset.scene = sceneTab.dataset.scene;
  document.getElementById("viewTitle").textContent = t().nav[view];
  document.getElementById("viewKicker").textContent = view === "bible" ? getUi().titulo_app : t().kick[view];
  document.body.classList.toggle("reader-active", view === "reader");
  renderStatus();
  if (view === "reader") renderReader();
  if (view === "lessons") renderLessons();
  if (view === "media") renderMedia();
  if (view === "path") renderTimeline();
}

const SUN_SVG = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#F2B138" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.8" fill="#F2B138" stroke="none"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.5 1.5M16.9 16.9l1.5 1.5M18.4 5.6l-1.5 1.5M7.1 16.9l-1.5 1.5"/></svg>';
const MOON_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M15.4 2.1a9 9 0 1 0 6.5 12.4A7.4 7.4 0 0 1 15.4 2.1z"/></svg>';

function setTheme(theme) {
  state.theme = theme;
  localStorage.setItem("bible-atmos-theme", theme);
  document.documentElement.dataset.theme = theme;
  document.getElementById("themeToggle").innerHTML = theme === "dark" ? MOON_SVG : SUN_SVG;
  applyVeil({ persist: false });
}

function applyStaticText() {
  const tr = t();
  document.documentElement.lang = state.language === "pt" ? "pt-BR" : state.language;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = tr[el.dataset.i18n];
    if (typeof value === "string") el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = tr[el.dataset.i18nPh];
  });
  document.querySelectorAll(".nav-tab").forEach((button) => {
    const label = button.querySelector(".nav-label");
    if (label) label.textContent = tr.nav[button.dataset.view];
  });
  renderSerieFilter();
}

function renderSerieFilter() {
  const box = document.getElementById("serieFilter");
  const items = [{ id: "all", label: t().all }, ...LIC.series.map((s) => ({ id: s.id, label: L3(s.titulo) }))];
  box.replaceChildren(...items.map((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lesson-filter" + (state.lessonSerie === item.id ? " active" : "");
    button.textContent = item.label;
    button.addEventListener("click", () => {
      state.lessonSerie = item.id;
      renderSerieFilter();
      renderLessons();
    });
    return button;
  }));
}

function setLanguage(language) {
  state.language = T[language] ? language : "pt";
  localStorage.setItem("bible-atmos-language", state.language);
  document.getElementById("languageSelect").value = state.language;
  applyStaticText();
  renderBooks();
  renderReader();
  renderBookmarkLabel();
  renderLessons();
  renderTimeline();
  renderMedia();
  renderStatus();
  document.getElementById("viewTitle").textContent = t().nav[state.view];
  document.getElementById("viewKicker").textContent = state.view === "bible" ? getUi().titulo_app : t().kick[state.view];
  const dlg = document.getElementById("lessonModuleDialog");
  if (dlg.open && state.activeModuleLesson) {
    renderModuleHeader(state.activeModuleLesson);
    renderModuleNav(state.activeModuleLesson);
    renderModulePanel(state.activeModulePanel);
  }
}

function openRouteFromHash() {
  const hash = new URLSearchParams(location.hash.replace(/^#/, ""));
  const view = hash.get("view");
  const book = hash.get("book");
  const chapter = Number(hash.get("chapter"));
  const lesson = hash.get("lesson");
  if (book) {
    const index = bibleData.findIndex((item) => item.livro_id === book && (!chapter || item.capitulo === chapter));
    if (index >= 0) state.activeIndex = index;
  }
  if (view) setView(view);
  if (lesson && getLesson(lesson)) {
    setView("lessons");
    requestAnimationFrame(() => openLessonModule(lesson));
  }
}

function updateHash() {
  const chapter = getChapter();
  history.replaceState(null, "", `#view=${state.view}&book=${chapter.livro_id}&chapter=${chapter.capitulo}`);
}

function metric(label, value, note) {
  return `<div class="metric"><span class="eyebrow">${label}</span><strong>${value}</strong><span>${note}</span></div>`;
}

function renderStatus() {
  const tr = t();
  const oldCount = bibleData.filter((item) => item.testament === "old").length;
  const newCount = bibleData.filter((item) => item.testament === "new").length;
  const audios = MEDIA.filter((m) => m.src).length;
  const videos = MEDIA.filter((m) => m.type === "video").length;
  document.getElementById("libraryStatus").innerHTML = metric(tr.chapters, bibleData.length, tr.offline) + metric(tr.testaments, `${oldCount}/${newCount}`, tr.oldnew) + metric(tr.favs, state.favoriteChapters.length, tr.local);
  document.getElementById("lessonStatus").innerHTML = metric(tr.lessonsWord, LIC.ordem.length, tr.kick.lessons) + metric(tr.progress, state.watched.length, tr.doneLocal) + metric(tr.languages, "PT/EN/ES", "Almeida 1911 · KJV · RV 1909");
  document.getElementById("mediaStatus").innerHTML = metric(tr.audios, audios, tr.ready) + metric(tr.videos, videos, tr.planned) + metric(tr.lessonsWord, LIC.ordem.length, tr.kick.lessons);
  document.getElementById("accessStatus").innerHTML = metric("Conta", state.loggedIn ? "Ativa" : "Demo", state.loggedIn ? "professora logada" : "visitante") + metric("Plano", state.plan === "church" ? "Grupo" : "Solo", "checkout simulado") + metric("Missao", "Codigo", "validacao local");
}


function lessonMatches(lesson) {
  const query = state.query.trim().toLowerCase();
  const serieOk = state.lessonSerie === "all" || lesson.serie === state.lessonSerie;
  const ageOk = state.lessonAge === "all" || lesson.idade === state.lessonAge;
  const hay = `${lessonTitle(lesson)} ${lessonTheme(lesson)} ${L3(lesson.frase)} ${lesson.passagem_pt} ${lesson.idade}`.toLowerCase();
  return serieOk && ageOk && (!query || hay.includes(query));
}

function renderLessons() {
  const grid = document.getElementById("lessonGrid");
  const template = document.getElementById("lessonCardTemplate");
  const tr = t();
  const lessons = LIC.ordem.map(getLesson).filter(Boolean).filter(lessonMatches);
  grid.replaceChildren();
  lessons.forEach((lesson) => {
    const node = template.content.firstElementChild.cloneNode(true);
    const done = state.watched.includes(lesson.id);
    node.dataset.tone = SERIES[lesson.serie].tone || "teal";
    if (lesson.serie === LIC.ordem[0].split("-")[0]) node.classList.add("featured");
    node.querySelector("h2").textContent = lessonTitle(lesson).toUpperCase();
    node.querySelector("p").textContent = L3(lesson.frase) || lessonTheme(lesson);
    node.querySelector(".meta-row").innerHTML = `<span class="pill path-age">${diveAge(lesson)}</span><span class="pill">${esc(lessonTheme(lesson))}</span>` + (done ? `<span class="pill">✓ ${tr.done}</span>` : "");
    const primary = node.querySelector(".primary-action");
    primary.textContent = tr.open;
    primary.addEventListener("click", () => openLessonModule(lesson.id));
    const secondary = node.querySelector(".secondary-action");
    secondary.textContent = done ? tr.undone : tr.markDone;
    secondary.addEventListener("click", () => toggleDone(lesson.id));
    grid.appendChild(node);
  });
  if (!lessons.length) {
    const empty = document.createElement("p");
    empty.className = "result-text";
    empty.textContent = tr.noLesson;
    grid.appendChild(empty);
  }
  renderStatus();
}

function renderTimeline() {
  const tr = t();
  const timeline = document.getElementById("timeline");
  const done = LIC.ordem.filter((id) => state.watched.includes(id)).length;
  document.getElementById("pathTitle").textContent = tr.pathTitle;
  document.getElementById("pathText").textContent = tr.pathText(done);
  document.getElementById("pathBar").style.width = `${Math.round((done / LIC.ordem.length) * 100)}%`;
  timeline.replaceChildren(...LIC.series.map((serie, index) => {
    const item = document.createElement("li");
    const ages = LIC.ordem.filter((id) => getLesson(id).serie === serie.id).map((id) => {
      const lesson = getLesson(id);
      const on = state.watched.includes(id);
      return `<button type="button" class="path-age${on ? " active" : ""}" data-lesson="${id}">${on ? "✓ " : ""}${lesson.idade}</button>`;
    }).join("");
    item.innerHTML = `<strong>${index + 1}. ${esc(L3(serie.titulo))}</strong><br><span class="result-text">${esc(L3(serie.tema))}</span><div class="path-ages">${ages}</div>`;
    item.querySelectorAll("button[data-lesson]").forEach((button) => button.addEventListener("click", () => {
      setView("lessons");
      openLessonModule(button.dataset.lesson);
    }));
    return item;
  }));
}

function renderMedia() {
  const tr = t();
  const grid = document.getElementById("mediaGrid");
  const query = state.query.trim().toLowerCase();
  grid.replaceChildren();
  MEDIA
    .filter((item) => state.mediaType === "all" || item.type === state.mediaType)
    .filter((item) => !query || `${L3(item.title)} ${item.type}`.toLowerCase().includes(query))
    .forEach((item) => {
      const card = document.createElement("article");
      card.className = "media-card";
      const typeLabel = item.type === "video" ? tr.videoOf : tr.audios;
      const ready = item.status === "ok" && item.src;
      const player = !ready ? "" : item.format === "video" ? `<video controls playsinline preload="metadata" src="${item.src}"></video>` : `<audio controls preload="none" src="${item.src}"></audio>`;
      card.innerHTML = `
        <div class="media-thumb" data-type="${item.type}" aria-hidden="true"><span>${item.type === "video" ? "▶" : "♪"}</span></div>
        <div class="media-body">
          <span class="eyebrow">${typeLabel}</span>
          <h2>${esc(L3(item.title))}</h2>
          ${player}
          <span class="pill">${ready ? tr.ready : tr.planned}</span>
        </div>`;
      grid.appendChild(card);
    });
}

function renderBooks() {
  const tr = t();
  const grid = document.getElementById("bookGrid");
  const query = state.query.trim().toLowerCase();
  grid.replaceChildren();
  bibleData.forEach((chapter, realIndex) => {
    if (state.testament !== "all" && chapter.testament !== state.testament) return;
    const hay = `${getBookName(chapter)} ${chapter.capitulo} ${chapter.resumos_estaticos[state.language] || ""}`.toLowerCase();
    if (query && !hay.includes(query)) return;
    const card = document.createElement("article");
    card.className = "book-card";
    card.dataset.testament = chapter.testament;
    card.innerHTML = `
      <div class="book-art" aria-hidden="true"><span>${chapter.livro_id}</span></div>
      <div class="book-body">
        <span class="eyebrow">${chapter.testament === "old" ? tr.oldT : tr.newT}</span>
        <h2>${esc(getBookName(chapter))} ${chapter.capitulo}</h2>
        <p>${tr.usedIn((chapter.licoes || []).length)}</p>
        <button type="button">${tr.readChapter}</button>
      </div>`;
    card.querySelector("button").addEventListener("click", () => openChapter(realIndex));
    grid.appendChild(card);
  });
  if (!grid.children.length) {
    const empty = document.createElement("p");
    empty.className = "result-text";
    empty.textContent = tr.noChapter;
    grid.appendChild(empty);
  }
}


function renderReader() {
  const tr = t();
  const chapter = getChapter();
  const ui = getUi(chapter);
  const hl = state.highlight && state.highlight.book === chapter.livro_id && state.highlight.chapter === chapter.capitulo ? state.highlight : null;
  document.getElementById("readerBookMeta").textContent = chapter.testament === "old" ? tr.oldT : tr.newT;
  document.getElementById("readerTitle").textContent = `${getBookName(chapter)} ${chapter.capitulo}`;
  document.getElementById("summaryButton").textContent = ui.botao_resumo;
  document.getElementById("backToLibrary").textContent = state.returnLesson ? tr.backLesson : tr.back;
  document.getElementById("prevChapter").textContent = tr.prev;
  document.getElementById("nextChapter").textContent = tr.next;
  document.getElementById("saveBookmark").textContent = tr.mark;
  document.getElementById("copyChapter").textContent = tr.copy;
  document.getElementById("favoriteChapter").textContent = tr.fav;
  document.getElementById("chapterCount").textContent = `${state.activeIndex + 1} / ${bibleData.length}`;
  document.getElementById("prevChapter").disabled = state.activeIndex === 0;
  document.getElementById("nextChapter").disabled = state.activeIndex === bibleData.length - 1;
  document.getElementById("verseList").replaceChildren(
    ...(chapter.textos_biblicos[state.language] || chapter.textos_biblicos.pt).map((line) => {
      const cut = line.indexOf(" ");
      const number = line.slice(0, cut);
      const p = document.createElement("p");
      const n = Number(number);
      if (hl && n >= hl.from && n <= hl.to) p.classList.add("hl");
      p.innerHTML = `<span>${esc(number)}</span>${esc(line.slice(cut + 1))}`;
      return p;
    })
  );
  document.getElementById("favoriteChapter").classList.toggle("active", state.favoriteChapters.includes(`${chapter.livro_id}-${chapter.capitulo}`));
  if (state.view === "reader") {
    saveBookmark(chapter.livro_id, chapter.capitulo);
    updateHash();
  }
}

function renderBookmarkLabel() {
  const bookmark = getBookmark();
  const chapter = bibleData.find((item) => item.livro_id === bookmark.book && item.capitulo === bookmark.chapter) || bibleData[0];
  document.getElementById("bookmarkLabel").textContent = `${getBookName(chapter)} ${chapter.capitulo}`;
}

function openChapter(index, { keepHighlight = false } = {}) {
  if (!keepHighlight) state.highlight = null;
  state.activeIndex = Math.max(0, Math.min(index, bibleData.length - 1));
  setView("reader");
  document.getElementById("readerStage").scrollTop = 0;
  window.scrollTo(0, 0);
}

function openBookmarkedChapter() {
  const bookmark = getBookmark();
  const index = chapterIndex(bookmark.book, bookmark.chapter);
  state.returnLesson = null;
  openChapter(index >= 0 ? index : 0);
}

function showSummary() {
  const tr = t();
  const chapter = getChapter();
  const ui = getUi(chapter);
  const text = chapter.resumos_estaticos[state.language] || chapter.resumos_estaticos.pt || "";
  document.getElementById("summaryMeta").textContent = `${getBookName(chapter)} ${chapter.capitulo}`;
  document.getElementById("summaryTitle").textContent = `${ui.titulo_resumo} ${chapter.capitulo}`;
  const box = document.getElementById("summaryText");
  const ids = (chapter.licoes || []).filter(getLesson);
  box.innerHTML = (text ? `<p>${esc(text)}</p>` : "") +
    (ids.length ? `<p><b>${tr.summaryNone}</b></p><div class="refs">` + ids.map((id) => {
      const lesson = getLesson(id);
      return `<button type="button" class="ref-btn" data-lesson="${id}"><b>${esc(lessonTitle(lesson).toUpperCase())}</b><span>${diveAge(lesson)}</span></button>`;
    }).join("") + "</div>" : (text ? "" : `<p>${tr.summaryNoLessons}</p>`));
  box.querySelectorAll("button[data-lesson]").forEach((button) => button.addEventListener("click", () => {
    document.getElementById("summaryDialog").close();
    state.returnLesson = null;
    state.highlight = null;
    setView("lessons");
    openLessonModule(button.dataset.lesson);
  }));
  document.getElementById("summaryDialog").showModal();
}

function renderPreflight() {
  const list = document.getElementById("preflightList");
  list.replaceChildren(...preflightItems.map((item) => {
    const row = document.createElement("article");
    row.className = "preflight-item";
    row.innerHTML = `<span class="status ${item.status}">${item.status.toUpperCase()}</span><div><strong>${item.label}</strong><p>${item.text}</p></div>`;
    return row;
  }));
}

function renderDataModel() {
  const list = document.getElementById("dataModelList");
  const rows = ["biblia.js · livro_id, capitulo, textos_biblicos pt/en/es", "licoes.js · 4 séries × 4 idades", "partes, refs (livro, capítulo, versículo)", "marcador, favoritos, feitas, diário (local)"];
  list.replaceChildren(...rows.map((row) => {
    const item = document.createElement("div");
    item.className = "model-row";
    item.textContent = row;
    return item;
  }));
}


// ---------- Eventos ----------
document.querySelectorAll(".nav-tab").forEach((button) => button.addEventListener("click", () => {
  if (button.dataset.view === "reader") state.highlight = null;
  setView(button.dataset.view);
}));
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    state[button.dataset.filter] = button.dataset.value;
    document.querySelectorAll(`.filter[data-filter="${button.dataset.filter}"]`).forEach((peer) => peer.classList.toggle("active", peer === button));
    renderBooks();
  });
});
document.querySelectorAll(".age-filter").forEach((button) => {
  button.addEventListener("click", () => {
    state.lessonAge = button.dataset.value;
    document.querySelectorAll(".age-filter").forEach((peer) => peer.classList.toggle("active", peer === button));
    renderLessons();
  });
});
document.querySelectorAll(".media-filter").forEach((button) => {
  button.addEventListener("click", () => {
    state.mediaType = button.dataset.value;
    document.querySelectorAll(".media-filter").forEach((peer) => peer.classList.toggle("active", peer === button));
    renderMedia();
  });
});
document.getElementById("searchInput").addEventListener("input", (event) => {
  state.query = event.target.value;
  renderBooks();
  renderLessons();
  renderMedia();
});
document.getElementById("languageSelect").addEventListener("change", (event) => setLanguage(event.target.value));
document.getElementById("themeToggle").addEventListener("click", () => setTheme(state.theme === "dark" ? "light" : "dark"));
document.getElementById("continueReading").addEventListener("click", openBookmarkedChapter);
document.getElementById("openBookmark").addEventListener("click", openBookmarkedChapter);
document.getElementById("backToLibrary").addEventListener("click", backFromReader);
document.getElementById("summaryButton").addEventListener("click", showSummary);
document.getElementById("closeSummary").addEventListener("click", () => document.getElementById("summaryDialog").close());
document.getElementById("prevChapter").addEventListener("click", () => openChapter(state.activeIndex - 1));
document.getElementById("nextChapter").addEventListener("click", () => openChapter(state.activeIndex + 1));
document.getElementById("saveBookmark").addEventListener("click", () => {
  const chapter = getChapter();
  saveBookmark(chapter.livro_id, chapter.capitulo);
  document.getElementById("saveBookmark").classList.add("active");
  setTimeout(() => document.getElementById("saveBookmark").classList.remove("active"), 900);
});
document.getElementById("copyChapter").addEventListener("click", async () => {
  const chapter = getChapter();
  const text = `${getBookName(chapter)} ${chapter.capitulo}\n${(chapter.textos_biblicos[state.language] || chapter.textos_biblicos.pt).join("\n")}`;
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById("copyChapter").textContent = t().copied;
  } catch {
    console.log(text);
  }
});
document.getElementById("favoriteChapter").addEventListener("click", () => {
  const chapter = getChapter();
  const key = `${chapter.livro_id}-${chapter.capitulo}`;
  state.favoriteChapters = state.favoriteChapters.includes(key) ? state.favoriteChapters.filter((item) => item !== key) : [...state.favoriteChapters, key];
  localStorage.setItem("bible-atmos-favorites", JSON.stringify(state.favoriteChapters));
  renderReader();
  renderStatus();
});
document.getElementById("moduleDone").addEventListener("click", () => {
  if (state.activeModuleLesson) toggleDone(state.activeModuleLesson);
});
document.getElementById("closeModule").addEventListener("click", () => document.getElementById("lessonModuleDialog").close());
document.getElementById("lessonModuleDialog").addEventListener("close", () => {
  if (location.hash.startsWith("#lesson=")) history.replaceState(null, "", "#view=lessons");
});
document.getElementById("codeForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const code = document.getElementById("accessCode").value.trim().toUpperCase();
  document.getElementById("codeResult").textContent = code.startsWith("MISSION") ? "Codigo aceito na demonstracao. O fluxo real ainda precisa de aprovacao e logs." : "Codigo nao reconhecido nesta demonstracao.";
});
document.querySelectorAll(".plan-option").forEach((button) => {
  button.addEventListener("click", () => {
    state.plan = button.dataset.plan;
    document.querySelectorAll(".plan-option").forEach((peer) => peer.classList.toggle("active", peer === button));
    renderStatus();
  });
});
document.getElementById("startCheckout").addEventListener("click", () => {
  state.loggedIn = true;
  document.getElementById("codeResult").textContent = `Checkout ${state.plan === "church" ? "igreja/escola" : "individual"} concluido na demonstracao.`;
  renderStatus();
});
document.getElementById("blueLightLevel").addEventListener("input", (event) => setBlueLevel(event.target.value));
document.getElementById("veilLevel").addEventListener("input", (event) => setVeilLevel(event.target.value));
document.getElementById("chapterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("adminResult").textContent = "Exemplo registrado apenas nesta demonstracao; biblia.js continua como fonte offline.";
  event.currentTarget.reset();
});
document.getElementById("lessonForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("lessonAdminResult").textContent = "Demonstracao: os mergulhos oficiais vem de licoes.js (texto revisado da Naira).";
  event.currentTarget.reset();
});

let touchStartX = 0;
document.getElementById("readerStage").addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
});
document.getElementById("readerStage").addEventListener("touchend", (event) => {
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) < 48) return;
  if (delta < 0) openChapter(state.activeIndex + 1);
  if (delta > 0) openChapter(state.activeIndex - 1);
});

// ---------- Inicio ----------
if (!state.blue.on) state.blue.level = 0;
applyBlueLight({ persist: false });
applyVeil({ persist: false });
setTheme(state.theme);
setLanguage(state.language);
renderPreflight();
renderDataModel();
setView("lessons");
openRouteFromHash();
window.addEventListener("hashchange", openRouteFromHash);


// Painel e Preflight sao internos: so aparecem com ?admin=1 (Naira Tg1222)
if (!new URLSearchParams(location.search).has("admin")) {
  document.querySelectorAll('.nav-tab[data-view="admin"], .nav-tab[data-view="preflight"], .nav-tab[data-view="access"]').forEach((b) => b.remove());
}
