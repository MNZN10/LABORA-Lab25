/* =========================================================
   1. STATE APLIKASI DAN PENYIMPANAN LOKAL
   ========================================================= */
const MATERIALS = window.LABORA_MATERIALS;
const TOOLKIT = window.LABORA_TOOLKIT;
const STORAGE_KEY = "labora-web-state";
const HOME_QUOTES = [
  "Belajarlah dengan giat, karena masa depanmu nggak bisa dibayar pakai *paylater*.",
  "Niatnya mau nyicil belajar dari jauh hari, eh ujung-ujungnya pakai sistem kebut semalam juga.",
  "Otak udah penuh sama rumus, tapi pas ujian yang keluar malah kenangan masa lalu.",
  "Tetap semangat belajar, ingat cicilan dan keinginan *checkout* keranjang masih banyak.",
  "Katanya kalau rajin belajar nanti sukses, ini udah belajar 15 menit kok belum kaya ya?",
  "Jangan menyerah, ingat: orang lain aja bisa, masa kamu nggak? Ya udah, kalau nggak bisa berarti kita sama.",
  "Motivasi terbesarku hari ini adalah takut dimarahin orang tua dan takut ngulang semester depan.",
  "Belajar itu kayak lagi nungguin *chat* dari gebetan: harus sabar, walaupun sering nggak ngerti maksudnya apa.",
  "Ingat, kesuksesan berawal dari mimpi. Jadi, ayo kita tidur dulu biar mimpinya makin panjang!",
  "Fokus belajar dulu, urusan jodoh biar Tuhan yang atur soalnya kalau ngatur jadwal belajar aja masih berantakan.",
  "Mimpi setinggi langit, tapi bangun kesiangan",
  "Belajar pelan-pelan aja, yang penting nggak berhenti kecuali kalau pas udah jam makan siang.",
  "Otaku sebenarnya pintar, cuma sering buffering kalau ketemu angka yang ada hurufnya.",
  "Niatnya buka buku buat belajar, eh malah ketiduran sambil megang pulpen biar kelihatan rajin.",
  "Semangat belajar! Ingat, skincare dan tiket konser nggak bisa dibeli pakai doa doang.",
  "Kadang rasa malas itu bukan musuh, tapi sinyal kalau tubuh butuh rebahan sebentar tapi jangan kebablasan sampai besok.",
  "Belajar itu memang berat, makanya jangan dipikul sendirian; ajak teman biar bisa bingung bareng-bareng.",
  "Percayalah, orang-orang sukses di luar sana dulunya juga pernah ngantuk pas baca materi pelajaran.",
  "Hari ini belajar dulu biar pusingnya dicicil, daripada numpuk pas H-1 ujian.",
  "Jangan takut salah pas lagi belajar, yang bahaya itu kalau salah jurusan tapi udah semester akhir.",
  "Tetap gas belajar walaupun sinyal otak lagi edge, siapa tahu tiba-tiba nyambung pas ngerjain soal."
];
const EXPERIMENT_FEEDBACK = {
  good: [
    "Keren banget!",
    "Bangga sama kamu!",
    "Akhirnya tembus juga!",
    "Gokil, selamat ya!",
    "Mantap jiwa!",
    "Menyala abangku!",
    "Usaha gak khianatin hasil!",
    "Salut sama kerja kerasmu!",
    "Pecah telur akhirnya!",
    "Juara banget sih!"
  ],
  fair: [
    "Usahanya udah keren banget!",
    "Gak apa-apa, coba lagi!",
    "Tetap semangat, udah maksimal!",
    "Prosesnya tetap patut diapresiasi.",
    "Gagal itu biasa, lanjut!",
    "Bangga sama perjuanganmu!",
    "Belum rezeki, gas lagi!",
    "Yang penting udah berani coba.",
    "Istirahat dulu, nanti gas lagi.",
    "Tetap keren kok usahanya!"
  ],
  poor: [
    "Hargai usahanya, perbaiki hasilnya.",
    "Namanya juga belajar, santai!",
    "Gapapa jelek, yang penting nyoba.",
    "Mulai dari sini dulu aja.",
    "Evaluasi bareng, terus gas lagi!",
    "Tetap apresiasi niat baikmu.",
    "Masih banyak waktu buat perbaiki.",
    "Jangan nyerah, baru permulaan!",
    "Oke buat percobaan pertama.",
    "Prosesnya tetap aku hargai."
  ]
};
const AVATARS = [
  ...[
    ["A", "a"], ["B", "b"], ["C", "c"], ["D", "d"], ["E", "e"], ["F", "f"],
    ["G", "g"], ["H", "h"], ["I", "i"], ["J", "j"], ["K", "k"], ["L", "l"],
    ["M", "m"], ["N", "n"], ["O", "o"], ["P", "p"]
  ].map(([label, name]) => ({ file: `${name}.webp`, label: `Avatar tambahan ${label}` })),
  ...[
    ["Q", "q"], ["R", "r"], ["S", "s"], ["T", "t"], ["U", "u"], ["V", "v"],
    ["W", "w"], ["X", "x"], ["Y", "y"], ["Z", "z"], ["ZA", "za"], ["ZB", "zb"],
    ["ZC", "zc"], ["ZD", "zd"], ["ZE", "ze"], ["ZF", "zf"], ["ZG", "zg"],
    ["ZH", "zh"], ["ZI", "zi"], ["ZJ", "zj"], ["ZK", "zk"], ["ZL", "zl"],
    ["ZM", "zm"], ["ZN", "zn"], ["ZO", "zo"]
  ].map(([label, name]) => ({ file: `${name}.webp`, label: `Avatar tambahan ${label}` }))
];
const DEFAULT_AVATAR = AVATARS[0].file;
const LEGACY_AVATAR_FILES = {
  "01_kodok_kacamata.webp": "a.webp",
  "02_kucing_kupluk.webp": "b.webp",
  "03_axolotl_headphone.webp": "c.webp",
  "04_kapibara_jeruk.webp": "d.webp",
  "05_monster_biru.webp": "e.webp",
  "06_hantu_lucu.webp": "f.webp",
  "07_naga_hijau.webp": "g.webp",
  "08_jamur_merah.webp": "h.webp",
  "09_robot_retro.webp": "i.webp",
  "10_gadis_cepol.webp": "j.webp",
  "11_beruang_syal.webp": "k.webp",
  "12_anak_laki_beanie.webp": "l.webp",
  "13_panda_merah.webp": "m.webp",
  "14_gadis_rambut_pink.webp": "n.webp",
  "15_alien_ungu.webp": "o.webp",
  "16_anjing_hoodie.webp": "p.webp",
  za: "a.webp", zb: "b.webp", zc: "c.webp", zd: "d.webp", ze: "e.webp",
  zf: "f.webp", zg: "g.webp", zh: "h.webp", zi: "i.webp", zj: "j.webp",
  zk: "k.webp", zl: "l.webp", zm: "m.webp", zn: "n.webp", zo: "o.webp",
  zp: "p.webp",
  a: "q.webp", c: "r.webp", d: "s.webp", e: "t.webp", f: "u.webp",
  g: "v.webp", h: "w.webp", i: "x.webp", j: "y.webp", k: "z.webp",
  l: "za.webp", m: "zb.webp", n: "zc.webp", o: "zd.webp", p: "ze.webp",
  q: "zf.webp", r: "zg.webp", s: "zh.webp", t: "zi.webp", u: "zj.webp",
  v: "zk.webp", w: "zl.webp", x: "zm.webp", y: "zn.webp", z: "zo.webp"
};

function normalizeAvatarFile(file) {
  if (typeof file !== "string") return DEFAULT_AVATAR;
  const legacyKey = file.endsWith(".webp") ? file : `${file}.webp`;
  const directKey = LEGACY_AVATAR_FILES[legacyKey] || LEGACY_AVATAR_FILES[file];
  if (directKey) return directKey;
  return AVATARS.some((avatar) => avatar.file === file) ? file : DEFAULT_AVATAR;
}
const FLUID_PRESETS = [
  { value: "glycerin", label: "Gliserin", densityKgM3: 1260 },
  { value: "engine-oil", label: "Oli Mesin", densityKgM3: 870 },
  { value: "cooking-oil", label: "Minyak Goreng", densityKgM3: 920 },
  { value: "syrup", label: "Sirup", densityKgM3: 1300 },
  { value: "manual", label: "Isi Manual", densityKgM3: null }
];
const BALL_PRESETS = [
  { value: "steel", label: "Baja", densityKgM3: 7850 },
  { value: "glass", label: "Kaca", densityKgM3: 2500 },
  { value: "aluminium", label: "Aluminium", densityKgM3: 2700 },
  { value: "manual", label: "Isi Manual", densityKgM3: null }
];
const ELECTRON_MASS_KG = 9.11e-31;
const ELECTRON_CHARGE_C = 1.6e-19;
const PLANCK_CONSTANT_J_S = 6.63e-34;
const INNER_LATTICE_REFERENCE_NM = 0.213;
const OUTER_LATTICE_REFERENCE_NM = 0.123;
const PENDULUM_DEFAULT_GRAVITY_M_PER_S2 = 9.8;
const main = document.querySelector("#app-main");
const nav = document.querySelector("#bottom-nav");
if (window.Chart) {
  window.Chart.defaults.font.family = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-body")
    .trim();
}
let scrollRevealObserver = null;
let interactionAudioContext = null;
let scrollResetPending = false;
let lessonPageViewerCleanup = null;
let viscosityCharts = [];
let elasticityCharts = [];
let diffractionCharts = [];
let pendulumCharts = [];
let pendingViscositySubmission = null;

function randomHomeQuote() {
  return HOME_QUOTES[Math.floor(Math.random() * HOME_QUOTES.length)];
}

function timeGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 5 || hour >= 19) return "Selamat malam";
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  return "Selamat sore";
}

function isSavedViscosityRecord(record) {
  if (!record || typeof record !== "object") return false;
  const numericValues = [
    record.fluidDensityKgM3,
    record.temperatureC,
    record.ballDensityKgM3,
    record.ballDiameterMm,
    record.tubeDiameterCm,
    record.distanceCm,
    record.fallTimeS,
    record.gravityMPerS2,
    record.radiusM,
    record.radiusSquaredM2,
    record.terminalVelocityMPerS,
    record.viscosityPaS
  ];
  return record.materialId === 1
    && typeof record.fluidLabel === "string"
    && typeof record.ballLabel === "string"
    && typeof record.wallCorrection === "boolean"
    && numericValues.every((value) => typeof value === "number" && Number.isFinite(value))
    && (record.correctedViscosityPaS === null
      || (typeof record.correctedViscosityPaS === "number" && Number.isFinite(record.correctedViscosityPaS)));
}

function isSavedElasticityRecord(record) {
  if (!record || typeof record !== "object") return false;
  const numericValues = [
    record.spanLengthM,
    record.widthM,
    record.thicknessM,
    record.mirrorDistanceM,
    record.leverArmM,
    record.gravityMPerS2,
    record.massKg,
    record.initialScaleM,
    record.finalScaleM,
    record.weightN,
    record.scaleShiftM,
    record.deflectionM,
    record.elasticModulusPa
  ];
  return record.materialId === 2
    && (record.loadPhase === undefined || record.loadPhase === "loading" || record.loadPhase === "unloading")
    && numericValues.every((value) => typeof value === "number" && Number.isFinite(value));
}

function isSavedDiffractionRecord(record) {
  if (!record || typeof record !== "object") return false;
  const numericValues = [
    record.tubeLengthMm,
    record.acceleratingVoltageKV,
    record.acceleratingVoltageV,
    record.innerDiameterMm,
    record.outerDiameterMm,
    record.deBroglieWavelengthNm,
    record.thetaInnerDeg,
    record.thetaOuterDeg,
    record.latticeSpacingInnerNm,
    record.latticeSpacingOuterNm,
    record.inverseSqrtVoltageVMinusHalf
  ];
  return record.materialId === 4
    && numericValues.every((value) => typeof value === "number" && Number.isFinite(value))
    && record.tubeLengthMm > 0
    && record.acceleratingVoltageKV > 0
    && record.innerDiameterMm > 0
    && record.outerDiameterMm > record.innerDiameterMm
    && record.deBroglieWavelengthNm > 0
    && record.thetaInnerDeg > 0
    && record.thetaOuterDeg > 0
    && record.latticeSpacingInnerNm > 0
    && record.latticeSpacingOuterNm > 0;
}

function isSavedPendulumRecord(record) {
  if (!record || typeof record !== "object") return false;
  const numericValues = [
    record.oscillationCount,
    record.referenceGravityMPerS2,
    record.lengthM,
    record.averageTimeS,
    record.periodS,
    record.periodSquaredS2,
    record.experimentalGravityMPerS2
  ];
  return record.materialId === 3
    && ["length", "mass", "angle"].includes(record.variationMode)
    && numericValues.every((value) => typeof value === "number" && Number.isFinite(value))
    && Number.isInteger(record.oscillationCount)
    && record.oscillationCount > 0
    && record.referenceGravityMPerS2 > 0
    && record.lengthM > 0
    && (record.variationMode === "length"
      || (record.massKg !== null && record.initialAngleDeg !== null))
    && (record.massKg === null || (Number.isFinite(record.massKg) && record.massKg > 0))
    && (record.initialAngleDeg === null
      || (Number.isFinite(record.initialAngleDeg) && record.initialAngleDeg > 0 && record.initialAngleDeg <= 90))
    && Array.isArray(record.timesS)
    && record.timesS.length > 0
    && record.timesS.length <= 3
    && record.timesS.every((value) => Number.isFinite(value) && value > 0)
    && record.averageTimeS > 0
    && record.periodS > 0
    && record.periodSquaredS2 > 0
    && record.experimentalGravityMPerS2 > 0;
}

function readSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const savedGravityDefault = saved.gravityDefault === 9.80665 ? 10 : saved.gravityDefault;
    const savedPendulumGravity = saved.gravityDefault === 9.80665
      && saved.pendulumGravityReferenceMPerS2 === 9.80665
      ? 10
      : saved.pendulumGravityReferenceMPerS2;
    const gravityDefault = [9.8, 10].includes(savedGravityDefault)
      ? savedGravityDefault
      : ([9.8, 10].includes(savedPendulumGravity)
        ? savedPendulumGravity
        : PENDULUM_DEFAULT_GRAVITY_M_PER_S2);
    const savedProgress = saved.progressVersion === 1 && Array.isArray(saved.completed)
      ? saved.completed.filter((id) => Number.isInteger(id) && id >= 1 && id <= MATERIALS.length)
      : [];
    return {
      name: typeof saved.name === "string" ? saved.name : "",
      avatar: normalizeAvatarFile(saved.avatar),
      theme: saved.theme === "light" ? "light" : "dark",
      weeklyGoalModules: [1, 2, 3].includes(saved.weeklyGoalModules) ? saved.weeklyGoalModules : 2,
      remindersEnabled: saved.remindersEnabled === true,
      effectsEnabled: saved.effectsEnabled === true,
      gravityDefault,
      calculatorPrecision: [2, 3, 4].includes(saved.calculatorPrecision) ? saved.calculatorPrecision : 3,
      progressVersion: saved.progressVersion === 1 ? 1 : 0,
      completed: savedProgress,
      experimentSessionsCompleted: Number.isSafeInteger(saved.experimentSessionsCompleted)
        && saved.experimentSessionsCompleted >= 0
        ? saved.experimentSessionsCompleted
        : 0,
      quizPoints: Number.isSafeInteger(saved.quizPoints) && saved.quizPoints >= 0
        ? saved.quizPoints
        : 0,
      quizBestScores: saved.quizBestScores && typeof saved.quizBestScores === "object"
        ? saved.quizBestScores
        : {},
      viscositySessionHasNewData: saved.viscositySessionHasNewData === true,
      elasticitySessionHasNewData: saved.elasticitySessionHasNewData === true,
      diffractionSessionHasNewData: saved.diffractionSessionHasNewData === true,
      pendulumSessionHasNewData: saved.pendulumSessionHasNewData === true,
      viscosityRecords: Array.isArray(saved.viscosityRecords)
        ? saved.viscosityRecords.filter(isSavedViscosityRecord)
        : [],
      elasticityRecords: Array.isArray(saved.elasticityRecords)
        ? saved.elasticityRecords.filter(isSavedElasticityRecord)
        : [],
      diffractionRecords: Array.isArray(saved.diffractionRecords)
        ? saved.diffractionRecords.filter(isSavedDiffractionRecord)
        : [],
      pendulumRecords: Array.isArray(saved.pendulumRecords)
        ? saved.pendulumRecords.filter(isSavedPendulumRecord)
        : [],
      pendulumVariationMode: ["length", "mass", "angle"].includes(saved.pendulumVariationMode)
        ? saved.pendulumVariationMode
        : "length",
      pendulumOscillationCount: Number.isInteger(saved.pendulumOscillationCount)
        && saved.pendulumOscillationCount > 0
        ? saved.pendulumOscillationCount
        : 10,
      pendulumGravityReferenceMPerS2: typeof saved.pendulumGravityReferenceMPerS2 === "number"
        && Number.isFinite(saved.pendulumGravityReferenceMPerS2)
        && saved.pendulumGravityReferenceMPerS2 > 0
        ? savedPendulumGravity
        : gravityDefault,
      diffractionTubeLengthMm: typeof saved.diffractionTubeLengthMm === "number"
        && Number.isFinite(saved.diffractionTubeLengthMm)
        && saved.diffractionTubeLengthMm > 0
        ? saved.diffractionTubeLengthMm
        : null,
      viscosityTheoryPaS: typeof saved.viscosityTheoryPaS === "number"
        && Number.isFinite(saved.viscosityTheoryPaS)
        && saved.viscosityTheoryPaS > 0
        && !measurementDecimalPlacesError(String(saved.viscosityTheoryPaS))
        ? saved.viscosityTheoryPaS
        : null,
      elasticityTheoryPa: typeof saved.elasticityTheoryPa === "number"
        && Number.isFinite(saved.elasticityTheoryPa)
        && saved.elasticityTheoryPa > 0
        ? saved.elasticityTheoryPa
        : null
    };
  } catch (error) {
    console.warn("Data Labora tersimpan tidak dapat dibaca.", error);
    return {
      name: "",
      avatar: DEFAULT_AVATAR,
      theme: "dark",
      weeklyGoalModules: 2,
      remindersEnabled: false,
      effectsEnabled: false,
      gravityDefault: PENDULUM_DEFAULT_GRAVITY_M_PER_S2,
      calculatorPrecision: 3,
      completed: [],
      experimentSessionsCompleted: 0,
      quizPoints: 0,
      quizBestScores: {},
      viscositySessionHasNewData: false,
      elasticitySessionHasNewData: false,
      diffractionSessionHasNewData: false,
      pendulumSessionHasNewData: false,
      viscosityRecords: [],
      elasticityRecords: [],
      diffractionRecords: [],
      pendulumRecords: [],
      pendulumVariationMode: "length",
      pendulumOscillationCount: 10,
      pendulumGravityReferenceMPerS2: PENDULUM_DEFAULT_GRAVITY_M_PER_S2,
      diffractionTubeLengthMm: null,
      viscosityTheoryPaS: null,
      elasticityTheoryPa: null
    };
  }
}

const savedState = readSavedState();
const QUIZ_SESSION_KEY = "labora-quiz-session";
function readQuizSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(QUIZ_SESSION_KEY) || "{}");
    return {
      attempted: Array.isArray(session.attempted) ? session.attempted : [],
      answers: session.answers && typeof session.answers === "object" ? session.answers : {},
      locked: session.locked && typeof session.locked === "object" ? session.locked : {}
    };
  } catch (error) {
    console.warn("Sesi kuis tidak dapat dibaca.", error);
    return { attempted: [], answers: {}, locked: {} };
  }
}
const quizSession = readQuizSession();
function saveQuizSession() {
  try {
    sessionStorage.setItem(QUIZ_SESSION_KEY, JSON.stringify(quizSession));
  } catch (error) {
    console.warn("Sesi kuis tidak dapat disimpan.", error);
  }
}
const state = {
  name: savedState.name,
  avatar: savedState.avatar,
  theme: savedState.theme,
  weeklyGoalModules: savedState.weeklyGoalModules,
  remindersEnabled: savedState.remindersEnabled,
  effectsEnabled: savedState.effectsEnabled,
  gravityDefault: savedState.gravityDefault,
  calculatorPrecision: savedState.calculatorPrecision,
  completed: new Set(savedState.completed),
  experimentSessionsCompleted: savedState.experimentSessionsCompleted,
  quizPoints: savedState.quizPoints,
  quizBestScores: savedState.quizBestScores,
  viscositySessionHasNewData: savedState.viscositySessionHasNewData,
  elasticitySessionHasNewData: savedState.elasticitySessionHasNewData,
  diffractionSessionHasNewData: savedState.diffractionSessionHasNewData,
  pendulumSessionHasNewData: savedState.pendulumSessionHasNewData,
  viscosityRecords: savedState.viscosityRecords,
  elasticityRecords: savedState.elasticityRecords,
  diffractionRecords: savedState.diffractionRecords,
  pendulumRecords: savedState.pendulumRecords,
  pendulumVariationMode: savedState.pendulumVariationMode,
  pendulumOscillationCount: savedState.pendulumOscillationCount,
  pendulumGravityReferenceMPerS2: savedState.pendulumGravityReferenceMPerS2,
  diffractionTubeLengthMm: savedState.diffractionTubeLengthMm,
  viscosityTheoryPaS: savedState.viscosityTheoryPaS,
  elasticityTheoryPa: savedState.elasticityTheoryPa,
  screen: savedState.name ? "home" : "welcome",
  activeTab: "home",
  toolkitTab: "converter",
  formulaSearch: "",
  formulaModuleFilter: "all",
  constantSearch: "",
  avatarPickerOpen: false,
  profileEditingName: false,
  settingsNotice: "",
  toolkitGuideOpen: false,
  homeQuote: randomHomeQuote(),
  selectedMaterial: null,
  search: "",
  experimentFeedback: "",
  elasticityExperimentFeedback: "",
  diffractionExperimentFeedback: "",
  pendulumExperimentFeedback: "",
  pdfStatus: "idle",
  pdfError: "",
  quizActiveSlug: null,
  quizAnswers: {},
  quizSubmitted: false,
  quizLockedQuestionIds: new Set(),
  quizStartedAt: null,
  quizFinalScore: null
};

const QUIZ_RESULT_MESSAGES = {
  perfect: [
    "Curiga nih, kamu sarapan kamus atau abis bertapa di perpustakaan?",
    "Tolong dong sisain ruang buat yang lain berpikir, jangan diborong semua benernya!",
    "Otaknya encer banget kayak kuah soto, gak ada lawan!",
    "Fix, kamu admin pembuat soalnya ya? Kok bisa tahu semua!",
    "Sepuh telah tiba. Sungkem dulu suhu!",
    "Definisi nyata dari 'belajar jalur langit' tapi beneran nyambung."
  ],
  near: [
    "Dikit lagi padahal! Kurang sajen apa kurang ngopi nih tadi?",
    "Udah di depan pintu kemenangan, eh malah kesandung keset.",
    "Bisa-bisanya salah di nomor itu, pasti tangannya kepeleset pas ngeklik ya?",
    "Lumayan lah, setidaknya otakmu masih berfungsi dengan baik dan tidak berkarat.",
    "Hampir jenius, sayang banget keburu lowbat di tikungan terakhir.",
    "Nilaimu udah oke kok, cuma kalah hoki aja sama yang juara satu."
  ],
  fail: [
    "Gapapa salah semua, yang penting yakin dan percaya diri!",
    "Ini ngerjain kuis apa lagi ngitung kancing baju? Ngasal banget!",
    "Selamat! Kamu berhasil membuktikan bahwa instingmu hari ini lagi cuti.",
    "Mungkin bakat terpendammu memang bukan di kuis ini... tapi di kuis lain (semoga).",
    "Jangan sedih, anggep aja hari ini lagi sedekah poin buat peserta lain.",
    "Otaknya lagi buffering ya? Coba di-restart dulu sebelum ikut kuis lagi."
  ]
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      name: state.name,
      avatar: state.avatar,
      theme: state.theme,
      weeklyGoalModules: state.weeklyGoalModules,
      remindersEnabled: state.remindersEnabled,
      effectsEnabled: state.effectsEnabled,
      gravityDefault: state.gravityDefault,
      calculatorPrecision: state.calculatorPrecision,
      progressVersion: 1,
      completed: [...state.completed],
      experimentSessionsCompleted: state.experimentSessionsCompleted,
      quizPoints: state.quizPoints,
      quizBestScores: state.quizBestScores,
      viscositySessionHasNewData: state.viscositySessionHasNewData,
      elasticitySessionHasNewData: state.elasticitySessionHasNewData,
      diffractionSessionHasNewData: state.diffractionSessionHasNewData,
      pendulumSessionHasNewData: state.pendulumSessionHasNewData,
      viscosityRecords: state.viscosityRecords,
      elasticityRecords: state.elasticityRecords,
      diffractionRecords: state.diffractionRecords,
      pendulumRecords: state.pendulumRecords,
      pendulumVariationMode: state.pendulumVariationMode,
      pendulumOscillationCount: state.pendulumOscillationCount,
      pendulumGravityReferenceMPerS2: state.pendulumGravityReferenceMPerS2,
      diffractionTubeLengthMm: state.diffractionTubeLengthMm,
      viscosityTheoryPaS: state.viscosityTheoryPaS,
      elasticityTheoryPa: state.elasticityTheoryPa
    }));
  } catch (error) {
    console.warn("Perubahan Labora tidak dapat disimpan di browser.", error);
  }
}

if (savedState.progressVersion !== 1) saveState();

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  const themeColor = state.theme === "dark" ? "#062718" : "#ECF8EE";
  document.querySelector('meta[name="theme-color"]')
    .setAttribute("content", themeColor);
}

function updateThemeButtons() {
  const label = state.theme === "dark" ? "Mode cerah" : "Mode gelap";
  const accessibleLabel = `Beralih ke ${label.toLocaleLowerCase("id")}`;
  document.querySelectorAll(".theme-button").forEach((button) => {
    button.setAttribute("aria-label", accessibleLabel);
    button.title = accessibleLabel;
    button.children[0].innerHTML = themeIconMarkup(state.theme);
    if (button.children[1]) button.children[1].textContent = label;
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function completedCount() {
  return state.completed.size;
}

function points() {
  return completedCount() * 100 + (state.quizPoints || 0);
}

function playInteractionSound() {
  if (!state.effectsEnabled) return;
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    console.warn("Efek suara tidak tersedia pada browser ini.");
    return;
  }

  try {
    if (!interactionAudioContext || interactionAudioContext.state === "closed") {
      interactionAudioContext = new AudioContextConstructor();
    }
    if (interactionAudioContext.state === "suspended") {
      void interactionAudioContext.resume().catch((error) => {
        console.warn("Konteks audio tidak dapat dilanjutkan.", error);
      });
    }
    const now = interactionAudioContext.currentTime;
    const oscillator = interactionAudioContext.createOscillator();
    const gain = interactionAudioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(660, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.025, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    oscillator.connect(gain);
    gain.connect(interactionAudioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.08);
  } catch (error) {
    console.warn("Efek suara tidak dapat diputar.", error);
  }
}

function exportProgress() {
  try {
    const progress = {
      app: "Labora.exp",
      exportedAt: new Date().toISOString(),
      learner: { displayName: state.name },
      summary: {
        completedModules: completedCount(),
        totalModules: MATERIALS.length,
        progressPercent: Math.round(completedCount() / MATERIALS.length * 100),
        totalPoints: points(),
        experimentSessionsCompleted: state.experimentSessionsCompleted
      },
      modules: MATERIALS.map((item) => ({
        id: item.id,
        title: item.title,
        completed: state.completed.has(item.id)
      })),
      experimentRecords: {
        viscosity: state.viscosityRecords,
        elasticity: state.elasticityRecords,
        electronDiffraction: state.diffractionRecords,
        pendulum: state.pendulumRecords
      }
    };
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `labora-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    state.settingsNotice = "Ringkasan progres berhasil diunduh.";
  } catch (error) {
    console.error("Ringkasan progres gagal diekspor.", error);
    state.settingsNotice = "Ekspor gagal. Periksa dukungan unduhan browser lalu coba lagi.";
  }
  render();
}

function resetLearningProgress() {
  if (!window.confirm("Reset poin, status modul, dan capaian sesi belajar? Catatan pengukuran tetap tersimpan.")) return;
  state.completed.clear();
  state.experimentSessionsCompleted = 0;
  state.viscositySessionHasNewData = false;
  state.elasticitySessionHasNewData = false;
  state.diffractionSessionHasNewData = false;
  state.pendulumSessionHasNewData = false;
  state.settingsNotice = "Progres belajar direset. Catatan pengukuran dan preferensi tetap tersimpan.";
  saveState();
  render();
}

function materialPdfUrl(item) {
  return `materi/${encodeURIComponent(item.title.toLocaleLowerCase("id"))}.pdf`;
}

function hasMaterialPageImages(item) {
  return typeof item.pageImageDirectory === "string"
    && Number.isInteger(item.pageImageCount)
    && item.pageImageCount > 0;
}

/* =========================================================
   2. KOMPONEN HTML KECIL
   Ubah fungsi-fungsi ini untuk menyesuaikan komponen bersama.
   ========================================================= */
function themeButton() {
  const label = state.theme === "dark" ? "Mode cerah" : "Mode gelap";
  return `<button class="theme-button" type="button" data-action="theme" aria-label="Beralih ke ${label.toLocaleLowerCase("id")}" title="Beralih ke ${label.toLocaleLowerCase("id")}"><span class="theme-icon" aria-hidden="true">${themeIconMarkup(state.theme)}</span><span>${label}</span></button>`;
}

function themeIconMarkup(theme) {
  if (theme === "dark") {
    return `<svg viewBox="0 0 24 24" role="img" aria-hidden="true">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path>
    </svg>`;
  }
  return `<svg viewBox="0 0 24 24" role="img" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"></path>
  </svg>`;
}

function materialIcon(item) {
  const icon = item.logo
    ? `<img class="material-logo" src="${escapeHtml(item.logo)}" alt="" loading="lazy" decoding="async">`
    : escapeHtml(item.icon);
  return `<span class="material-icon${item.logo ? " has-logo" : ""}" aria-hidden="true">${icon}</span>`;
}

function pageHeader(title, description, eyebrow = "LABORA") {
  return `
    <header class="hero-header library-header">
      <div class="header-actions">${themeButton()}</div>
      <p class="eyebrow">${eyebrow}</p>
      <h1>${title}</h1>
      <p class="header-copy">${description}</p>
    </header>`;
}

function moduleCard(item, copyIndex) {
  const done = state.completed.has(item.id);
  const isClone = copyIndex !== 1;
  return `
    <button class="module-card" type="button" data-action="open-material" data-id="${item.id}"
      data-carousel-copy="${copyIndex}" aria-label="${escapeHtml(item.title)}, ${escapeHtml(item.subtitle)}${done ? ", selesai" : ""}"
      ${isClone ? 'aria-hidden="true" tabindex="-1"' : ""}>
      ${materialIcon(item)}
      <span class="module-card-copy">
        <span class="module-card-title">${escapeHtml(item.title)}</span>
        <span class="module-card-subtitle">${escapeHtml(item.subtitle)}</span>
      </span>
    </button>`;
}

function renderProfile() {
  const completed = completedCount();
  const progress = Math.round(completed / MATERIALS.length * 100);
  const badges = [
    { title: "Praktikan Baru", detail: "Profil praktikum siap.", icon: "🧪", earned: true },
    { title: "Ahli Viskositas", detail: "Selesaikan materi Viskositas.", icon: "💧", earned: state.completed.has(1) },
    { title: "Praktikan Rajin", detail: "Selesaikan 3 sesi praktikum.", icon: "⚗️", earned: state.experimentSessionsCompleted >= 3 },
    { title: "Master Fluida", detail: "Selesaikan Viskositas dan Pesawat Atwood.", icon: "🌊", earned: state.completed.has(1) && state.completed.has(7) }
  ];
  return `
    <section class="screen content-pad page-frame profile-screen">
      <div class="page-toolbar">
        <div>
          <p class="eyebrow">RUANG PRAKTIKAN</p>
          <h1 class="page-title">Profil</h1>
        </div>
      </div>

      <article class="card profile-hero-card">
        <div class="profile-avatar-wrap">
          <button class="profile-avatar-button" type="button" data-action="toggle-avatar-picker"
            aria-label="Pilih maskot profil" aria-expanded="${state.avatarPickerOpen}">
            <img src="avatar/${escapeHtml(state.avatar)}" alt="Maskot ${escapeHtml(state.name || "praktikan")}" />
            <span class="profile-avatar-edit" aria-hidden="true">✎</span>
          </button>
        </div>
        <div class="profile-identity">
          <span class="profile-role">STUDENT</span>
          ${state.profileEditingName ? `
            <form class="profile-name-form" data-form="profile-name">
              <label class="sr-only" for="profile-display-name">Nama Tampilan</label>
              <input class="text-input" id="profile-display-name" name="name" maxlength="40"
                autocomplete="nickname" value="${escapeHtml(state.name)}" required />
              <button class="primary-button" type="submit">Simpan</button>
              <button class="text-button" type="button" data-action="cancel-profile-name">Batal</button>
            </form>` : `
            <div class="profile-name-line">
              <h2>${escapeHtml(state.name || "Pelajar")}</h2>
              <button class="profile-icon-button" type="button" data-action="edit-profile-name"
                aria-label="Ubah Nama Tampilan" title="Ubah Nama Tampilan">✎</button>
            </div>
            <p class="profile-level">Praktikan Pemula <span aria-hidden="true">•</span> Level ${Math.floor(completed / 3) + 1}</p>`}
        </div>
        <button class="secondary-button profile-avatar-action" type="button" data-action="toggle-avatar-picker">
          Ganti maskot
        </button>
      </article>

      ${state.avatarPickerOpen ? `
        <section class="card profile-avatar-picker" aria-label="Pilih maskot">
          <div class="section-heading"><h2>Pilih maskot</h2><small>Ketuk avatar untuk menerapkan</small></div>
          <div class="avatar-grid profile-avatar-grid" role="group" aria-label="Pilihan maskot">
            ${AVATARS.map((avatar) => `
              <button class="avatar-option ${state.avatar === avatar.file ? "is-selected" : ""}"
                type="button" data-action="select-avatar" data-avatar="${avatar.file}"
                aria-label="Pilih maskot ${escapeHtml(avatar.label)}" aria-pressed="${state.avatar === avatar.file}">
                <img src="avatar/${avatar.file}" alt="" loading="lazy" decoding="async" />
              </button>`).join("")}
          </div>
        </section>` : ""}

      <section class="profile-section">
        <div class="section-heading"><h2>Statistik &amp; pencapaian</h2></div>
        <div class="profile-stats-grid">
          <article class="card profile-stat-card"><span>PROGRESS</span><strong>${progress}%</strong></article>
          <article class="card profile-stat-card"><span>TOTAL POIN</span><strong>${points().toLocaleString("id-ID")} Pts</strong></article>
          <article class="card profile-stat-card"><span>MATERI SELESAI</span><strong>${completed}/${MATERIALS.length}</strong></article>
        </div>
        <div class="section-heading profile-subheading"><h2>Koleksi lencana</h2></div>
        <div class="profile-badges-grid">
          ${badges.map((badge) => `
            <article class="card profile-badge-card ${badge.earned ? "is-earned" : "is-locked"}">
              <span class="profile-badge-icon" aria-hidden="true">${badge.earned ? badge.icon : "🔒"}</span>
              <span class="profile-badge-copy"><strong>${badge.title}</strong><small>${badge.earned ? badge.detail : "Belum terbuka · " + badge.detail}</small></span>
            </article>`).join("")}
        </div>
      </section>

      <section class="profile-settings">
        <div class="section-heading"><h2>Pengaturan</h2></div>

        <article class="card profile-panel settings-card">
          <h3 class="settings-card-title">Preferensi Tampilan &amp; Kalkulator Lab</h3>
          <div class="settings-row">
            <div class="settings-row-copy">
              <span class="settings-icon" aria-hidden="true">${state.theme === "dark" ? "☀️" : "🌙"}</span>
              <span class="settings-row-text">
                <strong>Tema Tampilan</strong>
                <small>Sesuaikan kenyamanan mata saat di laboratorium</small>
              </span>
            </div>
            <button class="profile-switch ${state.theme === "dark" ? "is-on" : ""}" type="button"
              role="switch" aria-checked="${state.theme === "dark"}"
              aria-label="Tema Tampilan, ${state.theme === "dark" ? "Mode Gelap" : "Mode Cerah"}"
              data-action="theme"><span></span></button>
          </div>
          <div class="settings-row">
            <div class="settings-row-copy">
              <span class="settings-icon" aria-hidden="true">🍎</span>
              <span class="settings-row-text">
                <strong>Konstanta Gravitasi (g) Default</strong>
                <small>Nilai standar untuk modul mekanika</small>
              </span>
            </div>
            <div class="settings-segmented" role="group" aria-label="Konstanta gravitasi default">
              ${[9.8, 10].map((gravity) => `
                <button class="settings-segment ${state.gravityDefault === gravity ? "is-selected" : ""}"
                  type="button" data-action="settings-gravity" data-value="${gravity}"
                  aria-pressed="${state.gravityDefault === gravity}">${gravity} m/s²</button>`).join("")}
            </div>
          </div>
          <div class="settings-row">
            <div class="settings-row-copy">
              <span class="settings-icon" aria-hidden="true">🔢</span>
              <span class="settings-row-text">
                <strong>Presisi Desimal Kalkulator</strong>
                <small>Jumlah angka di belakang koma pada hasil hitung</small>
              </span>
            </div>
            <div class="settings-segmented" role="group" aria-label="Presisi desimal kalkulator">
              ${[2, 3, 4].map((precision) => `
                <button class="settings-segment ${state.calculatorPrecision === precision ? "is-selected" : ""}"
                  type="button" data-action="settings-precision" data-value="${precision}"
                  aria-pressed="${state.calculatorPrecision === precision}">${precision}</button>`).join("")}
            </div>
          </div>
        </article>

        <article class="card profile-panel settings-card">
          <h3 class="settings-card-title">Belajar &amp; Notifikasi</h3>
          <div class="settings-row">
            <div class="settings-row-copy">
              <span class="settings-icon" aria-hidden="true">🔔</span>
              <span class="settings-row-text">
                <strong>Pengingat Jadwal Belajar</strong>
                <small>Notifikasi harian untuk menyelesaikan modul praktikum. Preferensi disimpan di perangkat.</small>
              </span>
            </div>
            <button class="profile-switch ${state.remindersEnabled ? "is-on" : ""}" type="button"
              role="switch" aria-checked="${state.remindersEnabled}" aria-label="Pengingat Jadwal Belajar"
              data-action="toggle-reminders"><span></span></button>
          </div>
          <div class="settings-row">
            <div class="settings-row-copy">
              <span class="settings-icon" aria-hidden="true">🔊</span>
              <span class="settings-row-text">
                <strong>Efek Suara &amp; Interaksi</strong>
                <small>Suara halus saat menyalin nilai atau menyelesaikan materi</small>
              </span>
            </div>
            <button class="profile-switch ${state.effectsEnabled ? "is-on" : ""}" type="button"
              role="switch" aria-checked="${state.effectsEnabled}" aria-label="Efek Suara dan Interaksi"
              data-action="toggle-effects"><span></span></button>
          </div>
          <div class="settings-row">
            <div class="settings-row-copy">
              <span class="settings-icon" aria-hidden="true">🎯</span>
              <span class="settings-row-text">
                <strong>Target Belajar Mingguan</strong>
                <small>Pilih jumlah modul yang ingin diselesaikan</small>
              </span>
            </div>
            <div class="settings-segmented" role="group" aria-label="Target belajar mingguan">
              ${[1, 2, 3].map((goal) => `
                <button class="settings-segment ${state.weeklyGoalModules === goal ? "is-selected" : ""}"
                  type="button" data-action="weekly-goal" data-value="${goal}"
                  aria-pressed="${state.weeklyGoalModules === goal}">${goal}</button>`).join("")}
            </div>
          </div>
        </article>

        <article class="card profile-panel settings-card">
          <h3 class="settings-card-title">Data &amp; Informasi Aplikasi</h3>
          <div class="settings-row">
            <div class="settings-row-copy">
              <span class="settings-icon" aria-hidden="true">↓</span>
              <span class="settings-row-text">
                <strong>Unduh Ringkasan Progres</strong>
                <small>Simpan catatan nilai dan status 16 modul praktikum</small>
              </span>
            </div>
            <button class="settings-action-button" type="button" data-action="export-progress">Ekspor</button>
          </div>
          <button class="settings-row settings-row-button" type="button" data-action="settings-guide"
            aria-expanded="${state.toolkitGuideOpen}">
            <span class="settings-row-copy">
              <span class="settings-icon" aria-hidden="true">📖</span>
              <span class="settings-row-text">
                <strong>Panduan Penggunaan Toolkit</strong>
                <small>Cara cepat menggunakan kalkulator &amp; asisten real-time</small>
              </span>
            </span>
            <span class="settings-row-arrow" aria-hidden="true">${state.toolkitGuideOpen ? "⌄" : "›"}</span>
          </button>
          ${state.toolkitGuideOpen ? `
            <div class="settings-guide-content">
              <p><strong>Konversi Satuan:</strong> pilih kategori dan satuan asal/tujuan; hasil berubah otomatis saat nilai diubah.</p>
              <p><strong>Kalkulator Lab:</strong> masukkan data pada kartu kalkulator. Hasil dan grafik diperbarui langsung.</p>
              <p><strong>Konstanta Fisika:</strong> cari konstanta yang diperlukan dan gunakan tombol salin pada kartunya.</p>
              <p><strong>Kumpulan Rumus:</strong> cari nama materi atau gunakan filter untuk meninjau persamaan dan variabelnya.</p>
              <button class="secondary-button settings-guide-link" type="button" data-action="open-toolkit">Buka Toolkit</button>
            </div>` : ""}
          <div class="settings-row">
            <div class="settings-row-copy">
              <span class="settings-icon settings-reset-icon" aria-hidden="true">↻</span>
              <span class="settings-row-text">
                <strong>Reset Progres Belajar</strong>
                <small>Kembalikan semua poin dan status modul ke awal</small>
              </span>
            </div>
            <button class="settings-reset-button" type="button" data-action="reset-progress">Reset</button>
          </div>
          ${state.settingsNotice ? `<p class="settings-notice" role="status">${escapeHtml(state.settingsNotice)}</p>` : ""}
          <p class="settings-version">Labora.exp • Asisten Praktikum Fisika v1.0</p>
        </article>
      </section>
    </section>`;
}

/* =========================================================
   3. HALAMAN AWAL DAN BERANDA
   ========================================================= */
function renderWelcome() {
  return `
    <section class="screen welcome-screen">
      <header class="welcome-header">
        <div class="header-actions">${themeButton()}</div>
        <img class="brand-mark" src="assets/labora-logo.webp" alt="Logo Labora" decoding="async">
        <p class="eyebrow" style="margin-top:20px">RUANG BELAJAR DIGITAL</p>
        <h1>Selamat datang!</h1>
        <p class="header-copy">Masukkan nama Anda sebelum mulai menjelajahi 16 modul pembelajaran.</p>
      </header>
      <div class="welcome-header-spacer" aria-hidden="true"></div>
      <div class="welcome-form-wrap">
        <form class="card welcome-card" data-form="welcome">
          <label class="field-label" for="learner-name">Siapa nama Anda?</label>
          <input class="text-input" id="learner-name" name="name" maxlength="40" autocomplete="given-name" placeholder="Ketik nama panggilan..." />
          <div class="avatar-picker">
            <p class="field-label avatar-picker-label" id="avatar-picker-label">Pilih avatar</p>
            <div class="avatar-grid" role="group" aria-labelledby="avatar-picker-label">
              ${AVATARS.map((avatar) => `
                <button class="avatar-option ${state.avatar === avatar.file ? "is-selected" : ""}"
                  type="button" data-action="select-avatar" data-avatar="${avatar.file}"
                  aria-label="Pilih avatar ${avatar.label}" aria-pressed="${state.avatar === avatar.file}">
                  <img src="avatar/${avatar.file}" alt="" loading="lazy" />
                </button>`).join("")}
            </div>
          </div>
          <button class="primary-button" type="submit">Mulai Belajar <span aria-hidden="true">→</span></button>
          <button class="text-button" type="button" data-action="skip-name">Lewati (Masuk sebagai Pelajar)</button>
        </form>
      </div>
    </section>`;
}

function renderHome() {
  const count = completedCount();
  const percent = Math.round(count / MATERIALS.length * 100);
  return `
    <section class="screen">
      <header class="home-hero">
        <div class="home-hero-top">
          <span class="home-brand"><span aria-hidden="true"><img src="assets/labora-logo.webp" alt="" decoding="async"></span>Labora.exp</span>
          ${themeButton()}
        </div>
        <p class="eyebrow">ASISTEN PRAKTIKUM FISIKA REAL-TIME</p>
        <h1>${timeGreeting()}, ${escapeHtml(state.name.trim() || "Pelajar")}!</h1>
        <p class="home-hero-copy">${escapeHtml(state.homeQuote).replace(/\*([^*]+)\*/g, "<em>$1</em>")}</p>
      </header>
      <div class="home-hero-spacer" aria-hidden="true"></div>
      <div class="page-frame home-content-frame">
        <div class="dashboard-head">
          <div class="dashboard-toolbar">
            <button class="card profile-card" type="button" data-action="edit-name" aria-label="Ubah nama pengguna">
              <span>
                <span class="profile-name">${escapeHtml(state.name || "Pelajar")}</span>
                <span class="profile-role">STUDENT · UBAH PROFIL</span>
              </span>
              <span class="avatar" aria-hidden="true"><img src="avatar/${state.avatar}" alt="" /></span>
            </button>
          </div>
          <div class="stats-grid">
            <div class="card progress-card">
              <div class="progress-ring" style="--progress:${percent}%"><strong>${percent}%</strong></div>
              <span class="progress-label">PROGRESS</span>
            </div>
            <div class="card stat-card"><span>TOTAL POIN</span><strong>${points().toLocaleString("id-ID")} Pts</strong></div>
            <div class="card stat-card"><span>MATERI SELESAI</span><strong>${count}/${MATERIALS.length} Selesai</strong></div>
          </div>
        </div>
        <div class="content-pad" style="padding-top:0">
          <div class="section-heading">
            <h2>Modul belajar</h2>
            <small>Geser untuk melihat ${MATERIALS.length} materi</small>
          </div>
          <div class="module-carousel-track" data-module-carousel role="group"
            aria-label="Carousel materi. Geser ke samping untuk melihat semua materi.">
            ${Array.from({ length: 3 }, (_, copyIndex) =>
              MATERIALS.map((item) => moduleCard(item, copyIndex)).join("")
            ).join("")}
          </div>
          <button class="primary-button" style="margin-top:16px" type="button" data-action="show-materials">
            Jelajahi 16 materi <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>`;
}

/* =========================================================
   4. HALAMAN KUIS DAN PERINGKAT
   ========================================================= */
function submitQuiz() {
  if (!state.quizActiveSlug || state.quizSubmitted) return;
  const questions = (window.LABORA_QUIZ_DATA || []).filter((question) => question.slug === state.quizActiveSlug);
  if (!questions.length || questions.some((question) => state.quizAnswers[question.id] === undefined)) return;
  const correctCount = questions.reduce((total, question) => (
    total + (Number(state.quizAnswers[question.id]) === question.jawaban ? 1 : 0)
  ), 0);
  const elapsedSeconds = state.quizStartedAt
    ? Math.max(1, Math.round((Date.now() - state.quizStartedAt) / 1000))
    : 1;
  const targetSeconds = questions.length * 12;
  const speedRatio = elapsedSeconds <= targetSeconds
    ? 1
    : Math.max(0, 1 - (elapsedSeconds - targetSeconds) / (targetSeconds * 2));
  const accuracyScore = (correctCount / questions.length) * 80;
  const speedScore = speedRatio * 20;
  const combinedScore = correctCount === questions.length && elapsedSeconds <= targetSeconds
    ? 100
    : Math.round(accuracyScore + speedScore);
  state.quizFinalScore = combinedScore;
  const previousCorrectScore = Number(state.quizBestScores[state.quizActiveSlug] || 0);
  const previousBest = previousCorrectScore;
  if (correctCount > previousBest) {
    state.quizPoints = (state.quizPoints || 0) + (correctCount - previousBest) * 10;
    state.quizBestScores[state.quizActiveSlug] = correctCount;
  }
  state.quizSubmitted = true;
  saveState();
  render();
  window.setTimeout(() => showQuizResultPopup(combinedScore, correctCount, questions.length, elapsedSeconds), 0);
}

function randomQuizMessage(category) {
  const messages = QUIZ_RESULT_MESSAGES[category];
  return messages[Math.floor(Math.random() * messages.length)];
}

function showQuizResultPopup(finalScore, correctCount, totalCount, elapsedSeconds) {
  const category = finalScore === 100
    ? "perfect"
    : (finalScore >= 60 ? "near" : "fail");
  const categoryTitle = category === "perfect"
    ? "Menang / Nilai Sempurna"
    : (category === "near" ? "Kurang Sempurna" : "Gagal");
  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;
  const timeText = `${minutes}:${String(seconds).padStart(2, "0")}`;
  const popup = document.createElement("div");
  popup.className = "quiz-result-overlay";
  popup.innerHTML = `
    <section class="quiz-result-popup" role="dialog" aria-modal="true" aria-label="Hasil kuis">
      <p class="eyebrow">${categoryTitle}</p>
      <div class="quiz-final-score">${finalScore}</div>
      <p class="quiz-final-score-label">Skor Akhir</p>
      <div class="quiz-result-metrics">
        <span><strong>${correctCount}/${totalCount}</strong> Tepat</span>
        <span><strong>${timeText}</strong> Waktu</span>
      </div>
      <p class="quiz-result-message">${escapeHtml(randomQuizMessage(category))}</p>
      <button class="primary-button" type="button" data-action="close-quiz-result">Lihat hasil</button>
    </section>`;
  document.body.append(popup);
}

function renderQuiz() {
  if (state.quizActiveSlug) {
    const questions = (window.LABORA_QUIZ_DATA || []).filter((question) => question.slug === state.quizActiveSlug);
    const material = questions[0] ? questions[0].materi : "Kuis";
    const score = questions.reduce((total, question) => (
      total + (Number(state.quizAnswers[question.id]) === question.jawaban ? 1 : 0)
    ), 0);
    return `
      <section class="screen content-pad page-frame quiz-screen">
        <div class="page-toolbar">
          <button class="text-button" type="button" data-action="back-quiz">← Semua kuis</button>
          ${themeButton()}
        </div>
        <p class="eyebrow">KUIS PER MATERI</p>
        <h1 class="page-title">${escapeHtml(material)}</h1>
        <p class="page-description">${questions.length} soal · jawaban benar bernilai 10 poin.</p>
        ${state.quizSubmitted ? `<div class="quiz-score-card"><strong>${score}/${questions.length} benar</strong><span>Skor: ${score * 10} poin</span></div>` : ""}
        <form class="quiz-question-list" data-quiz-form>
          ${questions.map((question, questionIndex) => `
            <fieldset class="quiz-question" ${state.quizSubmitted ? "disabled" : ""}>
              <legend>${questionIndex + 1}. ${escapeHtml(question.pertanyaan)}</legend>
              <div class="quiz-options">
                ${question.opsi.map((option, optionIndex) => {
                  const selected = Number(state.quizAnswers[question.id]) === optionIndex;
                  const isCorrect = optionIndex === question.jawaban;
                  const selectedIncorrect = state.quizSubmitted && selected && !isCorrect;
                  const resultClass = state.quizSubmitted
                    ? (isCorrect ? " is-correct" : (selectedIncorrect ? " is-wrong" : ""))
                    : "";
                  return `
                    <label class="quiz-option${selected ? " is-selected" : ""}${resultClass}">
                      <input type="radio" name="quiz-${question.id}" value="${optionIndex}"
                        data-action="quiz-answer" data-question-id="${question.id}" ${selected ? "checked" : ""}>
                      <span class="quiz-option-letter">${String.fromCharCode(65 + optionIndex)}</span>
                      <span>${escapeHtml(option)}</span>
                    </label>`;
                }).join("")}
              </div>
              ${state.quizSubmitted ? `<p class="quiz-explanation"><strong>Pembahasan:</strong> ${escapeHtml(question.pembahasan)}</p>` : ""}
            </fieldset>`).join("")}
          ${state.quizSubmitted
            ? `<button class="primary-button" type="button" data-action="back-quiz">Kembali ke daftar kuis</button>`
            : `<button class="primary-button" type="submit" data-action="submit-quiz" ${Object.keys(state.quizAnswers).length < questions.length ? "disabled" : ""}>Selesai &amp; Nilai</button>`}
        </form>
      </section>`;
  }
  const quizRows = window.LABORA_QUIZ_DATA || [];
  const availableSlugs = [...new Set(quizRows.map((question) => question.slug))];
  return `
    <section class="screen content-pad page-frame">
      <div class="page-toolbar">
        <div>
          <p class="eyebrow">LATIHAN MANDIRI</p>
          <h1 class="page-title">Kuis &amp; Evaluasi</h1>
        </div>
        ${themeButton()}
      </div>
      <p class="page-description">Pilih kuis per materi. Materi yang belum memiliki soal dikunci.</p>
      ${MATERIALS.map((item) => {
        const question = quizRows.find((row) => row.slug === (availableSlugs.includes(item.slug) ? item.slug : ""));
        const slug = availableSlugs.find((availableSlug) => {
          const row = quizRows.find((candidate) => candidate.slug === availableSlug);
          return row && row.materi.toLocaleLowerCase("id").startsWith(item.title.toLocaleLowerCase("id"));
        });
        if (!slug) {
          return `
            <div class="card quiz-card is-locked" aria-disabled="true">
              ${materialIcon(item)}
              <span class="quiz-card-copy"><strong>Modul ${item.id}: ${escapeHtml(item.title)}</strong><p>Belum tersedia · dikunci</p></span>
              <span aria-hidden="true">🔒</span>
            </div>`;
        }
        const questions = quizRows.filter((row) => row.slug === slug);
        const best = Number(state.quizBestScores[slug] || 0);
        return `
          <button class="card quiz-card" type="button" data-action="open-quiz" data-slug="${slug}">
            ${materialIcon(item)}
            <span class="quiz-card-copy"><strong>Modul ${item.id}: ${escapeHtml(item.title)}</strong><p>${questions.length} soal · terbaik ${best}/${questions.length}</p></span>
            <span class="row-arrow" aria-hidden="true">▶</span>
          </button>`;
      }).join("")}
      <p class="muted quiz-points-note">Poin kuis tersimpan: ${(state.quizPoints || 0).toLocaleString("id-ID")} Pts</p>
    </section>`;
}

function renderRanking() {
  const count = completedCount();
  const achievements = [
    { title: "Eksperimen Pertama", description: "Selesaikan satu sesi eksperimen dengan data baru.", earned: state.experimentSessionsCompleted >= 1 },
    { title: "Eksperimen ke-3", description: "Selesaikan 3 sesi eksperimen.", earned: state.experimentSessionsCompleted >= 3 },
    { title: "Eksperimen ke-6", description: "Selesaikan 6 sesi eksperimen.", earned: state.experimentSessionsCompleted >= 6 },
    { title: "Eksperimen ke-9", description: "Selesaikan 9 sesi eksperimen.", earned: state.experimentSessionsCompleted >= 9 },
    { title: "Eksperimen ke-14", description: "Selesaikan 14 sesi eksperimen.", earned: state.experimentSessionsCompleted >= 14 },
    { title: "Tamat 16 Materi", description: `Selesaikan seluruh ${MATERIALS.length} materi.`, earned: count >= MATERIALS.length }
  ];
  return `
    <section class="screen content-pad page-frame">
      <div class="page-toolbar">
        <div>
          <p class="eyebrow">PENCAPAIAN BELAJAR</p>
          <h1 class="page-title">Peringkat</h1>
        </div>
        ${themeButton()}
      </div>
      <div class="card rank-card">
        <span class="trophy" aria-hidden="true">🏆</span>
        <span>
          <strong>${escapeHtml(state.name || "Pelajar")}</strong>
          <p>${points().toLocaleString("id-ID")} Pts · ${state.experimentSessionsCompleted} sesi eksperimen · peringkat pelajar</p>
        </span>
      </div>
      <div class="section-heading" style="margin-top:25px"><h2>Pencapaian</h2></div>
      <div class="achievement-list">
        ${achievements.map((achievement) => `
          <article class="card achievement-card ${achievement.earned ? "is-earned" : ""}">
            <span class="achievement-icon" aria-hidden="true">${achievement.earned ? "🏅" : "🔒"}</span>
            <span><strong>${achievement.title}</strong><p>${achievement.description}</p></span>
          </article>`).join("")}
      </div>
    </section>`;
}

/* =========================================================
   5. DAFTAR MATERI DAN DETAIL MATERI
   ========================================================= */
const TOOLKIT_TABS = [
  { id: "converter", label: "Konversi Satuan" },
  { id: "calculator", label: "Kalkulator Lab" },
  { id: "constants", label: "Konstanta Fisika" },
  { id: "formulas", label: "Kumpulan Rumus" }
];

const UNIT_CONVERTER_FEATURED = ["length", "mass", "angle", "energy"];
const UNIT_CONVERTER_PRESENTATIONS = {
  length: {
    title: "Panjang", icon: "↔", from: "cm", to: "m",
    examples: [["1 km → m", "1", "km", "m"], ["250 cm → m", "250", "cm", "m"]]
  },
  mass: {
    title: "Massa", icon: "barbell", from: "g", to: "kg",
    examples: [["500 g → kg", "500", "g", "kg"], ["2 kg → g", "2", "kg", "g"]]
  },
  angle: {
    title: "Sudut", icon: "∠", from: "°", to: "rad",
    examples: [["90° → rad", "90", "°", "rad"], ["π rad → °", String(Math.PI), "rad", "°"]]
  },
  energy: {
    title: "Energi", icon: "⚡︎", from: "J", to: "eV",
    examples: [["1 eV → J", "1", "eV", "J"], ["1 J → eV", "1", "J", "eV"], ["1 kJ → J", "1", "kJ", "J"]]
  },
  time: { title: "Waktu", icon: "◷", from: "ms", to: "s" },
  frequency: { title: "Frekuensi", icon: "≋", from: "kHz", to: "Hz" },
  force: { title: "Gaya", icon: "apple", from: "N", to: "dyne" },
  pressure: { title: "Tekanan", icon: "◉", from: "kPa", to: "Pa" },
  viscosity: { title: "Viskositas", icon: "η", from: "P", to: "Pa·s" },
  charge: { title: "Muatan listrik", icon: "±", from: "mC", to: "C" },
  resistance: { title: "Hambatan listrik", icon: "Ω", from: "kΩ", to: "Ω" },
  capacitance: { title: "Kapasitansi", icon: "▤", from: "μF", to: "F" },
  inductance: { title: "Induktansi", icon: "L", from: "mH", to: "H" },
  temperature: { title: "Suhu", icon: "°", from: "°C", to: "K" }
};

function renderToolkit() {
  const activeTab = TOOLKIT_TABS.some((tab) => tab.id === state.toolkitTab)
    ? state.toolkitTab
    : TOOLKIT_TABS[0].id;
  state.toolkitTab = activeTab;
  let panel;
  if (activeTab === "converter") panel = renderUnitConverter();
  else if (activeTab === "calculator") panel = renderLabCalculator();
  else if (activeTab === "constants") panel = renderPhysicsConstants();
  else panel = renderFormulaCollection();
  return `
    <section class="screen page-frame toolkit-screen">
      <header class="toolkit-heading">
        <p class="eyebrow">LABORA.EXP · TOOLKIT</p>
        <h1 class="page-title">Peralatan Praktikum</h1>
      </header>
      <div class="toolkit-heading-spacer" aria-hidden="true"></div>
      <div class="toolkit-content">
        <p class="page-description">Konversi, hitung, dan cari referensi fisika dalam satu tempat.</p>
        <div class="toolkit-tabs" role="tablist" aria-label="Menu Toolkit">
          ${TOOLKIT_TABS.map((tab) => `
            <button class="toolkit-tab ${activeTab === tab.id ? "is-active" : ""}" type="button"
              role="tab" id="toolkit-tab-${tab.id}" aria-selected="${activeTab === tab.id}"
              aria-controls="toolkit-panel" data-action="toolkit-tab" data-toolkit-tab="${tab.id}">
              ${tab.label}
            </button>`).join("")}
        </div>
        <div class="toolkit-panel" id="toolkit-panel" role="tabpanel" aria-labelledby="toolkit-tab-${activeTab}">
          ${panel}
        </div>
        <div class="toolkit-toast" role="status" aria-live="polite" data-toolkit-toast hidden></div>
      </div>
    </section>`;
}

function renderUnitConverter() {
  const featured = UNIT_CONVERTER_FEATURED
    .map((id) => TOOLKIT.units.find((item) => item.id === id))
    .filter(Boolean);
  const additional = TOOLKIT.units.filter((item) => !UNIT_CONVERTER_FEATURED.includes(item.id));
  return `
    <div class="converter-section-heading">
      <h2>KONVERTER SATUAN</h2>
      <span class="converter-heading-rule" aria-hidden="true"></span>
      <span class="converter-count">${featured.length} alat konversi</span>
    </div>
    <div class="converter-grid">
      ${featured.map(renderConverterCard).join("")}
    </div>
    ${additional.length ? `
      <details class="converter-more">
        <summary><span>Kategori konversi lainnya</span><small>${additional.length} alat tambahan</small></summary>
        <div class="converter-grid">${additional.map(renderConverterCard).join("")}</div>
      </details>` : ""}`;
}

function renderConverterCard(category) {
  const presentation = UNIT_CONVERTER_PRESENTATIONS[category.id];
  if (!presentation) {
    console.error(`Tampilan konverter untuk kategori "${category.id}" tidak tersedia.`);
    return "";
  }
  const iconMarkup = presentation.icon === "barbell"
    ? `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
        stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
        <path d="M3 9v6M6 7v10M6 12h12M18 7v10M21 9v6" />
      </svg>`
    : presentation.icon === "apple"
      ? `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
          stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 8.2c-1.4-1.5-3.9-1.7-5.5-.2-2.8 2.6-.6 8.6 1.8 10.2 1.1.7 2.4.2 3.7.2s2.6.5 3.7-.2c2.4-1.6 4.6-7.6 1.8-10.2-1.6-1.5-4.1-1.3-5.5.2Z" />
          <path d="M12 8c-.2-2.2.8-3.6 2.8-4.5M13.1 5.4c1.4-.2 2.5.2 3.2 1.2" />
        </svg>`
      : escapeHtml(presentation.icon);
  const optionMarkup = (selectedUnit) => category.units.map(([symbol, name]) => `
    <option value="${escapeHtml(symbol)}" ${symbol === selectedUnit ? "selected" : ""}>
      ${escapeHtml(name)} (${escapeHtml(symbol)})
    </option>`).join("");
  const examples = presentation.examples || [
    [`1 ${presentation.from} → ${presentation.to}`, "1", presentation.from, presentation.to],
    [`10 ${presentation.from} → ${presentation.to}`, "10", presentation.from, presentation.to]
  ];
  return `
    <article class="card toolkit-card converter-card" data-converter-card="${escapeHtml(category.id)}">
      <header class="converter-card-header">
        <span class="converter-card-icon" aria-hidden="true">${iconMarkup}</span>
        <div>
          <h3>${escapeHtml(presentation.title)}</h3>
          <p>Konversi dua arah</p>
        </div>
      </header>
      <div class="converter-value-grid">
        <label class="converter-field">
          <span>Nilai</span>
          <input class="text-input" type="number" step="any" inputmode="decimal"
            data-converter-value placeholder="Masukkan nilai" aria-label="Nilai ${escapeHtml(presentation.title)}">
        </label>
        <label class="converter-field">
          <span>Hasil</span>
          <input class="text-input converter-output" type="text" data-converter-output readonly
            placeholder="—" aria-label="Hasil konversi ${escapeHtml(presentation.title)}">
        </label>
      </div>
      <div class="converter-unit-row">
        <label class="converter-unit-select">
          <select class="text-input" data-converter-unit="from"
            aria-label="Satuan asal ${escapeHtml(presentation.title)}">${optionMarkup(presentation.from)}</select>
        </label>
        <button class="converter-swap" type="button" data-action="swap-converter-units"
          aria-label="Tukar satuan ${escapeHtml(presentation.title)}">⇄</button>
        <label class="converter-unit-select">
          <select class="text-input" data-converter-unit="to"
            aria-label="Satuan tujuan ${escapeHtml(presentation.title)}">${optionMarkup(presentation.to)}</select>
        </label>
      </div>
      <div class="converter-examples" aria-label="Contoh konversi cepat">
        ${examples.map(([label, value, from, to]) => `
          <button type="button" class="converter-example" data-action="apply-converter-example"
            data-example-value="${escapeHtml(value)}" data-example-from="${escapeHtml(from)}"
            data-example-to="${escapeHtml(to)}">${escapeHtml(label)}</button>`).join("")}
      </div>
      <footer class="converter-card-footer">
        <p data-converter-note role="status" aria-live="polite">Masukkan nilai untuk mulai.</p>
        <button class="converter-copy-button" type="button" data-action="copy-converter-result"
          data-copy-value="" disabled>Salin hasil</button>
      </footer>
    </article>`;
}

function renderLabCalculator() {
  return `
    <section class="lab-calculator">
      <header class="lab-calculator-heading">
        <h2><span class="lab-live-dot" aria-hidden="true"></span>KALKULATOR LABORATORIUM</h2>
        <p>Hasil diperbarui langsung</p>
      </header>
      <div class="lab-calculator-grid">
        <article class="lab-calculator-card" data-lab-card data-lab-calculator="relative">
          <header class="lab-card-heading">
            <span class="lab-card-icon" aria-hidden="true">Δ</span>
            <div><div class="lab-card-title-row"><h3>Galat Relatif</h3><span class="lab-card-tag">Pengukuran</span></div>
              <p>Bandingkan nilai ukur dengan nilai teori.</p></div>
          </header>
          <div class="lab-card-inputs">
            <label class="lab-field"><span>Nilai ukur</span>
              <input class="text-input" type="number" step="any" inputmode="decimal" data-lab-input="measured" placeholder="Contoh: 9.72" /></label>
            <label class="lab-field"><span>Nilai teori</span>
              <input class="text-input" type="number" step="any" inputmode="decimal" data-lab-input="theory" placeholder="Contoh: 9.81" /></label>
          </div>
          <div class="lab-output-grid">
            ${renderLabOutput("Galat relatif", "relative-percent", "%")}
            ${renderLabOutput("Selisih mutlak", "relative-absolute", "satuan")}
          </div>
          <p class="lab-card-error" data-lab-error role="alert" hidden></p>
        </article>

        <article class="lab-calculator-card" data-lab-card data-lab-calculator="statistics">
          <header class="lab-card-heading">
            <span class="lab-card-icon" aria-hidden="true">x̄</span>
            <div><div class="lab-card-title-row"><h3>Ralat Statistik</h3><span class="lab-card-tag">Pengukuran</span></div>
              <p>Ringkasan statistik untuk data pengukuran berulang.</p></div>
          </header>
          <label class="lab-field"><span>Deret data <small>pisahkan angka dengan koma</small></span>
            <textarea class="text-input lab-textarea" rows="3" data-lab-input="values" placeholder="Contoh: 10.1, 10.3, 10.2"></textarea></label>
          <div class="lab-output-grid lab-output-grid-three">
            ${renderLabOutput("Rata-rata x̄", "statistics-mean", "")}
            ${renderLabOutput("Std. deviasi s", "statistics-deviation", "")}
            ${renderLabOutput("Ketidakpastian Δx = s/√n", "statistics-uncertainty", "")}
          </div>
          <div class="lab-card-footer">
            <p class="lab-card-error" data-lab-error role="alert" hidden></p>
            <button class="lab-copy-button" type="button" data-action="copy-lab-result" data-copy-value="" disabled>Salin x̄ ± Δx</button>
          </div>
        </article>

        <article class="lab-calculator-card" data-lab-card data-lab-calculator="photon">
          <header class="lab-card-heading">
            <span class="lab-card-icon" aria-hidden="true">hν</span>
            <div><div class="lab-card-title-row"><h3>Foton</h3><span class="lab-card-tag">Fismod</span></div>
              <p>Hitung frekuensi dan energi dari panjang gelombang.</p></div>
          </header>
          <label class="lab-field"><span>Panjang gelombang (nm)</span>
            <input class="text-input" type="number" min="0" step="any" inputmode="decimal"
              data-lab-input="wavelengthNm" placeholder="Contoh: 550" /></label>
          <div class="lab-spectrum">
            <div class="lab-spectrum-labels" aria-hidden="true"><span>Gamma</span><span>Sinar-X</span><span>UV</span><span>Tampak</span><span>IR</span><span>Mikro</span><span>Radio</span></div>
            <div class="lab-spectrum-bar" aria-hidden="true"></div>
            <input class="lab-spectrum-slider" type="range" min="-6" max="12" step="0.01" value="2.74"
              data-photon-slider aria-label="Pilih panjang gelombang pada skala logaritmik" />
            <p class="lab-spectrum-active"><span class="lab-spectrum-dot" data-spectrum-dot></span>
              <span data-spectrum-name>Cahaya tampak · hijau</span></p>
          </div>
          <div class="lab-output-grid lab-output-grid-three">
            ${renderLabOutput("Frekuensi ν", "photon-frequency", "Hz")}
            ${renderLabOutput("Energi E", "photon-energy", "J")}
            ${renderLabOutput("Energi", "photon-energy-ev", "eV")}
          </div>
          <p class="lab-card-error" data-lab-error role="alert" hidden></p>
        </article>

        <article class="lab-calculator-card" data-lab-card data-lab-calculator="regression">
          <header class="lab-card-heading">
            <span class="lab-card-icon" aria-hidden="true">m</span>
            <div><div class="lab-card-title-row"><h3>Regresi Linear</h3><span class="lab-card-tag">Analisis Data</span></div>
              <p>Temukan garis terbaik dari pasangan data x dan y.</p></div>
          </header>
          <label class="lab-field"><span>Pasangan data <small>satu pasangan x, y per baris</small></span>
            <textarea class="text-input lab-textarea lab-regression-input" rows="4" data-lab-input="pairs"
              placeholder="Contoh:&#10;1, 2.1&#10;2, 4.0&#10;3, 5.9"></textarea></label>
          <div class="lab-output-grid lab-output-grid-three">
            ${renderLabOutput("Gradien m", "regression-slope", "")}
            ${renderLabOutput("Intersep c", "regression-intercept", "")}
            ${renderLabOutput("Koefisien R²", "regression-r-squared", "")}
          </div>
          <div class="lab-regression-preview">
            <div class="lab-preview-heading"><span>Preview regresi linear</span><span><i class="lab-legend-dot"></i>Data <i class="lab-legend-line"></i>Fit</span></div>
            <svg class="lab-regression-svg" data-regression-plot viewBox="0 0 360 180" role="img" aria-label="Grafik sebar data dan garis regresi">
              <text x="180" y="92" text-anchor="middle">Masukkan minimal dua pasangan data</text>
            </svg>
          </div>
          <p class="lab-card-error" data-lab-error role="alert" hidden></p>
        </article>
      </div>
    </section>`;
}

function renderLabOutput(label, key, unit) {
  return `<div class="lab-output-card"><span>${label}</span><strong data-output-value="${key}">—</strong>${unit ? `<small>${unit}</small>` : ""}</div>`;
}
function renderPhysicsConstants() {
  return `
    <div class="toolkit-section-heading">
      <div><h2>Konstanta Fisika</h2><p>Nilai referensi untuk perhitungan praktikum.</p></div>
    </div>
    <label class="search-wrap toolkit-search-wrap">
      <input class="search-input" type="search" data-constant-search value="${escapeHtml(state.constantSearch)}"
        placeholder="Cari nama, simbol, atau satuan..." aria-label="Cari konstanta fisika" />
    </label>
    <div class="toolkit-constant-grid">
      ${TOOLKIT.constants.map((constant) => `
        <article class="card toolkit-card constant-card"
          data-constant-card="${escapeHtml(`${constant.symbol} ${constant.name} ${constant.value} ${constant.unit}`.toLocaleLowerCase("id"))}">
          <div class="constant-card-heading">
            <span class="constant-symbol">${escapeHtml(constant.symbol)}</span>
            <span>${escapeHtml(constant.name)}</span>
          </div>
          <strong class="constant-value">${escapeHtml(constant.value)}</strong>
          <span class="constant-unit">${escapeHtml(constant.unit)}</span>
          <button class="secondary-button constant-copy-button" type="button" data-action="copy-constant"
            data-copy-value="${escapeHtml(constant.copy || constant.value)}"
            aria-label="Salin nilai ${escapeHtml(constant.name)}">
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <rect x="5" y="5" width="8" height="9" rx="1.5"></rect>
              <path d="M3 11V3.5A1.5 1.5 0 0 1 4.5 2H10"></path>
            </svg>
            <span>Salin</span>
          </button>
        </article>`).join("")}
    </div>
    <p class="toolkit-empty-state" data-constant-empty hidden>Konstanta tidak ditemukan.</p>`;
}

function renderFormulaCollection() {
  const sortedMaterials = [...MATERIALS].sort((a, b) => a.id - b.id);
  return `
    <div class="toolkit-section-heading">
      <div><h2>Kumpulan Rumus</h2><p>Rumus ringkas dan keterangan variabel dalam satuan SI.</p></div>
    </div>
    <div class="formula-filters">
      <label class="search-wrap toolkit-search-wrap">
        <input class="search-input" type="search" data-formula-search value="${escapeHtml(state.formulaSearch)}"
          placeholder="Cari materi atau rumus..." aria-label="Cari rumus" />
      </label>
      <label class="toolkit-field">
        <span>Filter materi</span>
        <select class="text-input" data-formula-module>
          <option value="all" ${state.formulaModuleFilter === "all" ? "selected" : ""}>Semua 16 materi</option>
          ${sortedMaterials.map((item) => `<option value="${item.id}" ${String(state.formulaModuleFilter) === String(item.id) ? "selected" : ""}>${item.id}. ${escapeHtml(item.title)}</option>`).join("")}
        </select>
      </label>
    </div>
    <div class="formula-card-grid">
      ${[...TOOLKIT.formulas].sort((a, b) => a.id - b.id).map((formula) => {
        const material = MATERIALS.find((item) => item.id === formula.id);
        const searchable = `${material.title} ${formula.equations.join(" ")} ${formula.variables} ${formula.note || ""}`.toLocaleLowerCase("id");
        return `
          <article class="card toolkit-card formula-card" data-formula-id="${formula.id}"
            data-formula-search="${escapeHtml(searchable)}">
            <div class="formula-card-title"><span>Modul ${String(formula.id).padStart(2, "0")}</span><h3>${escapeHtml(material.title)}</h3></div>
            <div class="formula-equations" aria-label="Persamaan ${escapeHtml(material.title)}">
              ${formula.equations.map((equation) => `<div class="formula-equation">${formatFormulaText(equation)}</div>`).join("")}
            </div>
            <div class="formula-variables">
              <span class="formula-variables-label">Variabel & satuan</span>
              <p>${formatFormulaText(formula.variables)}</p>
            </div>
            ${formula.note ? `<p class="formula-note">${escapeHtml(formula.note)}</p>` : ""}
            <button class="text-button formula-open-button" type="button" data-action="open-material" data-id="${formula.id}">
              Buka materi <span aria-hidden="true">→</span>
            </button>
          </article>`;
      }).join("")}
    </div>
    <p class="toolkit-empty-state" data-formula-empty hidden>Rumus tidak ditemukan untuk filter ini.</p>`;
}

function formatFormulaText(value) {
  return escapeHtml(value).replace(/_([A-Za-z0-9]+)/g, "<sub>$1</sub>");
}

function formatToolkitNumber(value) {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return "0";
  if (Math.abs(value) < 1e-4 || Math.abs(value) >= 1e7) return value.toExponential(4);
  return value.toLocaleString("id-ID", { maximumSignificantDigits: 7 });
}

function formatLabCalculatorNumber(value) {
  if (!Number.isFinite(value)) return "—";
  const precision = state.calculatorPrecision;
  if (Math.abs(value) < 1e-4 || Math.abs(value) >= 1e7) {
    return value.toExponential(precision).replace(".", ",");
  }
  return value.toLocaleString("id-ID", {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision
  });
}

function labInputValue(card, name) {
  return card.querySelector(`[data-lab-input="${name}"]`)?.value.trim() ?? "";
}

function labNumber(card, name, label) {
  const raw = labInputValue(card, name);
  if (!raw) throw new Error(`Isi ${label.toLocaleLowerCase("id")}.`);
  const value = Number(raw);
  if (!Number.isFinite(value)) throw new Error(`${label} harus berupa angka yang valid.`);
  return value;
}

function setLabOutput(card, key, value) {
  const output = card.querySelector(`[data-output-value="${key}"]`);
  if (output) output.textContent = value;
}

function resetLabOutputs(card) {
  card.querySelectorAll("[data-output-value]").forEach((output) => {
    output.textContent = "—";
  });
  const error = card.querySelector("[data-lab-error]");
  if (error) {
    error.textContent = "";
    error.hidden = true;
  }
}

function showLabError(card, error) {
  const message = card.querySelector("[data-lab-error]");
  if (!message) return;
  message.textContent = error instanceof Error ? error.message : "Perhitungan tidak dapat dilakukan.";
  message.hidden = false;
}

function updateAllLabCalculators() {
  main.querySelectorAll("[data-lab-card]").forEach(updateLabCalculator);
}

function updateLabCalculator(card) {
  const calculator = card.dataset.labCalculator;
  resetLabOutputs(card);
  const inputs = [...card.querySelectorAll("[data-lab-input]")];
  if (inputs.every((input) => !input.value.trim())) {
    const copyButton = card.querySelector("[data-action='copy-lab-result']");
    if (copyButton) {
      copyButton.disabled = true;
      copyButton.dataset.copyValue = "";
    }
    return;
  }
  try {
    if (calculator === "relative") {
      const measured = labNumber(card, "measured", "Nilai ukur");
      const theory = labNumber(card, "theory", "Nilai teori");
      const difference = Math.abs(measured - theory);
      setLabOutput(card, "relative-absolute", `${formatLabCalculatorNumber(difference)} satuan`);
      if (theory === 0) throw new Error("Galat relatif tidak terdefinisi jika nilai teori sama dengan nol.");
      setLabOutput(card, "relative-percent", `${formatLabCalculatorNumber(difference / Math.abs(theory) * 100)}%`);
      return;
    }

    if (calculator === "statistics") {
      const raw = labInputValue(card, "values");
      if (!raw) throw new Error("Masukkan deret data yang dipisahkan dengan koma.");
      const values = raw.split(",").map((part) => part.trim());
      if (values.length < 2 || values.some((part) => part === "" || !Number.isFinite(Number(part)))) {
        throw new Error("Masukkan minimal dua angka valid yang dipisahkan dengan koma.");
      }
      if (values.length > 1000) throw new Error("Maksimal 1.000 data dapat dihitung sekaligus.");
      const numbers = values.map(Number);
      const mean = numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
      const deviation = Math.sqrt(numbers.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (numbers.length - 1));
      const uncertainty = deviation / Math.sqrt(numbers.length);
      if (![mean, deviation, uncertainty].every(Number.isFinite)) throw new Error("Nilai terlalu besar untuk dihitung.");
      setLabOutput(card, "statistics-mean", formatLabCalculatorNumber(mean));
      setLabOutput(card, "statistics-deviation", formatLabCalculatorNumber(deviation));
      setLabOutput(card, "statistics-uncertainty", formatLabCalculatorNumber(uncertainty));
      const copyButton = card.querySelector("[data-action='copy-lab-result']");
      if (copyButton) {
        copyButton.dataset.copyValue = `${formatLabCalculatorNumber(mean)} ± ${formatLabCalculatorNumber(uncertainty)}`;
        copyButton.disabled = false;
      }
      return;
    }

    if (calculator === "photon") {
      const wavelengthNm = labNumber(card, "wavelengthNm", "Panjang gelombang");
      if (wavelengthNm <= 0) throw new Error("Panjang gelombang harus lebih besar dari nol.");
      const wavelengthM = wavelengthNm * 1e-9;
      const frequency = 299792458 / wavelengthM;
      const energyJ = 6.62607015e-34 * frequency;
      const energyEv = energyJ / 1.602176634e-19;
      if (![frequency, energyJ, energyEv].every(Number.isFinite)) throw new Error("Panjang gelombang berada di luar rentang perhitungan.");
      setLabOutput(card, "photon-frequency", formatLabCalculatorNumber(frequency));
      setLabOutput(card, "photon-energy", formatLabCalculatorNumber(energyJ));
      setLabOutput(card, "photon-energy-ev", formatLabCalculatorNumber(energyEv));
      updatePhotonSpectrum(card, wavelengthNm);
      return;
    }

    if (calculator === "regression") {
      const raw = labInputValue(card, "pairs");
      if (!raw) throw new Error("Masukkan pasangan x, y, satu pasangan per baris.");
      const rows = raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      if (rows.length < 2) throw new Error("Masukkan minimal dua pasangan data.");
      if (rows.length > 200) throw new Error("Maksimal 200 pasangan data dapat diplot.");
      const points = rows.map((row, index) => {
        const pair = row.split(",").map((part) => part.trim());
        if (pair.length !== 2 || pair.some((part) => part === "" || !Number.isFinite(Number(part)))) {
          throw new Error(`Baris ${index + 1} harus berisi dua angka dengan format x, y.`);
        }
        return { x: Number(pair[0]), y: Number(pair[1]) };
      });
      const meanX = points.reduce((sum, point) => sum + point.x, 0) / points.length;
      const meanY = points.reduce((sum, point) => sum + point.y, 0) / points.length;
      const sumXX = points.reduce((sum, point) => sum + (point.x - meanX) ** 2, 0);
      if (sumXX === 0) throw new Error("Nilai x harus memiliki variasi untuk menghitung regresi.");
      const sumXY = points.reduce((sum, point) => sum + (point.x - meanX) * (point.y - meanY), 0);
      const slope = sumXY / sumXX;
      const intercept = meanY - slope * meanX;
      const residualSum = points.reduce((sum, point) => sum + (point.y - (slope * point.x + intercept)) ** 2, 0);
      const totalSum = points.reduce((sum, point) => sum + (point.y - meanY) ** 2, 0);
      const rSquared = totalSum === 0 ? (residualSum === 0 ? 1 : 0) : 1 - residualSum / totalSum;
      if (![slope, intercept, rSquared].every(Number.isFinite)) throw new Error("Nilai terlalu besar untuk dihitung.");
      setLabOutput(card, "regression-slope", formatLabCalculatorNumber(slope));
      setLabOutput(card, "regression-intercept", formatLabCalculatorNumber(intercept));
      setLabOutput(card, "regression-r-squared", formatLabCalculatorNumber(rSquared));
      drawRegressionPlot(card, points, slope, intercept);
    }
  } catch (error) {
    const copyButton = card.querySelector("[data-action='copy-lab-result']");
    if (copyButton) {
      copyButton.disabled = true;
      copyButton.dataset.copyValue = "";
    }
    showLabError(card, error);
  }
}

function photonSpectrumInfo(wavelengthNm) {
  if (wavelengthNm < 0.01) return ["Sinar gamma", "#c4b5fd"];
  if (wavelengthNm < 10) return ["Sinar-X", "#93c5fd"];
  if (wavelengthNm < 380) return ["Ultraviolet (UV)", "#c084fc"];
  if (wavelengthNm <= 750) {
    if (wavelengthNm < 450) return ["Cahaya tampak · ungu/biru", "#818cf8"];
    if (wavelengthNm < 495) return ["Cahaya tampak · biru", "#38bdf8"];
    if (wavelengthNm < 570) return ["Cahaya tampak · hijau", "#4ade80"];
    if (wavelengthNm < 590) return ["Cahaya tampak · kuning", "#facc15"];
    if (wavelengthNm < 620) return ["Cahaya tampak · jingga", "#fb923c"];
    return ["Cahaya tampak · merah", "#f87171"];
  }
  if (wavelengthNm < 1e6) return ["Inframerah (IR)", "#fb923c"];
  if (wavelengthNm < 1e9) return ["Gelombang mikro", "#38bdf8"];
  return ["Gelombang radio", "#94a3b8"];
}

function updatePhotonSpectrum(card, wavelengthNm) {
  const [name, color] = photonSpectrumInfo(wavelengthNm);
  const label = card.querySelector("[data-spectrum-name]");
  const dot = card.querySelector("[data-spectrum-dot]");
  if (label) label.textContent = name;
  if (dot) dot.style.backgroundColor = color;
}

function drawRegressionPlot(card, points, slope, intercept) {
  const svg = card.querySelector("[data-regression-plot]");
  if (!svg) return;
  const width = 360;
  const height = 180;
  const padding = { left: 30, right: 12, top: 12, bottom: 24 };
  const xValues = points.map((point) => point.x);
  const yValues = points.map((point) => point.y);
  let xMin = Math.min(...xValues);
  let xMax = Math.max(...xValues);
  let yMin = Math.min(...yValues);
  let yMax = Math.max(...yValues);
  if (xMin === xMax) { xMin -= 1; xMax += 1; }
  if (yMin === yMax) { yMin -= 1; yMax += 1; }
  const xScale = (value) => padding.left + (value - xMin) / (xMax - xMin) * (width - padding.left - padding.right);
  const yScale = (value) => height - padding.bottom - (value - yMin) / (yMax - yMin) * (height - padding.top - padding.bottom);
  const dots = points.map((point) =>
    `<circle cx="${xScale(point.x).toFixed(2)}" cy="${yScale(point.y).toFixed(2)}" r="3.5" />`
  ).join("");
  const line = `M ${xScale(xMin).toFixed(2)} ${yScale(slope * xMin + intercept).toFixed(2)} L ${xScale(xMax).toFixed(2)} ${yScale(slope * xMax + intercept).toFixed(2)}`;
  svg.innerHTML = `
    <path class="lab-plot-gridline" d="M${padding.left} ${padding.top}V${height - padding.bottom}H${width - padding.right}" />
    <path class="lab-plot-fit" d="${line}" />
    <g class="lab-plot-points">${dots}</g>`;
}

function updateToolkitConverter(targetCard = null) {
  const cards = targetCard
    ? [targetCard]
    : Array.from(main.querySelectorAll("[data-converter-card]"));
  cards.forEach((card) => {
    const category = TOOLKIT.units.find((item) => item.id === card.dataset.converterCard);
    const valueInput = card.querySelector("[data-converter-value]");
    const fromSelect = card.querySelector('[data-converter-unit="from"]');
    const toSelect = card.querySelector('[data-converter-unit="to"]');
    const output = card.querySelector("[data-converter-output]");
    const note = card.querySelector("[data-converter-note]");
    const copyButton = card.querySelector('[data-action="copy-converter-result"]');
    if (!category || !valueInput || !fromSelect || !toSelect || !output || !note || !copyButton) {
      console.error("Kontrol konverter satuan tidak lengkap.", card);
      return;
    }

    const clearResult = (message) => {
      output.value = "";
      copyButton.disabled = true;
      copyButton.dataset.copyValue = "";
      note.textContent = message;
    };
    if (valueInput.value.trim() === "") {
      clearResult("Masukkan nilai untuk mulai.");
      return;
    }
    const value = Number(valueInput.value);
    if (!Number.isFinite(value)) {
      clearResult("Masukkan nilai yang valid.");
      return;
    }
    const from = category.units.find((unit) => unit[0] === fromSelect.value);
    const to = category.units.find((unit) => unit[0] === toSelect.value);
    if (!from || !to) {
      clearResult("Pilih satuan yang tersedia.");
      return;
    }

    let converted;
    if (category.id === "temperature") {
      const kelvin = value * from[2] + (from[3] || 0);
      if (kelvin < 0) {
        clearResult("Suhu tidak dapat lebih rendah dari 0 K.");
        return;
      }
      converted = (kelvin - (to[3] || 0)) / to[2];
    } else {
      converted = value * from[2] / to[2];
    }
    if (!Number.isFinite(converted)) {
      clearResult("Hasil konversi berada di luar rentang.");
      return;
    }

    const formattedValue = formatToolkitNumber(value);
    const formattedResult = formatToolkitNumber(converted);
    output.value = formattedResult;
    output.setAttribute("aria-label", `Hasil konversi ${category.label}: ${formattedResult} ${to[0]}`);
    note.textContent = `${formattedValue} ${from[0]} = ${formattedResult} ${to[0]}`;
    copyButton.dataset.copyValue = `${formattedResult} ${to[0]}`;
    copyButton.disabled = false;
  });
}

function filterToolkitConstants() {
  const input = main.querySelector("[data-constant-search]");
  const empty = main.querySelector("[data-constant-empty]");
  if (!input || !empty) return;
  const query = input.value.trim().toLocaleLowerCase("id");
  let visibleCount = 0;
  main.querySelectorAll("[data-constant-card]").forEach((card) => {
    const match = card.dataset.constantCard.includes(query);
    card.hidden = !match;
    if (match) visibleCount += 1;
  });
  empty.hidden = visibleCount > 0;
}

function filterToolkitFormulas() {
  const input = main.querySelector("[data-formula-search]");
  const filter = main.querySelector("[data-formula-module]");
  const empty = main.querySelector("[data-formula-empty]");
  if (!input || !filter || !empty) return;
  const query = input.value.trim().toLocaleLowerCase("id");
  const moduleId = filter.value;
  let visibleCount = 0;
  main.querySelectorAll("[data-formula-id]").forEach((card) => {
    const match = (moduleId === "all" || card.dataset.formulaId === moduleId)
      && card.dataset.formulaSearch.includes(query);
    card.hidden = !match;
    if (match) visibleCount += 1;
  });
  empty.hidden = visibleCount > 0;
}

async function copyToolkitText(value, successMessage) {
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard API tidak tersedia.");
    await navigator.clipboard.writeText(value);
  } catch (error) {
    try {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = value;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "fixed";
      temporaryInput.style.opacity = "0";
      document.body.append(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand("copy");
      temporaryInput.remove();
      if (!copied) throw new Error("Browser menolak operasi salin.");
    } catch (fallbackError) {
      showToolkitToast("Penyalinan gagal. Silakan salin nilainya secara manual.");
      console.warn("Teks Toolkit tidak dapat disalin.", { error, fallbackError });
      return;
    }
  }
  playInteractionSound();
  showToolkitToast(successMessage);
}

function copyToolkitConstant(value) {
  return copyToolkitText(value, "Nilai konstanta berhasil disalin.");
}

function showToolkitToast(message) {
  const toast = main.querySelector("[data-toolkit-toast]");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(state.toolkitToastTimer);
  state.toolkitToastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function renderMaterialLibrary() {
  const query = state.search.trim().toLocaleLowerCase("id");
  const filtered = MATERIALS.filter((item) =>
    `${item.title} ${item.subtitle}`.toLocaleLowerCase("id").includes(query)
  );
  return `
    <section class="screen">
      ${pageHeader("Pilih materi yang ingin dipelajari", "Cari dan buka salah satu dari 16 materi.", "PERPUSTAKAAN MATERI")}
      <div class="library-header-spacer" aria-hidden="true"></div>
      <div class="content-pad">
        <label class="search-wrap">
          <input class="search-input" type="search" data-search placeholder="Cari dari 16 materi..." value="${escapeHtml(state.search)}" aria-label="Cari materi" />
        </label>
        <div class="material-grid">
          ${filtered.map((item) => {
            const isComplete = state.completed.has(item.id);
            return `
              <button class="material-pill" type="button" data-action="open-material" data-id="${item.id}" aria-label="${escapeHtml(item.title)}${isComplete ? ", selesai" : ""}">
                ${materialIcon(item)}<span class="material-pill-title">${escapeHtml(item.title)}</span>
                ${isComplete ? '<span class="completed-mark" aria-hidden="true">✓</span>' : ""}
              </button>`;
          }).join("")}
        </div>
        ${filtered.length ? "" : '<p class="empty-state">Materi tidak ditemukan. Coba kata kunci lain.</p>'}
        <button class="primary-button" style="margin-top:18px" type="button" data-action="open-material" data-id="1">
          Mulai dari Materi 1
        </button>
      </div>
    </section>`;
}

function renderLesson() {
  const index = MATERIALS.findIndex((item) => item.id === state.selectedMaterial);
  const item = MATERIALS[index];
  if (!item) {
    state.screen = "home";
    return renderHome();
  }
  const isComplete = state.completed.has(item.id);
  const previous = MATERIALS[index - 1];
  const next = MATERIALS[index + 1];
  const expectedPdfPath = `materi/${item.title.toLocaleLowerCase("id")}.pdf`;
  let lessonContent;
  if (hasMaterialPageImages(item)) {
    const pages = Array.from({ length: item.pageImageCount }, (_, index) => {
      const pageNumber = index + 1;
      const imagePath = `${item.pageImageDirectory}/halaman-${String(pageNumber).padStart(3, "0")}.webp`;
      return `
        <figure class="lesson-page ${pageNumber === 1 ? "is-active" : "is-offscreen-right"}"
          data-page-index="${index}" style="--page-left:${index % 2 ? "calc(50% + 6px)" : "0px"}"
          aria-hidden="${pageNumber !== 1}">
          <button class="lesson-page-open" type="button" data-action="zoom-lesson-page"
            aria-label="Buka halaman ${pageNumber} materi ${escapeHtml(item.title)} untuk diperbesar">
            <img src="${escapeHtml(imagePath)}" alt="Halaman ${pageNumber} materi ${escapeHtml(item.title)}"
              loading="${pageNumber <= 2 ? "eager" : "lazy"}" decoding="async">
            <span class="lesson-page-zoom-hint" aria-hidden="true">⤢ 2× Zoom</span>
          </button>
          <figcaption>Halaman ${pageNumber} dari ${item.pageImageCount}</figcaption>
        </figure>`;
    }).join("");
    lessonContent = `
      <section class="lesson-pages" aria-label="Pembaca materi ${escapeHtml(item.title)}"
        data-current-page="0" data-transitioning="false">
        <div class="lesson-pages-toolbar">
          <p class="lesson-pages-note">Dokumen materi · ${item.pageImageCount} halaman</p>
          <output class="lesson-page-count" data-page-count aria-live="polite">
            ${item.pageImageCount > 1 ? `1–2 / ${item.pageImageCount}` : `1 / ${item.pageImageCount}`}
          </output>
        </div>
        <div class="lesson-page-stage" data-page-stage tabindex="0"
          aria-label="Halaman 1 sampai ${Math.min(2, item.pageImageCount)} dari ${item.pageImageCount}. Gunakan tombol panah kiri atau kanan untuk berpindah.">
          ${pages}
        </div>
        <div class="lesson-page-controls">
          <button class="secondary-button lesson-page-nav" type="button" data-action="lesson-page-previous" disabled>
            <span aria-hidden="true">←</span><span>Sebelumnya</span>
          </button>
          <div class="lesson-page-progress" role="progressbar" aria-label="Progres membaca"
            aria-valuemin="1" aria-valuemax="${item.pageImageCount}" aria-valuenow="1" data-page-progress>
            <span></span>
          </div>
          <button class="primary-button lesson-page-nav" type="button" data-action="lesson-page-next"
            ${item.pageImageCount === 1 ? "disabled" : ""}>
            <span>Berikutnya</span><span aria-hidden="true">→</span>
          </button>
        </div>
        <p class="lesson-page-hint" data-page-hint>Klik dua kali untuk memperbesar · geser untuk membalik halaman</p>
        <dialog class="lesson-image-dialog" data-zoom-dialog aria-label="Tampilan pembesar halaman materi">
          <div class="lesson-image-zoom-shell">
            <div class="lesson-zoom-toolbar">
              <span class="lesson-zoom-label" data-zoom-label>Zoom 100%</span>
              <div class="lesson-zoom-controls">
                <button class="lesson-zoom-button" type="button" data-action="lesson-image-zoom-out"
                  aria-label="Perkecil gambar" disabled>−</button>
                <button class="lesson-zoom-button" type="button" data-action="lesson-image-zoom-in"
                  aria-label="Perbesar gambar">+</button>
                <button class="lesson-zoom-button lesson-zoom-reset" type="button" data-action="lesson-image-zoom-reset">
                  Reset
                </button>
                <button class="lesson-zoom-button lesson-zoom-close" type="button" data-action="lesson-image-zoom-close"
                  aria-label="Tutup tampilan gambar">×</button>
              </div>
            </div>
            <div class="lesson-zoom-stage" data-zoom-stage>
              <img data-zoom-image alt="">
            </div>
            <p class="lesson-zoom-hint">Scroll atau cubit untuk zoom · seret gambar setelah diperbesar</p>
          </div>
        </dialog>
      </section>`;
  } else if (state.pdfStatus === "checking") {
    lessonContent = '<div class="card lesson-body pdf-message">Memeriksa PDF materi...</div>';
  } else if (state.pdfStatus === "available" || state.pdfStatus === "local") {
    lessonContent = `
      <div class="card lesson-pdf">
        <iframe src="${materialPdfUrl(item)}#toolbar=1&navpanes=0" title="PDF ${escapeHtml(item.title)}"></iframe>
      </div>
      ${state.pdfStatus === "local" ? `
        <p class="pdf-local-note">
          Membuka PDF lokal. Jika tidak tampil, gunakan Live Server atau
          <a href="${materialPdfUrl(item)}" target="_blank" rel="noopener">buka PDF di tab baru</a>.
        </p>` : ""}`;
  } else {
    let pdfMessage;
    if (state.pdfStatus === "local") {
      pdfMessage = `Agar PDF dapat diperiksa otomatis, jalankan web melalui Live Server atau GitHub Pages. Nama file yang diperlukan: ${expectedPdfPath}`;
    } else if (state.pdfStatus === "missing") {
      pdfMessage = `PDF belum ditemukan. Tambahkan file bernama ${expectedPdfPath} untuk menampilkannya di sini.`;
    } else if (state.pdfStatus === "error") {
      pdfMessage = `PDF tidak dapat diperiksa: ${state.pdfError}`;
    } else {
      pdfMessage = "";
    }
    lessonContent = `
      <article class="card lesson-body">
        ${pdfMessage ? `<p class="pdf-notice">${escapeHtml(pdfMessage)}</p>` : ""}
        ${escapeHtml(item.content)}
      </article>`;
  }
  return `
    <section class="screen" style="display:flex;min-height:calc(100vh - 96px);flex-direction:column">
      <header class="lesson-header">
        <div class="lesson-top-actions">
          <button class="back-button" type="button" data-action="back">← Kembali</button>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="module-badge">Modul ${item.id} / 16</span>
            ${themeButton()}
          </div>
        </div>
        <div class="lesson-heading">
          ${materialIcon(item)}
          <div><h1>${escapeHtml(item.title)}</h1><p>${escapeHtml(item.subtitle)}</p></div>
        </div>
      </header>
      <div class="lesson-header-spacer" aria-hidden="true"></div>
      ${lessonContent}
      <div class="lesson-actions">
        <div class="button-row lesson-action-row">
          <button class="primary-button" type="button" data-action="complete" data-id="${item.id}" ${isComplete ? "disabled" : ""}>
            ${isComplete ? "Materi selesai ✓" : "Tandai Materi Selesai"}
          </button>
          <button class="secondary-button" type="button" data-action="start-data" data-id="${item.id}">
            Mulai Ambil Data
          </button>
        </div>
        <div class="button-row">
          <button class="secondary-button" type="button" data-action="lesson-step" data-id="${previous ? previous.id : ""}" ${previous ? "" : "disabled"}>
            ← Sebelumnya
          </button>
          <button class="primary-button" type="button" data-action="lesson-step" data-id="${next ? next.id : ""}" ${next ? "" : "disabled"}>
            Selanjutnya →
          </button>
        </div>
      </div>
    </section>`;
}

function getLessonPageStep() {
  return window.matchMedia("(min-width: 701px)").matches ? 2 : 1;
}

function positionLessonPages(viewer, pageIndex) {
  const pages = Array.from(viewer.querySelectorAll(".lesson-page"));
  const visibleEnd = Math.min(pageIndex + getLessonPageStep(), pages.length);
  pages.forEach((page, index) => {
    page.classList.remove(
      "is-active",
      "is-offscreen-left",
      "is-offscreen-right",
      "is-entering-from-left",
      "is-entering-from-right",
      "is-incoming",
      "is-leaving-left",
      "is-leaving-right"
    );
    const isVisible = index >= pageIndex && index < visibleEnd;
    page.classList.add(isVisible ? "is-active" : index < pageIndex ? "is-offscreen-left" : "is-offscreen-right");
    page.setAttribute("aria-hidden", String(!isVisible));
  });
}

function updateLessonPageControls(viewer, pageIndex) {
  const pageCount = viewer.querySelectorAll(".lesson-page").length;
  const step = getLessonPageStep();
  const visibleEnd = Math.min(pageIndex + step, pageCount);
  const previousButton = viewer.querySelector('[data-action="lesson-page-previous"]');
  const nextButton = viewer.querySelector('[data-action="lesson-page-next"]');
  const counter = viewer.querySelector("[data-page-count]");
  const progress = viewer.querySelector("[data-page-progress]");
  const stage = viewer.querySelector("[data-page-stage]");
  const hint = viewer.querySelector("[data-page-hint]");

  if (previousButton) previousButton.disabled = pageIndex <= 0;
  if (nextButton) nextButton.disabled = pageIndex + step >= pageCount;
  if (counter) {
    counter.textContent = step === 2 && visibleEnd - pageIndex === 2
      ? `${pageIndex + 1}–${visibleEnd} / ${pageCount}`
      : `${pageIndex + 1} / ${pageCount}`;
  }
  if (progress) {
    progress.setAttribute("aria-valuenow", String(visibleEnd));
    progress.style.setProperty("--page-progress", `${(visibleEnd / pageCount) * 100}%`);
  }
  if (stage) {
    const range = visibleEnd - pageIndex === 2
      ? `Halaman ${pageIndex + 1} sampai ${visibleEnd}`
      : `Halaman ${pageIndex + 1}`;
    stage.setAttribute(
      "aria-label",
      `${range} dari ${pageCount}. Gunakan tombol panah kiri atau kanan untuk berpindah.`
    );
  }
  if (hint) {
    hint.textContent = step === 2
      ? "Tampilan dua halaman · klik dua kali untuk memperbesar · geser untuk membalik"
      : "Ketuk dua kali untuk memperbesar · geser untuk membalik halaman";
  }
}

function turnLessonPage(viewer, direction) {
  if (viewer.dataset.transitioning === "true") return;
  const pages = Array.from(viewer.querySelectorAll(".lesson-page"));
  const currentIndex = Number(viewer.dataset.currentPage);
  const step = getLessonPageStep();
  const nextIndex = currentIndex + direction * step;
  if (nextIndex < 0 || nextIndex >= pages.length) return;

  const visibleEnd = Math.min(currentIndex + step, pages.length);
  const nextVisibleEnd = Math.min(nextIndex + step, pages.length);
  const outgoing = pages.slice(currentIndex, visibleEnd);
  const incoming = pages.slice(nextIndex, nextVisibleEnd);
  const enteringClass = direction > 0 ? "is-entering-from-right" : "is-entering-from-left";
  const leavingClass = direction > 0 ? "is-leaving-left" : "is-leaving-right";
  viewer.dataset.currentPage = String(nextIndex);
  viewer.dataset.transitioning = "true";
  outgoing.forEach((page) => {
    page.classList.remove("is-active");
    page.classList.add(leavingClass);
    page.setAttribute("aria-hidden", "true");
  });
  incoming.forEach((page) => {
    const image = page.querySelector("img");
    if (image) image.loading = "eager";
    page.classList.add(enteringClass, "is-incoming");
    page.setAttribute("aria-hidden", "false");
  });
  updateLessonPageControls(viewer, nextIndex);

  let finished = false;
  let transitionsRemaining = incoming.length;
  const finishTransition = () => {
    if (finished) return;
    finished = true;
    viewer.dataset.transitioning = "false";
    positionLessonPages(viewer, nextIndex);
  };
  incoming.forEach((page) => {
    page.addEventListener("transitionend", (event) => {
      if (event.target !== page || event.propertyName !== "transform" || finished) return;
      transitionsRemaining -= 1;
      if (transitionsRemaining === 0) finishTransition();
    });
  });
  requestAnimationFrame(() => {
    incoming.forEach((page) => {
      page.classList.remove(enteringClass);
      page.classList.add("is-active");
    });
  });
  window.setTimeout(finishTransition, 520);
}

function updateLessonImageZoom(dialog, requestedZoom, preservePan = false) {
  const stage = dialog.querySelector("[data-zoom-stage]");
  const image = dialog.querySelector("[data-zoom-image]");
  if (!stage || !image) return;

  const zoom = Math.max(1, Math.min(4, requestedZoom));
  const bounds = stage.getBoundingClientRect();
  const scaleToFit = image.naturalWidth && image.naturalHeight
    ? Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight)
    : 1;
  const contentWidth = image.offsetWidth > 0
    ? image.offsetWidth
    : image.naturalWidth * scaleToFit;
  const contentHeight = image.offsetHeight > 0
    ? image.offsetHeight
    : image.naturalHeight * scaleToFit;
  const maxPanX = Math.max(0, (contentWidth * zoom - bounds.width) / 2);
  const maxPanY = Math.max(0, (contentHeight * zoom - bounds.height) / 2);
  let panX = preservePan ? Number(dialog.dataset.panX) || 0 : 0;
  let panY = preservePan ? Number(dialog.dataset.panY) || 0 : 0;
  if (zoom <= 1) {
    panX = 0;
    panY = 0;
  } else {
    panX = Math.max(-maxPanX, Math.min(maxPanX, panX));
    panY = Math.max(-maxPanY, Math.min(maxPanY, panY));
  }

  dialog.dataset.zoom = String(zoom);
  dialog.dataset.panX = String(panX);
  dialog.dataset.panY = String(panY);
  image.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
  stage.classList.toggle("is-zoomed", zoom > 1);
  dialog.querySelector("[data-zoom-label]").textContent = `Zoom ${Math.round(zoom * 100)}%`;
  dialog.querySelector('[data-action="lesson-image-zoom-out"]').disabled = zoom <= 1;
  dialog.querySelector('[data-action="lesson-image-zoom-in"]').disabled = zoom >= 4;
}

function setupLessonImageZoom(dialog) {
  const stage = dialog.querySelector("[data-zoom-stage]");
  const image = dialog.querySelector("[data-zoom-image]");
  if (!stage || !image) return;

  const pointers = new Map();
  let pinchStart = null;
  let dragStart = null;
  stage.addEventListener("wheel", (event) => {
    event.preventDefault();
    const zoom = Number(dialog.dataset.zoom) || 1;
    updateLessonImageZoom(dialog, zoom + (event.deltaY < 0 ? 0.2 : -0.2), true);
  }, { passive: false });
  stage.addEventListener("dblclick", () => {
    const zoom = Number(dialog.dataset.zoom) || 1;
    updateLessonImageZoom(dialog, zoom > 1 ? 1 : 2);
  });
  stage.addEventListener("pointerdown", (event) => {
    if ((Number(dialog.dataset.zoom) || 1) > 1) event.preventDefault();
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    stage.setPointerCapture(event.pointerId);
    if (pointers.size === 2) {
      const points = Array.from(pointers.values());
      pinchStart = {
        distance: Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y),
        zoom: Number(dialog.dataset.zoom) || 1
      };
      dragStart = null;
    } else if ((Number(dialog.dataset.zoom) || 1) > 1) {
      dragStart = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        panX: Number(dialog.dataset.panX) || 0,
        panY: Number(dialog.dataset.panY) || 0
      };
    }
  });
  stage.addEventListener("pointermove", (event) => {
    if (!pointers.has(event.pointerId)) return;
    if ((Number(dialog.dataset.zoom) || 1) > 1) event.preventDefault();
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size >= 2 && pinchStart) {
      const points = Array.from(pointers.values());
      const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      updateLessonImageZoom(dialog, pinchStart.zoom * distance / Math.max(1, pinchStart.distance), true);
    } else if (dragStart && dragStart.pointerId === event.pointerId) {
      dialog.dataset.panX = String(dragStart.panX + event.clientX - dragStart.x);
      dialog.dataset.panY = String(dragStart.panY + event.clientY - dragStart.y);
      updateLessonImageZoom(dialog, Number(dialog.dataset.zoom) || 1, true);
    }
  }, { passive: false });
  const endPointer = (event) => {
    pointers.delete(event.pointerId);
    if (pointers.size < 2) pinchStart = null;
    if (pointers.size === 0) dragStart = null;
  };
  stage.addEventListener("pointerup", endPointer);
  stage.addEventListener("pointercancel", endPointer);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => updateLessonImageZoom(dialog, 1));
  image.addEventListener("load", () => {
    updateLessonImageZoom(dialog, Number(dialog.dataset.zoom) || 1, true);
  });
}

function openLessonPageZoom(button) {
  const viewer = button.closest(".lesson-pages");
  const page = button.closest(".lesson-page");
  const sourceImage = page && page.querySelector("img");
  const dialog = viewer && viewer.querySelector("[data-zoom-dialog]");
  const zoomImage = dialog && dialog.querySelector("[data-zoom-image]");
  if (!sourceImage || !dialog || !zoomImage || dialog.open) return;
  zoomImage.src = sourceImage.currentSrc || sourceImage.src;
  zoomImage.alt = sourceImage.alt;
  dialog.showModal();
  updateLessonImageZoom(dialog, 1);
}

function setupLessonPageViewer() {
  if (lessonPageViewerCleanup) lessonPageViewerCleanup();
  lessonPageViewerCleanup = null;

  const viewer = main.querySelector(".lesson-pages");
  const stage = viewer && viewer.querySelector("[data-page-stage]");
  if (!stage) return;

  const media = window.matchMedia("(min-width: 701px)");
  const syncLayout = () => {
    if (!viewer.isConnected) return;
    if (viewer.dataset.transitioning === "true") {
      window.setTimeout(syncLayout, 540);
      return;
    }
    let pageIndex = Number(viewer.dataset.currentPage);
    if (media.matches) pageIndex = Math.floor(pageIndex / 2) * 2;
    viewer.dataset.currentPage = String(pageIndex);
    positionLessonPages(viewer, pageIndex);
    updateLessonPageControls(viewer, pageIndex);
  };
  syncLayout();
  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", syncLayout);
    lessonPageViewerCleanup = () => media.removeEventListener("change", syncLayout);
  } else {
    media.addListener(syncLayout);
    lessonPageViewerCleanup = () => media.removeListener(syncLayout);
  }

  const dialog = viewer.querySelector("[data-zoom-dialog]");
  setupLessonImageZoom(dialog);
  stage.querySelectorAll(".lesson-page-open").forEach((button) => {
    let touchStart = null;
    let lastTouchTap = null;
    button.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "touch") return;
      touchStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    });
    button.addEventListener("pointerup", (event) => {
      if (!touchStart || event.pointerId !== touchStart.pointerId) return;
      const moved = Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y);
      touchStart = null;
      if (moved > 20) {
        lastTouchTap = null;
        return;
      }
      const now = performance.now();
      if (lastTouchTap && now - lastTouchTap.time < 380) {
        lastTouchTap = null;
        openLessonPageZoom(button);
      } else {
        lastTouchTap = { time: now };
      }
    });
    button.addEventListener("pointercancel", () => { touchStart = null; });
  });
  let swipeStart = null;
  stage.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    swipeStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  });
  stage.addEventListener("pointerup", (event) => {
    if (!swipeStart || event.pointerId !== swipeStart.pointerId) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return;
    turnLessonPage(viewer, deltaX < 0 ? 1 : -1);
  });
  stage.addEventListener("pointercancel", () => { swipeStart = null; });
  stage.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "PageDown") {
      event.preventDefault();
      turnLessonPage(viewer, 1);
    } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      turnLessonPage(viewer, -1);
    }
  });
}

function renderDataCapture() {
  const item = MATERIALS.find((material) => material.id === state.selectedMaterial);
  if (!item) {
    state.screen = "home";
    return renderHome();
  }
  const captureContent = item.id === 1
    ? renderViscosityDataForm()
    : item.id === 2
      ? renderElasticityDataForm()
      : item.id === 3
        ? renderPendulumDataForm()
      : item.id === 4
        ? renderElectronDiffractionForm()
      : `<article class="card data-capture-placeholder">
        <p class="eyebrow">AREA PENGAMBILAN DATA · MATERI ${item.id}</p>
        <h2>${escapeHtml(item.title)}</h2>
        <p>Area ini siap dikustomisasi untuk tampilan pengambilan data materi ini.</p>
      </article>`;
  return `
    <section class="screen data-capture-screen" style="display:flex;min-height:calc(100vh - 96px);flex-direction:column">
      <header class="lesson-header">
        <div class="lesson-top-actions">
          <button class="back-button" type="button" data-action="back-to-lesson">← Kembali</button>
          <div>${themeButton()}</div>
        </div>
        <div class="lesson-heading">
          ${materialIcon(item)}
          <div><h1>Ambil Data</h1><p>${escapeHtml(item.title)}</p></div>
        </div>
      </header>
      <div class="lesson-header-spacer" aria-hidden="true"></div>
      ${captureContent}
    </section>`;
}

function renderElectronDiffractionForm() {
  const analysis = electronDiffractionAnalysis(state.diffractionRecords);
  const hasRecords = state.diffractionRecords.length > 0;
  const canFinish = Boolean(
    analysis.quality && analysis.innerRegression && analysis.outerRegression
  );

  return `
    <div class="content-pad viscosity-data-content">
      <form class="viscosity-form" data-form="diffraction-data">
        <fieldset class="data-form-section">
          <legend>A. Konstanta &amp; parameter alat</legend>
          <label class="form-field" for="diffraction-tube-length">
            <span>Panjang tabung / jarak target ke layar (L)</span>
            <span class="input-with-unit">
              <input id="diffraction-tube-length" name="tubeLengthMm" type="text" inputmode="decimal"
                autocomplete="off" data-diffraction-number value="${state.diffractionTubeLengthMm ?? ""}" required>
              <span>mm</span>
            </span>
          </label>
          <div class="form-field">
            <span>Massa elektron (m)</span>
            <span class="diffraction-constant-value">9,11 × 10⁻³¹ kg</span>
          </div>
          <div class="form-field">
            <span>Muatan elektron (e)</span>
            <span class="diffraction-constant-value">1,60 × 10⁻¹⁹ C</span>
          </div>
          <div class="form-field">
            <span>Konstanta Planck (h)</span>
            <span class="diffraction-constant-value">6,63 × 10⁻³⁴ J·s</span>
          </div>
        </fieldset>

        <fieldset class="data-form-section">
          <legend>B. Tambah pengukuran</legend>
          <label class="form-field" for="diffraction-voltage">
            <span>Tegangan pemercepat (V)</span>
            <span class="input-with-unit">
              <input id="diffraction-voltage" name="acceleratingVoltageKV" type="text" inputmode="decimal"
                autocomplete="off" data-diffraction-number required>
              <span>kV</span>
            </span>
          </label>
          <label class="form-field" for="diffraction-inner-diameter">
            <span>Diameter cincin dalam (D₁)</span>
            <span class="input-with-unit">
              <input id="diffraction-inner-diameter" name="innerDiameterMm" type="text" inputmode="decimal"
                autocomplete="off" data-diffraction-number required>
              <span>mm</span>
            </span>
          </label>
          <label class="form-field" for="diffraction-outer-diameter">
            <span>Diameter cincin luar (D₂)</span>
            <span class="input-with-unit">
              <input id="diffraction-outer-diameter" name="outerDiameterMm" type="text" inputmode="decimal"
                autocomplete="off" data-diffraction-number required>
              <span>mm</span>
            </span>
          </label>
        </fieldset>
        <p class="viscosity-precision-guidance">
          Nilai tegangan dalam kV dikonversi ke volt saat dihitung. Gunakan bilangan bulat atau maksimal 2 angka desimal.
          Sudut memakai geometri layar, 2θ = arctan(D/(2L)), dan jarak kisi dihitung dengan hukum Bragg orde pertama.
        </p>
        <div class="viscosity-feedback" data-diffraction-feedback role="status" aria-live="polite" hidden></div>
        <button class="primary-button" type="submit">Hitung &amp; Tambah Data</button>
      </form>

      <section class="viscosity-result-container" data-diffraction-results aria-labelledby="diffraction-results-title">
        ${renderDiffractionAnalysis(analysis)}
      </section>

      <section class="viscosity-table-section" aria-labelledby="diffraction-table-title">
        <div class="viscosity-table-heading">
          <div>
            <p class="eyebrow">RIWAYAT PENGUKURAN</p>
            <h2 id="diffraction-table-title">Data Difraksi Elektron</h2>
            <p class="table-scroll-hint">Geser tabel ke samping untuk melihat semua hasil.</p>
          </div>
          <div class="table-management">
            <button class="secondary-button" type="button" data-action="reset-diffraction-records" ${hasRecords ? "" : "disabled"}>Hapus Semua</button>
            <button class="primary-button" type="button" data-action="export-diffraction-xlsx" ${hasRecords ? "" : "disabled"}>Export ke Excel (.xlsx)</button>
          </div>
        </div>
        <div class="viscosity-table-scroll">
          <table class="viscosity-table diffraction-table">
            <thead>
              <tr>
                <th>No.</th><th>L (mm)</th><th>V (kV)</th><th>D₁ (mm)</th><th>D₂ (mm)</th>
                <th>λ teori (nm)</th><th>θ₁ (°)</th><th>θ₂ (°)</th><th>d₁ exp (nm)</th><th>d₂ exp (nm)</th>
                <th>1/√V (V⁻⁰·⁵)</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody data-diffraction-table-body>${renderDiffractionTableRows()}</tbody>
          </table>
        </div>
      </section>

      <section class="viscosity-chart-section" aria-labelledby="diffraction-chart-title">
        <h2 id="diffraction-chart-title">Regresi Diameter Cincin</h2>
        <p>Hubungan diameter cincin terhadap 1/√V menguji prediksi panjang gelombang de Broglie.</p>
        <div class="viscosity-chart-grid">
          <article class="viscosity-chart-card">
            <h3>D₁ dan D₂ terhadap 1/√V</h3>
            <p>Titik menunjukkan data percobaan; garis putus-putus menunjukkan regresi linear.</p>
            <div class="regression-summary" data-diffraction-regression-summary>
              ${analysis.regressionSummary}
            </div>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-diffraction-chart-status>Grafik tampil setelah minimal dua tegangan berbeda disimpan.</p>
              <canvas data-diffraction-chart aria-label="Grafik diameter cincin difraksi terhadap kebalikan akar tegangan" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>Tegangan V terhadap Diameter D</h3>
            <p>Grafik titik D₁ dan D₂ terhadap tegangan pemercepat untuk melihat perubahan diameter cincin.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-diffraction-voltage-chart-status>Grafik tampil setelah data pengukuran disimpan.</p>
              <canvas data-diffraction-voltage-chart aria-label="Grafik tegangan pemercepat terhadap diameter cincin difraksi" role="img" hidden></canvas>
            </div>
          </article>
        </div>
      </section>

      <div class="viscosity-finish-actions">
        <p data-diffraction-finish-status role="status" aria-live="polite">
          ${canFinish
            ? "Data siap dianalisis. Tekan Selesai untuk melihat ringkasan eksperimen."
            : state.diffractionRecords.length
              ? "Tambahkan data pada minimal dua tegangan berbeda agar regresi dan ringkasan eksperimen dapat dihitung."
              : "Tambahkan data pengukuran untuk memulai analisis."}
        </p>
        <button class="primary-button" type="button" data-action="finish-diffraction-experiment" ${canFinish && state.diffractionSessionHasNewData ? "" : "disabled"}>Selesai</button>
      </div>
    </div>`;
}

function renderPendulumDataForm() {
  const analysis = analyzePendulumExperiment(state.pendulumRecords);
  const latest = state.pendulumRecords[state.pendulumRecords.length - 1];
  const hasRecords = state.pendulumRecords.length > 0;
  const canFinish = Boolean(analysis.quality);
  return `
    <div class="content-pad viscosity-data-content">
      <form class="viscosity-form" data-form="pendulum-data" novalidate>
        <fieldset class="data-form-section">
          <legend>A. Parameter eksperimen</legend>
          <label class="form-field" for="pendulum-variation-mode">
            <span>Mode variasi</span>
            <select id="pendulum-variation-mode" name="variationMode">
              <option value="length" ${state.pendulumVariationMode === "length" ? "selected" : ""}>Variasi panjang tali (utama)</option>
              <option value="mass" ${state.pendulumVariationMode === "mass" ? "selected" : ""}>Uji pengaruh massa</option>
              <option value="angle" ${state.pendulumVariationMode === "angle" ? "selected" : ""}>Uji pengaruh sudut</option>
            </select>
          </label>
          <label class="form-field" for="pendulum-oscillation-count">
            <span>Jumlah ayunan (n)</span>
            <span class="input-with-unit">
              <input id="pendulum-oscillation-count" name="oscillationCount" type="text" inputmode="numeric"
                autocomplete="off" data-pendulum-number value="${state.pendulumOscillationCount}">
              <span>kali</span>
            </span>
          </label>
          <label class="form-field" for="pendulum-gravity-reference">
            <span>Gravitasi referensi (g_ref)</span>
            <span class="input-with-unit">
              <input id="pendulum-gravity-reference" name="referenceGravityMPerS2" type="text" inputmode="decimal"
                autocomplete="off" data-pendulum-number value="${state.pendulumGravityReferenceMPerS2}">
              <span>m/s²</span>
            </span>
          </label>
          <label class="form-field" for="pendulum-length">
            <span>Panjang tali (L)</span>
            <span class="input-with-unit">
              <input id="pendulum-length" name="lengthValue" type="text" inputmode="decimal" autocomplete="off"
                data-pendulum-number value="${latest ? latest.lengthM * 100 : ""}">
              <select name="lengthUnit" aria-label="Satuan panjang tali">
                <option value="cm" selected>cm</option><option value="m">m</option>
              </select>
            </span>
          </label>
          <label class="form-field" for="pendulum-mass">
            <span>Massa beban (m)</span>
            <span class="input-with-unit">
              <input id="pendulum-mass" name="massValue" type="text" inputmode="decimal" autocomplete="off"
                data-pendulum-number value="${latest?.massKg === null || latest?.massKg === undefined ? "" : latest.massKg * 1000}">
              <select name="massUnit" aria-label="Satuan massa beban">
                <option value="g" selected>g</option><option value="kg">kg</option>
              </select>
            </span>
          </label>
          <label class="form-field" for="pendulum-angle">
            <span>Sudut simpangan awal (θ)</span>
            <span class="input-with-unit">
              <input id="pendulum-angle" name="initialAngleDeg" type="text" inputmode="decimal" autocomplete="off"
                data-pendulum-number value="${latest?.initialAngleDeg ?? ""}">
              <span>°</span>
            </span>
          </label>
        </fieldset>

        <fieldset class="data-form-section">
          <legend>B. Waktu pengukuran n ayunan</legend>
          ${[1, 2, 3].map((repeat) => `
            <label class="form-field" for="pendulum-time-${repeat}">
              <span>Waktu t${repeat}</span>
              <span class="input-with-unit">
                <input id="pendulum-time-${repeat}" name="time${repeat}S" type="text" inputmode="decimal"
                  autocomplete="off" data-pendulum-number>
                <span>s</span>
              </span>
            </label>`).join("")}
        </fieldset>
        <p class="viscosity-precision-guidance" data-pendulum-mode-guidance>
          Variasi panjang: ubah L, jaga parameter lain tetap. Isi satu sampai tiga waktu pengukuran; panjang dikonversi ke meter dan massa ke kilogram.
        </p>
        <div class="viscosity-feedback" data-pendulum-feedback role="alert" aria-live="polite" hidden></div>
        <button class="primary-button" type="submit">Hitung &amp; Tambah Data</button>
      </form>

      <section class="viscosity-result-container" data-pendulum-analysis aria-labelledby="pendulum-analysis-title">
        ${renderPendulumAnalysis(analysis)}
      </section>

      <section class="viscosity-table-section" aria-labelledby="pendulum-table-title">
        <div class="viscosity-table-heading">
          <div>
            <p class="eyebrow">RIWAYAT PENGUKURAN</p>
            <h2 id="pendulum-table-title">Data Eksperimen Bandul</h2>
            <p class="table-scroll-hint">Geser tabel ke samping untuk melihat semua hasil.</p>
          </div>
          <div class="table-management">
            <button class="secondary-button" type="button" data-action="reset-pendulum-records" ${hasRecords ? "" : "disabled"}>Hapus Semua</button>
            <button class="primary-button" type="button" data-action="export-pendulum-xlsx" ${hasRecords ? "" : "disabled"}>Export ke Excel (.xlsx)</button>
          </div>
        </div>
        <div class="viscosity-table-scroll">
          <table class="viscosity-table pendulum-table">
            <thead>
              <tr>
                <th>No.</th><th>Mode</th><th>n</th><th>g_ref (m/s²)</th><th>L (m)</th><th>m (kg)</th><th>θ (°)</th>
                <th>t1 (s)</th><th>t2 (s)</th><th>t3 (s)</th><th>t_avg (s)</th><th>T (s)</th><th>T² (s²)</th><th>g_exp (m/s²)</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody data-pendulum-table-body>${renderPendulumTableRows()}</tbody>
          </table>
        </div>
      </section>

      <section class="viscosity-chart-section" aria-labelledby="pendulum-chart-title">
        <h2 id="pendulum-chart-title">Grafik Eksperimen Bandul</h2>
        <p>Grafik diperbarui otomatis dari data tersimpan. Untuk uji kontrol, pertahankan parameter lain tetap.</p>
        <div class="viscosity-chart-grid">
          <article class="viscosity-chart-card">
            <h3>1. Kuadrat Periode T² terhadap Panjang L</h3>
            <p>Regresi linear data variasi panjang; slope digunakan untuk menghitung gravitasi eksperimen.</p>
            <div class="regression-summary" data-pendulum-regression-summary>${analysis.regressionSummary}</div>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-pendulum-chart-status="length-period-squared">Grafik tampil setelah data variasi panjang disimpan.</p>
              <canvas data-pendulum-chart="length-period-squared" aria-label="Kuadrat periode terhadap panjang tali dengan regresi linear" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>2. Periode T terhadap Panjang L</h3>
            <p>Titik pengukuran dibandingkan dengan kurva akar T = 2π√(L/g_ref).</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-pendulum-chart-status="length-period">Grafik tampil setelah data variasi panjang disimpan.</p>
              <canvas data-pendulum-chart="length-period" aria-label="Periode ayunan terhadap panjang tali" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>3. Periode T terhadap Massa m</h3>
            <p>Garis mendatar menunjukkan rata-rata periode untuk kondisi panjang dan sudut yang sama.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-pendulum-chart-status="mass-period">Grafik tampil setelah mode uji massa memiliki data.</p>
              <canvas data-pendulum-chart="mass-period" aria-label="Periode ayunan terhadap massa beban" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>4. Periode T terhadap Sudut θ</h3>
            <p>Kurva teori menunjukkan perubahan kecil di bawah 15° dan kenaikan periode pada sudut lebih besar.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-pendulum-chart-status="angle-period">Grafik tampil setelah mode uji sudut memiliki data.</p>
              <canvas data-pendulum-chart="angle-period" aria-label="Periode ayunan terhadap sudut simpangan awal" role="img" hidden></canvas>
            </div>
          </article>
        </div>
      </section>

      <div class="viscosity-finish-actions">
        <p data-pendulum-finish-status role="status" aria-live="polite">
          ${canFinish
            ? "Data siap dianalisis. Tekan Selesai untuk melihat ringkasan eksperimen."
            : hasRecords
              ? "Tambahkan sedikitnya dua data mode panjang dengan L berbeda agar slope dan g dari grafik dapat dihitung."
              : "Tambahkan data pengukuran untuk memulai analisis."}
        </p>
        <button class="primary-button" type="button" data-action="finish-pendulum-experiment" ${canFinish && state.pendulumSessionHasNewData ? "" : "disabled"}>Selesai</button>
      </div>
    </div>`;
}

function renderPendulumTableRows() {
  if (!state.pendulumRecords.length) {
    return '<tr><td class="table-empty" colspan="15">Belum ada data pengukuran.</td></tr>';
  }
  const modeLabels = {
    length: "Panjang",
    mass: "Massa",
    angle: "Sudut"
  };
  return state.pendulumRecords.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${modeLabels[record.variationMode]}</td>
      <td>${record.oscillationCount}</td>
      <td>${formatMeasurement(record.referenceGravityMPerS2)}</td>
      <td>${formatMeasurement(record.lengthM)}</td>
      <td>${record.massKg === null ? "—" : formatMeasurement(record.massKg)}</td>
      <td>${record.initialAngleDeg === null ? "—" : formatMeasurement(record.initialAngleDeg)}</td>
      <td>${record.timesS[0] === undefined ? "—" : formatMeasurement(record.timesS[0])}</td>
      <td>${record.timesS[1] === undefined ? "—" : formatMeasurement(record.timesS[1])}</td>
      <td>${record.timesS[2] === undefined ? "—" : formatMeasurement(record.timesS[2])}</td>
      <td>${formatMeasurement(record.averageTimeS)}</td>
      <td>${formatMeasurement(record.periodS)}</td>
      <td>${formatMeasurement(record.periodSquaredS2)}</td>
      <td>${formatMeasurement(record.experimentalGravityMPerS2)}</td>
      <td><button class="text-button delete-record-button" type="button" data-action="delete-pendulum-record" data-index="${index}" aria-label="Hapus baris percobaan ${index + 1}">Hapus Baris</button></td>
    </tr>`).join("");
}

function renderPendulumAnalysis(analysis) {
  const formatMetric = (value, unit = "") => Number.isFinite(value)
    ? `${formatMeasurement(value)}${unit ? ` ${unit}` : ""}`
    : "—";
  const metric = (label, value, note = "") => `
    <article class="viscosity-result-metric">
      <span>${label}</span>
      <strong>${value}</strong>
      ${note ? `<small>${note}</small>` : ""}
    </article>`;
  const latest = analysis.latestRecord;
  const uncertaintyNote = analysis.gravityUncertaintyMPerS2 === null
    ? "Tambahkan lebih dari satu data untuk mengestimasi ketidakpastian rata-rata."
    : `Ketidakpastian rata-rata (s/√N) = ±${formatMeasurement(analysis.gravityUncertaintyMPerS2)} m/s².`;
  return `
    <article class="viscosity-result-card">
      <div class="result-card-heading">
        <div>
          <p class="eyebrow">ANALISIS EKSPERIMEN</p>
          <h2 id="pendulum-analysis-title">Hasil Eksperimen Bandul</h2>
        </div>
      </div>
      <div class="viscosity-result-metrics">
        ${metric("Rata-rata waktu t_avg", formatMetric(latest?.averageTimeS, "s"))}
        ${metric("Periode T", formatMetric(latest?.periodS, "s"))}
        ${metric("Kuadrat periode T²", formatMetric(latest?.periodSquaredS2, "s²"))}
        ${metric("Gravitasi g_exp (data terakhir)", formatMetric(latest?.experimentalGravityMPerS2, "m/s²"))}
        ${metric("Slope T² terhadap L", formatMetric(analysis.slope, "s²/m"), `R² = ${formatMetric(analysis.regression?.rSquared)}`)}
        ${metric("Gravitasi dari grafik", formatMetric(analysis.gravityFromGraphMPerS2, "m/s²"))}
        ${metric("Rata-rata gravitasi tabel", formatMetric(analysis.averageGravityMPerS2, "m/s²"), uncertaintyNote)}
        ${metric("Galat g grafik terhadap g_ref", formatMetric(analysis.errorPercent, "%"), `g_ref rata-rata = ${formatMetric(analysis.referenceGravityMPerS2, "m/s²")}`)}
      </div>
      <div class="regression-summary pendulum-conclusion">
        <strong>Kesimpulan kontrol</strong>
        <p>Uji massa: ${analysis.controls.massConclusion}</p>
        <p>Uji sudut: ${analysis.controls.angleConclusion}</p>
        <small>Galat g grafik dibandingkan dengan g_ref rata-rata. Kategori hasil: bagus &lt;5%, kurang bagus 5–10%, jelek &gt;10%.</small>
      </div>
    </article>`;
}

function renderDiffractionTableRows() {
  if (!state.diffractionRecords.length) {
    return '<tr><td class="table-empty" colspan="12">Belum ada data pengukuran.</td></tr>';
  }
  return state.diffractionRecords.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${formatMeasurement(record.tubeLengthMm)}</td>
      <td>${formatMeasurement(record.acceleratingVoltageKV)}</td>
      <td>${formatMeasurement(record.innerDiameterMm)}</td>
      <td>${formatMeasurement(record.outerDiameterMm)}</td>
      <td>${formatMeasurement(record.deBroglieWavelengthNm)}</td>
      <td>${formatMeasurement(record.thetaInnerDeg)}</td>
      <td>${formatMeasurement(record.thetaOuterDeg)}</td>
      <td>${formatMeasurement(record.latticeSpacingInnerNm)}</td>
      <td>${formatMeasurement(record.latticeSpacingOuterNm)}</td>
      <td>${formatChartNumber(record.inverseSqrtVoltageVMinusHalf)}</td>
      <td><button class="text-button delete-record-button" type="button" data-action="delete-diffraction-record" data-index="${index}" aria-label="Hapus baris percobaan ${index + 1}">Hapus Baris</button></td>
    </tr>`).join("");
}

function renderDiffractionSummary() {
  const records = state.diffractionRecords;
  const analysis = electronDiffractionAnalysis(records);
  if (!analysis.quality || !analysis.innerRegression || !analysis.outerRegression) {
    return `
      <section class="screen experiment-summary-screen">
        <div class="content-pad experiment-summary-content">
          <article class="card experiment-summary-card">
            <p class="eyebrow">RINGKASAN EKSPERIMEN</p>
            <h1>Data dengan tegangan berbeda diperlukan.</h1>
            <p>Simpan pengukuran pada minimal dua nilai tegangan yang berbeda untuk menghitung slope dan mengevaluasi hipotesis de Broglie.</p>
            <button class="secondary-button" type="button" data-action="back-to-diffraction-data">Kembali ke pengambilan data</button>
          </article>
        </div>
      </section>`;
  }

  const qualityLabels = {
    good: "Bagus (Sangat Akurat)",
    fair: "Kurang Bagus (Cukup/Dapat Diterima)",
    poor: "Jelek (Kurang Akurat)"
  };
  const qualityDescriptions = {
    good: "Galat kedua jarak kisi kecil dan hasil pengukuran dekat dengan nilai referensi. Periksa juga linearitas regresi untuk menilai dukungan terhadap model de Broglie.",
    fair: "Hasil masih cukup dekat dengan nilai referensi. Periksa ketelitian pembacaan cincin dan kemungkinan galat sistematis pada jarak alat.",
    poor: "Sedikitnya satu jarak kisi menyimpang lebih dari 10% dari nilai referensi. Periksa kembali pengukuran, tegangan, dan jarak target ke layar."
  };
  const feedback = state.diffractionExperimentFeedback
    || EXPERIMENT_FEEDBACK[analysis.quality][0];
  const averageWavelengthNm = records.reduce(
    (total, record) => total + record.deBroglieWavelengthNm,
    0
  ) / records.length;
  const innerSpacings = records.map((record) => record.latticeSpacingInnerNm);
  const outerSpacings = records.map((record) => record.latticeSpacingOuterNm);
  const detailRows = records.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${formatMeasurement(record.acceleratingVoltageKV)} kV</td>
      <td>${formatMeasurement(record.innerDiameterMm)} mm</td>
      <td>${formatMeasurement(record.outerDiameterMm)} mm</td>
      <td>${formatMeasurement(record.deBroglieWavelengthNm)} nm</td>
      <td>${formatMeasurement(record.thetaInnerDeg)}°</td>
      <td>${formatMeasurement(record.latticeSpacingInnerNm)} nm</td>
      <td>${formatMeasurement(viscosityDeviationPercent(record.latticeSpacingInnerNm, INNER_LATTICE_REFERENCE_NM))}%</td>
      <td>${formatMeasurement(record.thetaOuterDeg)}°</td>
      <td>${formatMeasurement(record.latticeSpacingOuterNm)} nm</td>
      <td>${formatMeasurement(viscosityDeviationPercent(record.latticeSpacingOuterNm, OUTER_LATTICE_REFERENCE_NM))}%</td>
    </tr>`).join("");

  return `
    <section class="screen experiment-summary-screen">
      <div class="content-pad experiment-summary-content">
        <article class="experiment-feedback-card is-${analysis.quality}" role="status">
          <p class="eyebrow">HASIL EKSPERIMEN</p>
          <h1>${escapeHtml(feedback)}</h1>
        </article>

        <section class="experiment-summary-card" aria-labelledby="diffraction-summary-title">
          <div class="experiment-summary-heading">
            <div>
              <p class="eyebrow">KATEGORI HASIL · ${qualityLabels[analysis.quality]}</p>
              <h2 id="diffraction-summary-title">Ringkasan Eksperimen Difraksi Elektron</h2>
            </div>
            <span class="result-correction-badge">${records.length} percobaan</span>
          </div>
          <p class="experiment-summary-note">
            Kategori akurasi memakai galat terbesar dari d₁ dan d₂ terhadap nilai referensi.
            Bagus: &lt;5%; kurang bagus: 5–10%; jelek: &gt;10%.
          </p>
          <p class="experiment-quality-explanation">${qualityDescriptions[analysis.quality]}</p>
          <div class="experiment-summary-metrics">
            <article class="experiment-summary-metric">
              <span>Rata-rata panjang gelombang de Broglie</span>
              <strong>${formatMeasurement(averageWavelengthNm)} <small>nm</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Rata-rata jarak kisi 1 (d₁)</span>
              <strong>${formatMeasurement(analysis.averageInnerNm)} <small>nm</small></strong>
              <span>Referensi ${formatMeasurement(INNER_LATTICE_REFERENCE_NM)} nm · galat ${formatMeasurement(analysis.innerErrorPercent)}%</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Rata-rata jarak kisi 2 (d₂)</span>
              <strong>${formatMeasurement(analysis.averageOuterNm)} <small>nm</small></strong>
              <span>Referensi ${formatMeasurement(OUTER_LATTICE_REFERENCE_NM)} nm · galat ${formatMeasurement(analysis.outerErrorPercent)}%</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Galat terbesar terhadap referensi</span>
              <strong>${formatMeasurement(analysis.errorPercent)}<small>%</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Slope D₁ terhadap 1/√V</span>
              <strong>${formatMeasurement(analysis.innerRegression.slope)} <small>mm·V⁰·⁵</small></strong>
              <span>R² = ${formatMeasurement(analysis.innerRegression.rSquared)}</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Slope D₂ terhadap 1/√V</span>
              <strong>${formatMeasurement(analysis.outerRegression.slope)} <small>mm·V⁰·⁵</small></strong>
              <span>R² = ${formatMeasurement(analysis.outerRegression.rSquared)}</span>
            </article>
          </div>
          <div class="experiment-quality-explanation">
            <strong>Kesimpulan hipotesis de Broglie</strong>
            <p>${analysis.conclusion}</p>
            <p>Kriteria dukungan: galat kedua jarak kisi ≤10%, slope positif, dan R² kedua regresi ≥0,90.</p>
          </div>
          <p class="experiment-summary-note">
            d₁ rata-rata ${formatMeasurement(analysis.averageInnerNm)} nm dibandingkan referensi
            ${formatMeasurement(INNER_LATTICE_REFERENCE_NM)} nm; d₂ rata-rata
            ${formatMeasurement(analysis.averageOuterNm)} nm dibandingkan referensi
            ${formatMeasurement(OUTER_LATTICE_REFERENCE_NM)} nm.
          </p>
        </section>

        <section class="experiment-summary-table-section" aria-labelledby="diffraction-summary-table-title">
          <h2 id="diffraction-summary-table-title">Rincian hasil tiap percobaan</h2>
          <div class="experiment-summary-table-scroll">
            <table class="experiment-summary-table diffraction-summary-table">
              <thead>
                <tr>
                  <th scope="col">Percobaan</th>
                  <th scope="col">V</th>
                  <th scope="col">D₁</th>
                  <th scope="col">D₂</th>
                  <th scope="col">λ teori</th>
                  <th scope="col">θ₁</th>
                  <th scope="col">d₁ exp</th>
                  <th scope="col">Galat d₁</th>
                  <th scope="col">θ₂</th>
                  <th scope="col">d₂ exp</th>
                  <th scope="col">Galat d₂</th>
                </tr>
              </thead>
              <tbody>${detailRows}</tbody>
            </table>
          </div>
        </section>

        <div class="experiment-summary-actions">
          <button class="primary-button" type="button" data-action="back-to-diffraction-data">Kembali ke eksperimen</button>
        </div>
      </div>
    </section>`;
}

function renderPendulumSummary() {
  const records = state.pendulumRecords;
  const analysis = analyzePendulumExperiment(records);
  if (!analysis.quality) {
    return `
      <section class="screen experiment-summary-screen">
        <div class="content-pad experiment-summary-content">
          <article class="card experiment-summary-card">
            <p class="eyebrow">RINGKASAN EKSPERIMEN</p>
            <h1>Variasi panjang tali diperlukan.</h1>
            <p>Tambahkan sedikitnya dua data mode panjang dengan L berbeda untuk menghitung slope T² terhadap L dan gravitasi dari grafik.</p>
            <button class="secondary-button" type="button" data-action="back-to-pendulum-data">Kembali ke pengambilan data</button>
          </article>
        </div>
      </section>`;
  }

  const qualityLabels = {
    good: "Bagus (Sangat Akurat)",
    fair: "Kurang Bagus (Cukup/Dapat Diterima)",
    poor: "Jelek (Kurang Akurat)"
  };
  const qualityDescriptions = {
    good: "Gravitasi dari regresi dekat dengan nilai referensi. Periksa R² dan ketidakpastian tabel untuk menilai konsistensi data.",
    fair: "Hasil masih cukup dekat dengan gravitasi referensi. Periksa pengukuran waktu, panjang tali, dan kondisi simpangan awal.",
    poor: "Hasil menyimpang lebih dari 10% dari gravitasi referensi. Periksa kembali jumlah ayunan, satuan panjang, dan pencatatan waktu."
  };
  const feedback = state.pendulumExperimentFeedback || EXPERIMENT_FEEDBACK[analysis.quality][0];
  const detailRows = records.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${record.variationMode === "length" ? "Panjang" : record.variationMode === "mass" ? "Massa" : "Sudut"}</td>
      <td>${record.oscillationCount}</td>
      <td>${formatMeasurement(record.lengthM)} m</td>
      <td>${record.massKg === null ? "—" : `${formatMeasurement(record.massKg)} kg`}</td>
      <td>${record.initialAngleDeg === null ? "—" : `${formatMeasurement(record.initialAngleDeg)}°`}</td>
      <td>${record.timesS[0] === undefined ? "—" : `${formatMeasurement(record.timesS[0])} s`}</td>
      <td>${record.timesS[1] === undefined ? "—" : `${formatMeasurement(record.timesS[1])} s`}</td>
      <td>${record.timesS[2] === undefined ? "—" : `${formatMeasurement(record.timesS[2])} s`}</td>
      <td>${formatMeasurement(record.averageTimeS)} s</td>
      <td>${formatMeasurement(record.periodS)} s</td>
      <td>${formatMeasurement(record.periodSquaredS2)} s²</td>
      <td>${formatMeasurement(record.experimentalGravityMPerS2)} m/s²</td>
    </tr>`).join("");
  return `
    <section class="screen experiment-summary-screen">
      <div class="content-pad experiment-summary-content">
        <article class="experiment-feedback-card is-${analysis.quality}" role="status">
          <p class="eyebrow">HASIL EKSPERIMEN</p>
          <h1>${escapeHtml(feedback)}</h1>
        </article>
        <section class="experiment-summary-card" aria-labelledby="pendulum-summary-title">
          <div class="experiment-summary-heading">
            <div>
              <p class="eyebrow">KATEGORI HASIL · ${qualityLabels[analysis.quality]}</p>
              <h2 id="pendulum-summary-title">Ringkasan Eksperimen Bandul Sederhana</h2>
            </div>
            <span class="result-correction-badge">${records.length} percobaan</span>
          </div>
          <p class="experiment-summary-note">
            Galat g grafik = |g grafik − g_ref| ÷ g_ref × 100%. Bagus: &lt;5%; kurang bagus: 5–10%; jelek: &gt;10%.
            Ketidakpastian rata-rata g tabel dihitung sebagai simpangan baku rata-rata (s/√N).
          </p>
          <p class="experiment-quality-explanation">${qualityDescriptions[analysis.quality]}</p>
          <div class="experiment-summary-metrics">
            <article class="experiment-summary-metric">
              <span>Slope T² terhadap L</span>
              <strong>${formatMeasurement(analysis.slope)} <small>s²/m</small></strong>
              <span>R² = ${formatMeasurement(analysis.regression.rSquared)}</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Gravitasi dari grafik</span>
              <strong>${formatMeasurement(analysis.gravityFromGraphMPerS2)} <small>m/s²</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Rata-rata gravitasi tabel</span>
              <strong>${formatMeasurement(analysis.averageGravityMPerS2)} <small>m/s²</small></strong>
              <span>± ${analysis.gravityUncertaintyMPerS2 === null ? "—" : formatMeasurement(analysis.gravityUncertaintyMPerS2)} m/s²</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Gravitasi referensi rata-rata</span>
              <strong>${formatMeasurement(analysis.referenceGravityMPerS2)} <small>m/s²</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Galat g grafik</span>
              <strong>${formatMeasurement(analysis.errorPercent)}<small>%</small></strong>
            </article>
          </div>
          <p class="experiment-quality-explanation"><strong>Kontrol massa:</strong> ${analysis.controls.massConclusion}</p>
          <p class="experiment-quality-explanation"><strong>Kontrol sudut:</strong> ${analysis.controls.angleConclusion}</p>
        </section>
        <section class="experiment-summary-table-section" aria-labelledby="pendulum-summary-table-title">
          <h2 id="pendulum-summary-table-title">Rincian hasil tiap percobaan</h2>
          <div class="experiment-summary-table-scroll">
            <table class="experiment-summary-table pendulum-summary-table">
              <thead>
                <tr>
                  <th scope="col">Percobaan</th><th scope="col">Mode</th><th scope="col">n</th><th scope="col">L</th>
                  <th scope="col">m</th><th scope="col">θ</th><th scope="col">t1</th><th scope="col">t2</th><th scope="col">t3</th><th scope="col">t_avg</th>
                  <th scope="col">T</th><th scope="col">T²</th><th scope="col">g_exp</th>
                </tr>
              </thead>
              <tbody>${detailRows}</tbody>
            </table>
          </div>
        </section>
        <div class="experiment-summary-actions">
          <button class="primary-button" type="button" data-action="back-to-pendulum-data">Kembali ke eksperimen</button>
        </div>
      </div>
    </section>`;
}

function renderExperimentSummary() {
  const records = state.viscosityRecords;
  const analysis = analyzeViscosityExperiment(records, state.viscosityTheoryPaS);
  if (!analysis.quality) {
    return `
      <section class="screen experiment-summary-screen">
        <div class="content-pad experiment-summary-content">
          <article class="card experiment-summary-card">
            <p class="eyebrow">RINGKASAN EKSPERIMEN</p>
            <h1>Nilai teori dan hasil percobaan diperlukan.</h1>
            <p>Masukkan η teori yang sesuai, lalu simpan minimal satu percobaan untuk menghitung galat relatif.</p>
            <button class="secondary-button" type="button" data-action="back-to-data">Kembali ke pengambilan data</button>
          </article>
        </div>
      </section>`;
  }

  const averageViscosity = analysis.averageViscosity;
  const minimumViscosity = Math.min(...records.map((record) => record.viscosityPaS));
  const maximumViscosity = Math.max(...records.map((record) => record.viscosityPaS));
  const correctedRecords = records.filter((record) => record.correctedViscosityPaS !== null);
  const averageCorrectedViscosity = correctedRecords.length
    ? correctedRecords.reduce((total, record) => total + record.correctedViscosityPaS, 0) / correctedRecords.length
    : null;
  const feedback = state.experimentFeedback || EXPERIMENT_FEEDBACK[analysis.quality][0];
  const qualityLabels = {
    good: "Bagus (Sangat Akurat)",
    fair: "Kurang Bagus (Cukup/Dapat Diterima)",
    poor: "Jelek (Kurang Akurat)"
  };
  const qualityDescriptions = {
    good: "Hasil dekat dengan nilai teori dan sangat presisi. Selisih kecil dapat berasal dari keterbatasan ketelitian alat ukur.",
    fair: "Hasil masih dapat diterima. Periksa kemungkinan galat sistematis atau kesalahan pembacaan, lalu jelaskan penyebabnya dalam pembahasan.",
    poor: "Hasil melenceng jauh dari nilai teori. Ulangi pengambilan data dan periksa kembali alat serta kalibrasinya."
  };

  const detailRows = records.map((record, index) => {
    return `
      <tr>
        <td>${index + 1}</td>
        <td>${escapeHtml(record.fluidLabel)}</td>
        <td>${formatMeasurement(record.temperatureC)} °C</td>
        <td>${formatMeasurement(record.viscosityPaS)}</td>
      </tr>`;
  }).join("");

  return `
    <section class="screen experiment-summary-screen">
      <div class="content-pad experiment-summary-content">
        <article class="card experiment-feedback-card is-${analysis.quality}" role="status">
          <p class="eyebrow">HASIL EKSPERIMEN</p>
          <h1>${escapeHtml(feedback)}</h1>
        </article>

        <section class="card experiment-summary-card" aria-labelledby="experiment-summary-title">
          <div class="experiment-summary-heading">
            <div>
              <p class="eyebrow">KATEGORI HASIL · ${qualityLabels[analysis.quality]}</p>
              <h2 id="experiment-summary-title">Ringkasan Hasil Pengambilan Data</h2>
            </div>
            <span class="result-correction-badge">${records.length} percobaan</span>
          </div>
          <p class="experiment-summary-note">
            Persentase kesalahan = |rata-rata η yang diperoleh − η teori| ÷ η teori × 100%.
            Bagus: &lt;5%; kurang bagus: 5–10%; jelek: &gt;10%.
          </p>
          <p class="experiment-quality-explanation">${qualityDescriptions[analysis.quality]}</p>
          <div class="experiment-summary-metrics">
            <article class="experiment-summary-metric">
              <span>Rata-rata η yang diperoleh</span>
              <strong>${formatMeasurement(averageViscosity)} <small>Pa·s</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>η teori</span>
              <strong>${formatMeasurement(state.viscosityTheoryPaS)} <small>Pa·s</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Rentang η yang diperoleh</span>
              <strong>${formatMeasurement(minimumViscosity)}–${formatMeasurement(maximumViscosity)} <small>Pa·s</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Kesalahan relatif</span>
              <strong>${formatMeasurement(analysis.errorPercent)}<small>%</small></strong>
            </article>
            ${averageCorrectedViscosity === null ? "" : `
              <article class="experiment-summary-metric">
                <span>Rata-rata η terkoreksi</span>
                <strong>${formatMeasurement(averageCorrectedViscosity)} <small>Pa·s</small></strong>
              </article>`}
          </div>
          <p class="experiment-summary-note">
            |${formatMeasurement(averageViscosity)} − ${formatMeasurement(state.viscosityTheoryPaS)}| ÷
            ${formatMeasurement(state.viscosityTheoryPaS)} × 100% =
            ${formatMeasurement(analysis.errorPercent)}%.
          </p>
        </section>

        <section class="experiment-summary-table-section" aria-labelledby="experiment-summary-table-title">
          <h2 id="experiment-summary-table-title">Rincian η yang diperoleh</h2>
          <div class="experiment-summary-table-scroll">
            <table class="experiment-summary-table">
              <thead>
                <tr>
                  <th scope="col">Percobaan</th>
                  <th scope="col">Fluida</th>
                  <th scope="col">Suhu</th>
                  <th scope="col">η yang diperoleh (Pa·s)</th>
                </tr>
              </thead>
              <tbody>${detailRows}</tbody>
            </table>
          </div>
        </section>

        <div class="experiment-summary-actions">
          <button class="primary-button" type="button" data-action="back-to-data">Kembali ke eksperimen</button>
        </div>
      </div>
    </section>`;
}

function renderElasticitySummary() {
  const records = state.elasticityRecords;
  const analysis = analyzeElasticityExperiment(records, state.elasticityTheoryPa);
  if (!analysis.quality) {
    return `
      <section class="screen experiment-summary-screen">
        <div class="content-pad experiment-summary-content">
          <article class="card experiment-summary-card">
            <p class="eyebrow">RINGKASAN EKSPERIMEN</p>
            <h1>Nilai teori dan hasil percobaan diperlukan.</h1>
            <p>Masukkan E teori dan simpan minimal satu percobaan untuk menghitung galat relatif.</p>
            <button class="secondary-button" type="button" data-action="back-to-elasticity-data">Kembali ke pengambilan data</button>
          </article>
        </div>
      </section>`;
  }

  const averageModulus = analysis.averageModulus;
  const minimumModulus = Math.min(...records.map((record) => record.elasticModulusPa));
  const maximumModulus = Math.max(...records.map((record) => record.elasticModulusPa));
  const qualityLabels = {
    good: "Bagus (Sangat Akurat)",
    fair: "Kurang Bagus (Cukup/Dapat Diterima)",
    poor: "Jelek (Kurang Akurat)"
  };
  const qualityDescriptions = {
    good: "Hasil dekat dengan nilai teori dan sangat presisi. Selisih kecil dapat berasal dari keterbatasan ketelitian alat ukur.",
    fair: "Hasil masih dapat diterima. Periksa kemungkinan galat sistematis atau kesalahan pembacaan dalam pembahasan.",
    poor: "Hasil melenceng jauh dari nilai teori. Ulangi pengambilan data dan periksa kembali alat serta kalibrasinya."
  };
  const feedback = state.elasticityExperimentFeedback || EXPERIMENT_FEEDBACK[analysis.quality][0];
  const detailRows = records.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${record.loadPhase === "unloading" ? "Pengurangan" : "Penambahan"}</td>
      <td>${formatMeasurement(record.massKg)} kg</td>
      <td>${formatMeasurement(record.weightN)} N</td>
      <td>${formatMeasurement(record.scaleShiftM)} m</td>
      <td>${formatMeasurement(record.deflectionM)} m</td>
      <td>${formatMeasurement(record.elasticModulusPa)} Pa</td>
      <td>${formatMeasurement(viscosityDeviationPercent(record.elasticModulusPa, state.elasticityTheoryPa))}%</td>
    </tr>`).join("");

  return `
    <section class="screen experiment-summary-screen">
      <div class="content-pad experiment-summary-content">
        <article class="experiment-feedback-card is-${analysis.quality}" role="status">
          <p class="eyebrow">HASIL EKSPERIMEN</p>
          <h1>${escapeHtml(feedback)}</h1>
        </article>

        <section class="experiment-summary-card" aria-labelledby="elasticity-summary-title">
          <div class="experiment-summary-heading">
            <div>
              <p class="eyebrow">KATEGORI HASIL · ${qualityLabels[analysis.quality]}</p>
              <h2 id="elasticity-summary-title">Eksperimen Elastisitas</h2>
            </div>
            <span class="result-correction-badge">${records.length} percobaan</span>
          </div>
          <p class="experiment-summary-note">Galat relatif = |rata-rata E yang diperoleh − E teori| ÷ E teori × 100%. Bagus: &lt;5%; kurang bagus: 5–10%; jelek: &gt;10%.</p>
          <p class="experiment-quality-explanation">${qualityDescriptions[analysis.quality]}</p>
          <div class="experiment-summary-metrics">
            <article class="experiment-summary-metric">
              <span>Rata-rata modulus elastisitas</span>
              <strong>${formatMeasurement(averageModulus)} <small>Pa</small></strong>
              <span>${formatMeasurement(averageModulus / 1e9)} GPa</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Modulus elastisitas teori</span>
              <strong>${formatMeasurement(state.elasticityTheoryPa)} <small>Pa</small></strong>
              <span>${formatMeasurement(state.elasticityTheoryPa / 1e9)} GPa</span>
            </article>
            <article class="experiment-summary-metric">
              <span>Rentang modulus elastisitas</span>
              <strong>${formatMeasurement(minimumModulus)}–${formatMeasurement(maximumModulus)} <small>Pa</small></strong>
            </article>
            <article class="experiment-summary-metric">
              <span>Kesalahan relatif</span>
              <strong>${formatMeasurement(analysis.errorPercent)}<small>%</small></strong>
            </article>
          </div>
          <p class="experiment-summary-note">
            |${formatMeasurement(averageModulus)} − ${formatMeasurement(state.elasticityTheoryPa)}| ÷
            ${formatMeasurement(state.elasticityTheoryPa)} × 100% = ${formatMeasurement(analysis.errorPercent)}%.
          </p>
        </section>

        <section class="experiment-summary-table-section" aria-labelledby="elasticity-summary-table-title">
          <h2 id="elasticity-summary-table-title">Rincian hasil tiap percobaan</h2>
          <div class="experiment-summary-table-scroll">
            <table class="experiment-summary-table">
              <thead>
                <tr>
                  <th scope="col">Percobaan</th>
                  <th scope="col">Fase</th>
                  <th scope="col">Massa (kg)</th>
                  <th scope="col">Gaya (N)</th>
                  <th scope="col">ΔS (m)</th>
                  <th scope="col">y (m)</th>
                  <th scope="col">E (Pa)</th>
                  <th scope="col">Galat (%)</th>
                </tr>
              </thead>
              <tbody>${detailRows}</tbody>
            </table>
          </div>
        </section>

        <div class="experiment-summary-actions">
          <button class="primary-button" type="button" data-action="back-to-elasticity-data">Kembali ke eksperimen</button>
        </div>
      </div>
    </section>`;
}

function renderViscosityDataForm() {
  const tableRows = renderViscosityTableRows();
  const canFinishExperiment = state.viscosityRecords.length > 0 && state.viscosityTheoryPaS !== null;

  return `
    <div class="content-pad viscosity-data-content">
      <form class="viscosity-form" data-form="viscosity-data">
        <fieldset class="data-form-section">
          <legend><span class="data-section-badge">A</span><span>Parameter Fluida</span></legend>
          <div class="form-field">
            <label for="fluid-type">Jenis Cairan</label>
            <select id="fluid-type" name="fluidType" data-density-preset="fluid" required>
              ${FLUID_PRESETS.map((preset) => `
                <option value="${preset.value}" ${preset.value === "glycerin" ? "selected" : ""}>${preset.label}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="fluid-density">Rapat Massa Fluida (ρ<sub>f</sub>)</label>
            <div class="density-input-row">
              <input id="fluid-density" name="fluidDensity" data-density-input="fluid" data-viscosity-number type="number" min="0.000001" step="any" value="1260.00" required aria-describedby="fluid-density-help" />
              <select name="fluidDensityUnit" data-density-unit="fluid" data-last-unit="kg/m3" aria-label="Satuan rapat massa fluida">
                <option value="kg/m3" selected>kg/m³</option>
                <option value="g/cm3">g/cm³</option>
              </select>
            </div>
            <small id="fluid-density-help">Nilai awal referensi, dapat disesuaikan.</small>
          </div>
          <div class="form-field">
            <label for="fluid-temperature">Suhu Fluida (T)</label>
            <div class="input-with-unit">
              <input id="fluid-temperature" name="temperatureC" data-viscosity-number type="number" step="any" required />
              <span>°C</span>
            </div>
          </div>
        </fieldset>

        <fieldset class="data-form-section">
          <legend><span class="data-section-badge">B</span><span>Parameter Bola</span></legend>
          <div class="form-field">
            <label for="ball-material">Bahan Bola</label>
            <select id="ball-material" name="ballMaterial" data-density-preset="ball" required>
              ${BALL_PRESETS.map((preset) => `
                <option value="${preset.value}" ${preset.value === "steel" ? "selected" : ""}>${preset.label}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="ball-density">Rapat Massa Bola (ρ<sub>b</sub>)</label>
            <div class="density-input-row">
              <input id="ball-density" name="ballDensity" data-density-input="ball" data-viscosity-number type="number" min="0.000001" step="any" value="7850.00" required aria-describedby="ball-density-help" />
              <select name="ballDensityUnit" data-density-unit="ball" data-last-unit="kg/m3" aria-label="Satuan rapat massa bola">
                <option value="kg/m3" selected>kg/m³</option>
                <option value="g/cm3">g/cm³</option>
              </select>
            </div>
            <small id="ball-density-help">Nilai awal referensi, dapat disesuaikan.</small>
          </div>
          <div class="form-field">
            <label for="ball-diameter">Diameter Bola (d)</label>
            <div class="input-with-unit">
              <input id="ball-diameter" name="ballDiameterMm" data-viscosity-number type="number" min="0.000001" step="any" required />
              <span>mm</span>
            </div>
          </div>
        </fieldset>

        <fieldset class="data-form-section">
          <legend><span class="data-section-badge">C</span><span>Parameter Tabung dan Data Pengukuran</span></legend>
          <div class="form-field">
            <label for="tube-diameter">Diameter Dalam Tabung (D)</label>
            <div class="input-with-unit">
              <input id="tube-diameter" name="tubeDiameterCm" data-viscosity-number type="number" min="0.000001" step="any" required />
              <span>cm</span>
            </div>
          </div>
          <label class="checkbox-field">
            <input name="wallCorrection" type="checkbox" />
            <span>Gunakan Faktor Koreksi Dinding Tabung (Ladenburg)</span>
          </label>
          <div class="form-field">
            <label for="travel-distance">Jarak Tempuh (h)</label>
            <div class="input-with-unit">
              <input id="travel-distance" name="distanceCm" data-viscosity-number type="number" min="0.000001" step="any" required />
              <span>cm</span>
            </div>
          </div>
          <div class="form-field">
            <label for="fall-time">Waktu Jatuh (t)</label>
            <div class="input-with-unit">
              <input id="fall-time" name="fallTimeS" data-viscosity-number type="number" min="0.000001" step="any" required />
              <span>s</span>
            </div>
          </div>
          <div class="form-field">
            <label for="gravity">Percepatan Gravitasi (g)</label>
            <select id="gravity" name="gravityMPerS2" required>
              <option value="9.80" selected>9,80 m/s²</option>
              <option value="10.00">10,00 m/s²</option>
            </select>
          </div>
        </fieldset>

        <div class="viscosity-feedback" data-viscosity-feedback role="alert" hidden></div>
        <p class="viscosity-precision-guidance">Input angka boleh berupa bilangan bulat atau desimal dengan maksimal 2 angka di belakang koma. Contoh: 2 atau 2,35.</p>
        <button class="primary-button" type="submit">Hitung &amp; Simpan ke Tabel</button>
      </form>

      <section class="card viscosity-theory-card" aria-labelledby="viscosity-theory-label">
        <div>
          <label id="viscosity-theory-label" for="viscosity-theory">Nilai η teori</label>
          <p>Masukkan nilai acuan dari literatur atau sumber praktikum dalam Pa·s.</p>
        </div>
        <div class="input-with-unit">
          <input id="viscosity-theory" data-viscosity-theory data-viscosity-number type="number" min="0.000001" step="any"
            value="${state.viscosityTheoryPaS ?? ""}" aria-describedby="viscosity-theory-help viscosity-theory-error" />
          <span>Pa·s</span>
        </div>
        <small id="viscosity-theory-help">Masukkan bilangan bulat atau desimal dengan maksimal 2 angka di belakang koma. Galat relatif memakai rata-rata η yang diperoleh terhadap nilai ini.</small>
        <small id="viscosity-theory-error" data-viscosity-theory-error hidden></small>
      </section>

      <div class="viscosity-result-container" data-viscosity-result>
        ${renderViscosityResultCard(state.viscosityRecords[state.viscosityRecords.length - 1])}
      </div>

      <section class="viscosity-table-section" aria-labelledby="viscosity-table-title">
        <div class="viscosity-table-heading">
          <div>
            <h2 id="viscosity-table-title">Tabel Riwayat Percobaan</h2>
            <p class="table-scroll-hint">Geser tabel ke samping untuk melihat semua parameter.</p>
          </div>
          <div class="table-management">
            <button class="secondary-button" type="button" data-action="reset-viscosity-records" ${state.viscosityRecords.length ? "" : "disabled"}>
              Reset Data
            </button>
            <button class="primary-button" type="button" data-action="export-viscosity-xlsx" ${state.viscosityRecords.length ? "" : "disabled"}>
              Export ke Excel (.xlsx)
            </button>
          </div>
        </div>
        <div class="viscosity-table-scroll">
          <table class="viscosity-table">
            <thead>
              <tr>
                <th scope="col">Nomor Percobaan</th>
                <th scope="col">Fluida</th>
                <th scope="col">ρ<sub>f</sub> (kg/m³)</th>
                <th scope="col">T (°C)</th>
                <th scope="col">Bola</th>
                <th scope="col">ρ<sub>b</sub> (kg/m³)</th>
                <th scope="col">d (mm)</th>
                <th scope="col">D (cm)</th>
                <th scope="col">h (cm)</th>
                <th scope="col">t (s)</th>
                <th scope="col">g (m/s²)</th>
                <th scope="col">r (m)</th>
                <th scope="col">r² (m²)</th>
                <th scope="col">v (m/s)</th>
                <th scope="col">η standar (Pa·s)</th>
                <th scope="col">η koreksi (Pa·s)</th>
                <th scope="col">Aksi</th>
              </tr>
            </thead>
            <tbody data-viscosity-table-body>${tableRows}</tbody>
          </table>
        </div>
      </section>

      <section class="viscosity-chart-section" aria-labelledby="viscosity-chart-title">
        <h2 id="viscosity-chart-title">Panel Grafik Interaktif</h2>
        <p>Grafik diperbarui otomatis setiap kali riwayat percobaan berubah.</p>
        <div class="viscosity-chart-grid">
          <article class="viscosity-chart-card">
            <h3>1. Jarak Tempuh (h) terhadap Waktu (t)</h3>
            <p>Digunakan untuk mengamati kelinieran kecepatan terminal.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-chart-status="distance-time">Grafik akan tampil setelah data percobaan disimpan.</p>
              <canvas data-viscosity-chart="distance-time" aria-label="Jarak tempuh terhadap waktu" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>2. Kecepatan Terminal (v) terhadap r²</h3>
            <p>Slope regresi dan viskositas grafik dihitung per kondisi pengukuran.</p>
            <div class="regression-summary" data-regression-summary>${renderRegressionSummary()}</div>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-chart-status="velocity-radius">Grafik akan tampil setelah data percobaan disimpan.</p>
              <canvas data-viscosity-chart="velocity-radius" aria-label="Kecepatan terminal terhadap kuadrat jari-jari bola" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>3. Kecepatan Terminal (v) terhadap Selisih Rapat Massa</h3>
            <p>Selisih rapat massa dihitung sebagai ρ<sub>b</sub> − ρ<sub>f</sub>.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-chart-status="velocity-density">Grafik akan tampil setelah data percobaan disimpan.</p>
              <canvas data-viscosity-chart="velocity-density" aria-label="Kecepatan terminal terhadap selisih rapat massa" role="img" hidden></canvas>
            </div>
          </article>
          <article class="viscosity-chart-card">
            <h3>4. Koefisien Viskositas (η) terhadap Suhu (T)</h3>
            <p>Menampilkan viskositas standar dan nilai terkoreksi jika tersedia.</p>
            <div class="viscosity-chart-container">
              <p class="chart-status" data-chart-status="viscosity-temperature">Grafik akan tampil setelah data percobaan disimpan.</p>
              <canvas data-viscosity-chart="viscosity-temperature" aria-label="Koefisien viskositas terhadap suhu fluida" role="img" hidden></canvas>
            </div>
          </article>
        </div>
      </section>
      <div class="viscosity-finish-actions">
        <p ${canFinishExperiment ? "hidden" : ""}>Masukkan η teori dan simpan minimal satu percobaan untuk melihat ringkasan.</p>
        <button class="primary-button" type="button" data-action="finish-viscosity-experiment" ${canFinishExperiment ? "" : "disabled"}>
          Selesai
        </button>
      </div>
    </div>`;
}

function renderElasticityDataForm() {
    const latestRecord = state.elasticityRecords[state.elasticityRecords.length - 1];
    const canFinishExperiment = state.elasticityRecords.length > 0 && state.elasticityTheoryPa !== null;
    return `
      <div class="content-pad viscosity-data-content">
        <form class="viscosity-form" data-form="elasticity-data">
          <fieldset class="data-form-section">
            <legend>A. Dimensi &amp; konstanta</legend>
              <label class="form-field" for="elasticity-span-length">
                <span>Jarak tumpuan batang (L)</span>
                <span class="input-with-unit">
                  <input id="elasticity-span-length" name="spanLengthM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="spanLengthMUnit" data-elasticity-unit="spanLengthM" data-unit-kind="length" aria-label="Satuan jarak tumpuan">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-width">
                <span>Lebar penampang (b)</span>
                <span class="input-with-unit">
                  <input id="elasticity-width" name="widthM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="widthMUnit" data-elasticity-unit="widthM" data-unit-kind="length" aria-label="Satuan lebar penampang">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-thickness">
                <span>Tebal/tinggi penampang (d)</span>
                <span class="input-with-unit">
                  <input id="elasticity-thickness" name="thicknessM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="thicknessMUnit" data-elasticity-unit="thicknessM" data-unit-kind="length" aria-label="Satuan tebal penampang">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-mirror-distance">
                <span>Jarak cermin ke skala (D)</span>
                <span class="input-with-unit">
                  <input id="elasticity-mirror-distance" name="mirrorDistanceM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="mirrorDistanceMUnit" data-elasticity-unit="mirrorDistanceM" data-unit-kind="length" aria-label="Satuan jarak cermin ke skala">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-lever-arm">
                <span>Panjang lengan tuas optik (r)</span>
                <span class="input-with-unit">
                  <input id="elasticity-lever-arm" name="leverArmM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="leverArmMUnit" data-elasticity-unit="leverArmM" data-unit-kind="length" aria-label="Satuan panjang lengan tuas">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-gravity">
                <span>Percepatan gravitasi (g)</span>
                <select id="elasticity-gravity" name="gravityMPerS2" required>
                  <option value="9.80" selected>9,80 m/s²</option>
                  <option value="10.00">10,00 m/s²</option>
                </select>
              </label>
          </fieldset>

          <fieldset class="data-form-section">
            <legend>B. Data pengamatan</legend>
              <label class="form-field" for="elasticity-mass">
                <span>Massa beban (m)</span>
                <span class="input-with-unit">
                  <input id="elasticity-mass" name="massKg" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="massKgUnit" data-elasticity-unit="massKg" data-unit-kind="mass" aria-label="Satuan massa beban">
                    <option value="kg" selected>kg</option><option value="g">g</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-scale-start">
                <span>Skala awal teropong (S₀)</span>
                <span class="input-with-unit">
                  <input id="elasticity-scale-start" name="initialScaleM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="initialScaleMUnit" data-elasticity-unit="initialScaleM" data-unit-kind="length" aria-label="Satuan skala awal">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
              <label class="form-field" for="elasticity-scale-end">
                <span>Skala akhir teropong (S₁)</span>
                <span class="input-with-unit">
                  <input id="elasticity-scale-end" name="finalScaleM" type="text" inputmode="decimal" autocomplete="off" data-elasticity-number required>
                  <select name="finalScaleMUnit" data-elasticity-unit="finalScaleM" data-unit-kind="length" aria-label="Satuan skala akhir">
                    <option value="m" selected>m</option><option value="cm">cm</option><option value="mm">mm</option>
                  </select>
                </span>
              </label>
          </fieldset>

          <p class="viscosity-precision-guidance">Pilih satuan sebelum mengisi. Nilai akan dikonversi ke SI saat dihitung. Input menerima bilangan bulat atau koma/titik desimal dengan maksimal 2 angka di belakangnya. Fase pembebanan terdeteksi otomatis dari perubahan massa; data pertama dianggap sebagai penambahan beban dan massa yang sama mengikuti fase sebelumnya.</p>
          <div class="viscosity-feedback" data-elasticity-feedback role="status" aria-live="polite" hidden></div>
          <button class="primary-button" type="submit">Hitung &amp; Simpan Data</button>
        </form>

        <section class="card viscosity-theory-card" aria-labelledby="elasticity-theory-label">
          <div>
            <label id="elasticity-theory-label" for="elasticity-theory">Nilai E teori</label>
            <p>Masukkan modulus Young acuan dari literatur atau sumber praktikum dalam GPa.</p>
          </div>
          <div class="input-with-unit">
            <input id="elasticity-theory" data-elasticity-theory type="text" inputmode="decimal" autocomplete="off"
              value="${state.elasticityTheoryPa === null ? "" : state.elasticityTheoryPa / 1e9}"
              aria-describedby="elasticity-theory-help elasticity-theory-error">
            <span>GPa</span>
          </div>
          <small id="elasticity-theory-help">Bilangan bulat atau 1–2 angka desimal; koma dan titik diterima.</small>
          <small id="elasticity-theory-error" data-elasticity-theory-error hidden></small>
        </section>

        <section class="viscosity-result-container" data-elasticity-result aria-live="polite">
          ${renderElasticityResultCard(latestRecord)}
        </section>

        <section class="viscosity-table-section" aria-labelledby="elasticity-table-title">
          <div class="viscosity-table-heading">
            <div>
              <p class="eyebrow">RIWAYAT PENGUKURAN</p>
              <h2 id="elasticity-table-title">Data Elastisitas</h2>
            </div>
            <div class="table-management">
              <button class="secondary-button" type="button" data-action="reset-elasticity-records" ${state.elasticityRecords.length ? "" : "disabled"}>
                Hapus Semua
              </button>
              <button class="primary-button" type="button" data-action="export-elasticity-xlsx" ${state.elasticityRecords.length ? "" : "disabled"}>
                Export ke Excel (.xlsx)
              </button>
            </div>
          </div>
          <div class="viscosity-table-scroll">
            <table class="viscosity-table">
              <thead>
                <tr>
                  <th>No.</th><th>Fase</th><th>L (m)</th><th>b (m)</th><th>d (m)</th><th>D (m)</th><th>r (m)</th><th>g (m/s²)</th>
                  <th>m (kg)</th><th>S₀ (m)</th><th>S₁ (m)</th><th>F (N)</th><th>ΔS (m)</th><th>y (m)</th><th>E (Pa)</th><th>E (GPa)</th><th>Aksi</th>
                </tr>
              </thead>
              <tbody data-elasticity-table-body>${renderElasticityTableRows()}</tbody>
            </table>
          </div>
        </section>

        <section class="viscosity-chart-section" aria-labelledby="elasticity-chart-title">
          <h2 id="elasticity-chart-title">Grafik Elastisitas</h2>
          <p>Grafik diperbarui otomatis dari riwayat pengukuran. Data dikelompokkan berdasarkan parameter yang harus tetap.</p>
          <div class="viscosity-chart-grid">
            <article class="viscosity-chart-card">
              <h3>1. Lendutan Batang (y) terhadap Gaya Beban (F)</h3>
              <p>Gradien y terhadap F digunakan untuk memperoleh E jika L, b, dan d tetap.</p>
              <div class="regression-summary" data-elasticity-chart-summary="force-deflection">Tambahkan minimal dua data dengan gaya berbeda untuk menghitung E dari gradien.</div>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="force-deflection">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="force-deflection" aria-label="Lendutan batang terhadap gaya beban" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>2. Pergeseran Skala (ΔS) terhadap Massa Beban (m)</h3>
              <p>Gradien ΔS terhadap m digunakan untuk menghitung E langsung dari pengukuran skala.</p>
              <div class="regression-summary" data-elasticity-chart-summary="scale-mass">Tambahkan minimal dua data dengan massa berbeda pada kondisi yang sama.</div>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="scale-mass">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="scale-mass" aria-label="Pergeseran skala terhadap massa beban" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>3. Pembacaan Skala (S₁) terhadap Massa (m)</h3>
              <p>Membandingkan pembacaan akhir saat penambahan dan pengurangan beban untuk melihat histeresis.</p>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="loading-unloading">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="loading-unloading" aria-label="Pembacaan skala terhadap massa saat penambahan dan pengurangan beban" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>4. Lendutan (y) terhadap Panjang Tumpuan Pangkat Tiga (L³)</h3>
              <p>Untuk membandingkan percobaan dengan b, d, dan F yang sama.</p>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="span-cubed">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="span-cubed" aria-label="Lendutan terhadap panjang tumpuan pangkat tiga" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>5. Lendutan (y) terhadap Kebalikan Tebal Pangkat Tiga (1/d³)</h3>
              <p>Untuk membandingkan percobaan dengan F, L, dan b yang sama.</p>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="inverse-thickness-cubed">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="inverse-thickness-cubed" aria-label="Lendutan terhadap kebalikan tebal pangkat tiga" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>6. Lendutan (y) terhadap Kebalikan Lebar (1/b)</h3>
              <p>Untuk membandingkan percobaan dengan F, L, dan d yang sama.</p>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="inverse-width">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="inverse-width" aria-label="Lendutan terhadap kebalikan lebar penampang" role="img" hidden></canvas>
              </div>
            </article>
            <article class="viscosity-chart-card">
              <h3>7. Tegangan (σ) terhadap Regangan (ε)</h3>
              <p>Menggunakan model balok ditumpu dua titik dengan beban di tengah; gradien garis elastis adalah E.</p>
              <div class="regression-summary" data-elasticity-chart-summary="stress-strain">Tambahkan minimal dua pengukuran untuk menghitung gradien σ terhadap ε.</div>
              <div class="viscosity-chart-container">
                <p class="chart-status" data-elasticity-chart-status="stress-strain">Grafik tampil setelah data disimpan.</p>
                <canvas data-elasticity-chart="stress-strain" aria-label="Tegangan terhadap regangan" role="img" hidden></canvas>
              </div>
            </article>
          </div>
        </section>

        <div class="viscosity-finish-actions">
          <p data-elasticity-finish-hint ${canFinishExperiment ? "hidden" : ""}>Masukkan E teori dan simpan minimal satu percobaan untuk melihat ringkasan.</p>
          <button class="primary-button" type="button" data-action="finish-elasticity-experiment" ${canFinishExperiment ? "" : "disabled"}>
            Selesai
          </button>
        </div>
      </div>`;
}

function renderViscosityResultCard(record) {
  if (!record) {
    return `
      <article class="card viscosity-result-card is-empty">
        <p class="eyebrow">KARTU HASIL UTAMA</p>
        <h2>Belum ada hasil perhitungan</h2>
        <p>Isi parameter dan simpan percobaan untuk melihat hasil serta langkah perhitungannya.</p>
      </article>`;
  }

  const densityDifference = record.ballDensityKgM3 - record.fluidDensityKgM3;
  const diameterM = record.ballDiameterMm / 1000;
  const tubeDiameterM = record.tubeDiameterCm / 100;
  const distanceM = record.distanceCm / 100;
  const viscosityPoise = record.viscosityPaS * 10;
  const correctedPoise = record.correctedViscosityPaS === null
    ? null
    : record.correctedViscosityPaS * 10;
  const correctionFactor = 1 + 2.4 * (diameterM / tubeDiameterM);
  const steps = [
    `Konversi SI: d = ${formatMeasurement(record.ballDiameterMm)} mm ÷ 1000 = ${formatMeasurement(diameterM)} m; D = ${formatMeasurement(record.tubeDiameterCm)} cm ÷ 100 = ${formatMeasurement(tubeDiameterM)} m; h = ${formatMeasurement(record.distanceCm)} cm ÷ 100 = ${formatMeasurement(distanceM)} m.`,
    `Jari-jari: r = d ÷ 2 = ${formatMeasurement(diameterM)} ÷ 2 = ${formatMeasurement(record.radiusM)} m.`,
    `Kuadrat jari-jari: r² = (${formatMeasurement(record.radiusM)})² = ${formatMeasurement(record.radiusSquaredM2)} m².`,
    `Kecepatan terminal: v = h ÷ t = ${formatMeasurement(distanceM)} ÷ ${formatMeasurement(record.fallTimeS)} = ${formatMeasurement(record.terminalVelocityMPerS)} m/s.`,
    `Selisih rapat massa: ρb − ρf = ${formatMeasurement(record.ballDensityKgM3)} − ${formatMeasurement(record.fluidDensityKgM3)} = ${formatMeasurement(densityDifference)} kg/m³.`,
    `Viskositas standar: η = [2 × r² × g × (ρb − ρf)] ÷ (9 × v) = ${formatMeasurement(record.viscosityPaS)} Pa·s = ${formatMeasurement(viscosityPoise)} P.`
  ];
  if (record.correctedViscosityPaS !== null) {
    steps.push(
      `Faktor Ladenburg = 1 + 2,4 × (d ÷ D) = ${formatMeasurement(correctionFactor)}.`,
      `Viskositas terkoreksi: ηkoreksi = η ÷ Faktor Ladenburg = ${formatMeasurement(record.correctedViscosityPaS)} Pa·s = ${formatMeasurement(correctedPoise)} P.`
    );
  } else {
    steps.push("Viskositas terkoreksi tidak dihitung karena koreksi dinding tabung tidak diaktifkan.");
  }

  return `
    <article class="card viscosity-result-card">
      <div class="result-card-heading">
        <div>
          <p class="eyebrow">KARTU HASIL UTAMA</p>
          <h2>Hasil Percobaan ${state.viscosityRecords.length}</h2>
        </div>
        <span class="result-correction-badge">${record.wallCorrection ? "Koreksi Ladenburg" : "Tanpa koreksi"}</span>
      </div>
      <div class="viscosity-result-metrics">
        <div class="viscosity-result-metric">
          <span>Kecepatan Terminal (v)</span>
          <strong>${formatMeasurement(record.terminalVelocityMPerS)} <small>m/s</small></strong>
        </div>
        <div class="viscosity-result-metric">
          <span>Viskositas Standar (η)</span>
          <strong>${formatMeasurement(record.viscosityPaS)} <small>Pa·s</small></strong>
          <small>${formatMeasurement(viscosityPoise)} P</small>
        </div>
        <div class="viscosity-result-metric">
          <span>Viskositas Terkoreksi</span>
          ${record.correctedViscosityPaS === null
    ? '<strong>Belum dihitung</strong><small>Aktifkan koreksi Ladenburg pada formulir.</small>'
    : `<strong>${formatMeasurement(record.correctedViscosityPaS)} <small>Pa·s</small></strong><small>${formatMeasurement(correctedPoise)} P</small>`}
        </div>
      </div>
      <details class="calculation-details" open>
        <summary>Rincian rumus dan langkah perhitungan</summary>
        <ol>${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
        <p>Konversi satuan: 1 Pa·s = 10 P (Poise).</p>
      </details>
    </article>`;
}

function formatMeasurement(value) {
  return new Intl.NumberFormat("id-ID", { maximumSignificantDigits: 6 }).format(value);
}

function formatChartNumber(value) {
  if (!Number.isFinite(value) || value === 0 || (Math.abs(value) >= 1e-3 && Math.abs(value) < 1e6)) {
    return formatMeasurement(value);
  }

  const [mantissa, exponentText] = value.toExponential(5).split("e");
  const exponent = Number(exponentText);
  const exponentSuperscript = String(exponent).replace(/[0-9-]/g, (character) => ({
    "0": "⁰",
    "1": "¹",
    "2": "²",
    "3": "³",
    "4": "⁴",
    "5": "⁵",
    "6": "⁶",
    "7": "⁷",
    "8": "⁸",
    "9": "⁹",
    "-": "⁻"
  })[character]);
  return `${formatMeasurement(Number(mantissa))}×10${exponentSuperscript}`;
}

function linearRegression(points) {
  if (points.length < 2) return null;
  const meanX = points.reduce((total, point) => total + point.x, 0) / points.length;
  const meanY = points.reduce((total, point) => total + point.y, 0) / points.length;
  const varianceX = points.reduce((total, point) => total + (point.x - meanX) ** 2, 0);
  if (varianceX === 0) return null;
  const covariance = points.reduce((total, point) => total + (point.x - meanX) * (point.y - meanY), 0);
  const slope = covariance / varianceX;
  const intercept = meanY - slope * meanX;
  const totalVariation = points.reduce((total, point) => total + (point.y - meanY) ** 2, 0);
  const residualVariation = points.reduce(
    (total, point) => total + (point.y - (slope * point.x + intercept)) ** 2,
    0
  );
  return {
    slope,
    intercept,
    rSquared: totalVariation === 0
      ? (residualVariation === 0 ? 1 : 0)
      : Math.max(0, 1 - residualVariation / totalVariation),
    minX: points.reduce((minimum, point) => Math.min(minimum, point.x), Infinity),
    maxX: points.reduce((maximum, point) => Math.max(maximum, point.x), -Infinity)
  };
}

function electronDiffractionAnalysis(records) {
  const average = (values) => values.length
    ? values.reduce((total, value) => total + value, 0) / values.length
    : null;
  const averageInnerNm = average(records.map((record) => record.latticeSpacingInnerNm));
  const averageOuterNm = average(records.map((record) => record.latticeSpacingOuterNm));
  const innerErrorPercent = averageInnerNm === null
    ? null
    : Math.abs(averageInnerNm - INNER_LATTICE_REFERENCE_NM) / INNER_LATTICE_REFERENCE_NM * 100;
  const outerErrorPercent = averageOuterNm === null
    ? null
    : Math.abs(averageOuterNm - OUTER_LATTICE_REFERENCE_NM) / OUTER_LATTICE_REFERENCE_NM * 100;
  const errorPercent = innerErrorPercent === null || outerErrorPercent === null
    ? null
    : Math.max(innerErrorPercent, outerErrorPercent);
  const quality = errorPercent === null
    ? null
    : errorPercent < 5
      ? "good"
      : errorPercent <= 10
        ? "fair"
        : "poor";
  const innerPoints = records.map((record) => ({
    x: record.inverseSqrtVoltageVMinusHalf,
    y: record.innerDiameterMm
  }));
  const outerPoints = records.map((record) => ({
    x: record.inverseSqrtVoltageVMinusHalf,
    y: record.outerDiameterMm
  }));
  const innerRegression = linearRegression(innerPoints);
  const outerRegression = linearRegression(outerPoints);
  const hasRegression = Boolean(innerRegression && outerRegression);
  const supportsHypothesis = hasRegression
    && innerRegression.slope > 0
    && outerRegression.slope > 0
    && innerRegression.rSquared >= 0.9
    && outerRegression.rSquared >= 0.9
    && innerErrorPercent <= 10
    && outerErrorPercent <= 10;

  let conclusion = "Tambahkan data pengukuran untuk menghitung jarak kisi dan mengevaluasi hipotesis.";
  if (records.length && !hasRegression) {
    conclusion = "Rata-rata jarak kisi sudah dihitung. Tambahkan pengukuran pada minimal dua tegangan berbeda untuk memperoleh slope dan menguji hubungan diameter dengan 1/√V.";
  } else if (hasRegression && supportsHypothesis) {
    conclusion = "Data mendukung hipotesis de Broglie: diameter cincin meningkat secara linear terhadap 1/√V, dan kedua jarak kisi rata-rata mendekati nilai referensi (galat ≤10%, R² ≥0,90).";
  } else if (hasRegression) {
    conclusion = "Data belum cukup mendukung hipotesis berdasarkan kriteria yang ditetapkan (galat tiap kisi ≤10%, slope positif, dan R² tiap regresi ≥0,90). Periksa pengukuran dan parameter alat.";
  }

  const regressionSummary = hasRegression
    ? `D₁: slope ${formatMeasurement(innerRegression.slope)} mm·V⁰·⁵, R² ${formatMeasurement(innerRegression.rSquared)} · D₂: slope ${formatMeasurement(outerRegression.slope)} mm·V⁰·⁵, R² ${formatMeasurement(outerRegression.rSquared)}.`
    : "Tambahkan minimal dua tegangan berbeda untuk menghitung slope regresi.";

  return {
    quality,
    errorPercent,
    averageInnerNm,
    averageOuterNm,
    innerErrorPercent,
    outerErrorPercent,
    innerRegression,
    outerRegression,
    conclusion,
    regressionSummary
  };
}

function pendulumMean(values) {
  return values.length
    ? values.reduce((total, value) => total + value, 0) / values.length
    : null;
}

function pendulumControlGroups(records, mode, fixedFields) {
  const grouped = new Map();
  records.filter((record) => record.variationMode === mode).forEach((record) => {
    const key = fixedFields.map((field) => record[field]).join("|");
    if (!grouped.has(key)) {
      grouped.set(key, {
        records: [],
        referenceGravityMPerS2: record.referenceGravityMPerS2,
        lengthM: record.lengthM,
        massKg: record.massKg,
        initialAngleDeg: record.initialAngleDeg
      });
    }
    grouped.get(key).records.push(record);
  });
  return Array.from(grouped.values());
}

function pendulumControlAssessments(records) {
  const massGroups = pendulumControlGroups(
    records,
    "mass",
    ["lengthM", "initialAngleDeg", "referenceGravityMPerS2"]
  ).map((group) => {
    const periods = group.records.map((record) => record.periodS);
    const masses = group.records.map((record) => record.massKg);
    const meanPeriod = pendulumMean(periods);
    const spreadPercent = meanPeriod
      ? (Math.max(...periods) - Math.min(...periods)) / meanPeriod * 100
      : null;
    return {
      ...group,
      meanPeriod,
      spreadPercent,
      hasMassVariation: new Set(masses).size >= 2,
      independent: spreadPercent !== null && spreadPercent <= 5
    };
  }).filter((group) => group.hasMassVariation);
  const angleGroups = pendulumControlGroups(
    records,
    "angle",
    ["lengthM", "massKg", "referenceGravityMPerS2"]
  ).map((group) => {
    const smallPeriods = group.records
      .filter((record) => record.initialAngleDeg < 15)
      .map((record) => record.periodS);
    const largePeriods = group.records
      .filter((record) => record.initialAngleDeg >= 15)
      .map((record) => record.periodS);
    const smallMean = pendulumMean(smallPeriods);
    const largeMean = pendulumMean(largePeriods);
    const increasePercent = smallMean && largeMean !== null
      ? (largeMean - smallMean) / smallMean * 100
      : null;
    return {
      ...group,
      smallMean,
      largeMean,
      increasePercent,
      crossesThreshold: smallMean !== null && largeMean !== null,
      risesAboveThreshold: increasePercent !== null && increasePercent > 1
    };
  });
  const angleComparisons = angleGroups.filter((group) => group.crossesThreshold);
  let massConclusion = "Belum ada data mode massa untuk menguji independensi periode.";
  if (massGroups.length) {
    const allIndependent = massGroups.every((group) => group.independent);
    massConclusion = allIndependent
      ? `Periode relatif tidak dipengaruhi massa pada kondisi terkontrol (rentang T tiap kelompok ≤5%; ${massGroups.length} kelompok).`
      : `Independensi massa belum terdukung: sedikitnya satu kelompok memiliki rentang T >5%. Periksa pengulangan waktu dan parameter kontrol.`;
  } else if (records.some((record) => record.variationMode === "mass")) {
    massConclusion = "Tambahkan sedikitnya dua massa berbeda pada L dan θ yang sama untuk menguji independensi massa.";
  }

  let angleConclusion = "Belum ada data mode sudut untuk menguji batas sudut kecil.";
  if (angleComparisons.length) {
    const allRise = angleComparisons.every((group) => group.risesAboveThreshold);
    angleConclusion = allRise
      ? "Periode meningkat pada pengukuran ≥15° dibanding <15°, sesuai batas pendekatan sudut kecil. "
        + `Kenaikan rata-rata ${formatMeasurement(pendulumMean(angleComparisons.map((group) => group.increasePercent)))}%.`
      : "Kenaikan periode di atas 15° belum tampak konsisten. Periksa kondisi kontrol dan ketelitian pengukuran.";
  } else {
    const angleRecords = records.filter((record) => record.variationMode === "angle");
    if (angleRecords.length) {
      const hasSmall = angleRecords.some((record) => record.initialAngleDeg < 15);
      const hasLarge = angleRecords.some((record) => record.initialAngleDeg >= 15);
      angleConclusion = hasSmall && !hasLarge
        ? "Seluruh data masih di bawah 15°; tambahkan pengukuran ≥15° untuk membandingkan kedua daerah sudut."
        : !hasSmall && hasLarge
          ? "Data berada pada ≥15°; tambahkan pengukuran di bawah 15° sebagai pembanding batas sudut kecil."
          : "Tambahkan variasi sudut pada L dan massa yang sama untuk membandingkan T di bawah dan di atas 15°.";
    }
  }
  return { massGroups, angleGroups, massConclusion, angleConclusion };
}

function analyzePendulumExperiment(records) {
  const lengthRecords = records.filter((record) => record.variationMode === "length");
  const lengthPoints = lengthRecords.map((record) => ({
    x: record.lengthM,
    y: record.periodSquaredS2
  }));
  const regression = linearRegression(lengthPoints);
  const slope = regression && regression.slope > 0 ? regression.slope : null;
  const gravityFromGraphMPerS2 = slope ? 4 * Math.PI ** 2 / slope : null;
  const averageGravityMPerS2 = pendulumMean(
    records.map((record) => record.experimentalGravityMPerS2)
  );
  const gravityUncertaintyMPerS2 = records.length > 1
    ? Math.sqrt(records.reduce(
      (total, record) => total + (record.experimentalGravityMPerS2 - averageGravityMPerS2) ** 2,
      0
    ) / (records.length - 1)) / Math.sqrt(records.length)
    : null;
  const referenceGravityMPerS2 = pendulumMean(
    records.map((record) => record.referenceGravityMPerS2)
  );
  const errorPercent = gravityFromGraphMPerS2 !== null && referenceGravityMPerS2
    ? Math.abs(gravityFromGraphMPerS2 - referenceGravityMPerS2) / referenceGravityMPerS2 * 100
    : null;
  const quality = errorPercent === null
    ? null
    : errorPercent < 5
      ? "good"
      : errorPercent <= 10
        ? "fair"
        : "poor";
  const controls = pendulumControlAssessments(records);
  const latestRecord = records[records.length - 1] || null;
  return {
    lengthRecords,
    regression,
    slope,
    gravityFromGraphMPerS2,
    averageGravityMPerS2,
    gravityUncertaintyMPerS2,
    referenceGravityMPerS2,
    errorPercent,
    quality,
    controls,
    latestRecord,
    regressionSummary: slope
      ? `Slope = ${formatMeasurement(slope)} s²/m · g grafik = ${formatMeasurement(gravityFromGraphMPerS2)} m/s² · R² = ${formatMeasurement(regression.rSquared)}`
      : "Tambahkan minimal dua data mode panjang dengan L berbeda untuk menghitung slope dan g dari grafik."
  };
}

function renderDiffractionAnalysis(analysis) {
  const formatMetric = (value, unit = "") => Number.isFinite(value)
    ? `${formatMeasurement(value)}${unit ? ` ${unit}` : ""}`
    : "—";
  const metric = (label, value, note = "") => `
    <article class="viscosity-result-metric">
      <span>${label}</span>
      <strong>${value}</strong>
      ${note ? `<small>${note}</small>` : ""}
    </article>`;
  const regressionDetails = analysis.innerRegression && analysis.outerRegression
    ? `<small>R² D₁: ${formatMetric(analysis.innerRegression.rSquared)} · R² D₂: ${formatMetric(analysis.outerRegression.rSquared)}</small>`
    : "";
  return `
    <article class="viscosity-result-card">
      <div class="result-card-heading">
        <div>
          <p class="eyebrow">ANALISIS EKSPERIMEN</p>
          <h2 id="diffraction-results-title">Hasil Difraksi Elektron</h2>
        </div>
      </div>
      <div class="viscosity-result-metrics">
        ${metric("Rata-rata jarak kisi 1 (d₁)", formatMetric(analysis.averageInnerNm, "nm"), `Referensi 0,213 nm · galat ${formatMetric(analysis.innerErrorPercent, "%")}`)}
        ${metric("Rata-rata jarak kisi 2 (d₂)", formatMetric(analysis.averageOuterNm, "nm"), `Referensi 0,123 nm · galat ${formatMetric(analysis.outerErrorPercent, "%")}`)}
        ${metric("Slope D₁ terhadap 1/√V", formatMetric(analysis.innerRegression?.slope, "mm·V⁰·⁵"))}
        ${metric("Slope D₂ terhadap 1/√V", formatMetric(analysis.outerRegression?.slope, "mm·V⁰·⁵"))}
      </div>
      <div class="regression-summary diffraction-conclusion" data-diffraction-conclusion>
        <strong>Kesimpulan hipotesis de Broglie</strong>
        <p>${analysis.conclusion}</p>
        ${regressionDetails}
        <small>Kriteria dukungan: galat kedua jarak kisi ≤10%, slope positif, dan R² kedua regresi ≥0,90.</small>
      </div>
    </article>`;
}

function viscosityRegressionGroups() {
  const grouped = new Map();
  state.viscosityRecords.forEach((record) => {
    const key = [
      record.temperatureC,
      record.fluidDensityKgM3,
      record.ballDensityKgM3,
      record.gravityMPerS2
    ].join("|");
    if (!grouped.has(key)) {
      grouped.set(key, {
        temperatureC: record.temperatureC,
        fluidDensityKgM3: record.fluidDensityKgM3,
        ballDensityKgM3: record.ballDensityKgM3,
        gravityMPerS2: record.gravityMPerS2,
        fluidLabel: record.fluidLabel,
        ballLabel: record.ballLabel,
        records: []
      });
    }
    grouped.get(key).records.push(record);
  });

  return Array.from(grouped.values()).map((group) => {
    const points = group.records.map((record) => ({
      x: record.radiusSquaredM2,
      y: record.terminalVelocityMPerS
    }));
    const regression = linearRegression(points);
    const densityDifference = group.ballDensityKgM3 - group.fluidDensityKgM3;
    return {
      ...group,
      points,
      regression,
      densityDifference,
      viscosityGraphPaS: regression && regression.slope > 0
        ? (2 * group.gravityMPerS2 * densityDifference) / (9 * regression.slope)
        : null
    };
  });
}

function renderRegressionSummary() {
  const groups = viscosityRegressionGroups();
  const validGroups = groups
    .filter((group) => group.viscosityGraphPaS !== null && Number.isFinite(group.viscosityGraphPaS));
  if (!validGroups.length) {
    if (groups.some((group) => group.regression)) {
      return "<p>Slope regresi harus positif agar η grafik bernilai fisik. Periksa kembali data pengukuran pada kondisi yang sama.</p>";
    }
    return '<p>Untuk menghitung slope dan η grafik, tambahkan minimal dua percobaan dengan kondisi T, rapat massa, gravitasi yang sama serta r² berbeda.</p>';
  }

  const averageViscosity = validGroups.reduce((total, group) => total + group.viscosityGraphPaS, 0) / validGroups.length;
  return `
    <p class="regression-formula">ηgrafik = 2 × g × (ρb − ρf) ÷ (9 × slope)</p>
    <ol>
      ${validGroups.map((group, index) => `
        <li>
          <strong>Kondisi ${index + 1}</strong> · T ${formatMeasurement(group.temperatureC)} °C,
          ${escapeHtml(group.fluidLabel)} / ${escapeHtml(group.ballLabel)}:
          slope = ${formatMeasurement(group.regression.slope)} m⁻¹·s⁻¹;
          ηgrafik = ${formatMeasurement(group.viscosityGraphPaS)} Pa·s
          (${formatMeasurement(group.viscosityGraphPaS * 10)} P).
        </li>`).join("")}
    </ol>
    <p class="regression-average">
      Rata-rata η grafik (${validGroups.length} kondisi):
      <strong>${formatMeasurement(averageViscosity)} Pa·s</strong>
      <span>${formatMeasurement(averageViscosity * 10)} P</span>
    </p>`;
}

function viscosityFormNumber(form, name) {
  const control = form.elements.namedItem(name);
  if (!control || control.value.trim() === "") return null;
  const value = Number(control.value);
  return Number.isFinite(value) ? value : null;
}

function measurementDecimalPlacesError(value) {
  const rawValue = String(value).trim();
  if (!rawValue) return "";
  return /^[+-]?\d+(?:[.,]\d{1,2})?$/.test(rawValue)
    ? ""
    : "Gunakan bilangan bulat atau maksimal 2 angka di belakang koma.";
}

function updateViscosityTheoryInput(input) {
  const rawValue = input.value.trim();
  let error = measurementDecimalPlacesError(rawValue);
  const value = Number(rawValue);
  if (rawValue && !error && (!Number.isFinite(value) || value <= 0)) {
    error = "Nilai η teori harus lebih besar dari 0.";
  }
  input.setCustomValidity(error);
  const errorMessage = main.querySelector("[data-viscosity-theory-error]");
  if (errorMessage) {
    errorMessage.textContent = error;
    errorMessage.hidden = !error;
  }
  state.viscosityTheoryPaS = rawValue && !error ? value : null;
}

function densityInSI(form, field) {
  const value = viscosityFormNumber(form, `${field}Density`);
  if (value === null) return null;
  return form.elements.namedItem(`${field}DensityUnit`).value === "g/cm3" ? value * 1000 : value;
}

function viscosityWarnings(form) {
  const warnings = [];
  let invalidPrecision = false;
  form.querySelectorAll("[data-viscosity-number]").forEach((input) => {
    const error = measurementDecimalPlacesError(input.value);
    input.setCustomValidity(error);
    if (input.value.trim() && error) invalidPrecision = true;
  });
  const fluidDensity = densityInSI(form, "fluid");
  const ballDensity = densityInSI(form, "ball");
  const diameter = viscosityFormNumber(form, "ballDiameterMm");
  const tubeDiameter = viscosityFormNumber(form, "tubeDiameterCm");

  if (fluidDensity !== null && ballDensity !== null && ballDensity <= fluidDensity) {
    warnings.push("Rapat massa bola harus lebih besar daripada rapat massa fluida agar bola dapat tenggelam.");
  }
  if (diameter !== null && tubeDiameter !== null && diameter / 10 >= tubeDiameter) {
    warnings.push("Diameter bola harus lebih kecil daripada diameter dalam tabung.");
  }
  if (invalidPrecision) {
    warnings.push("Setiap input angka harus berupa bilangan bulat atau memiliki maksimal 2 angka di belakang koma.");
  }
  return warnings;
}

function updateViscosityFeedback(form) {
  const feedback = form.querySelector("[data-viscosity-feedback]");
  const warnings = viscosityWarnings(form);
  feedback.textContent = warnings.join(" ");
  feedback.hidden = warnings.length === 0;
  feedback.classList.toggle("is-warning", warnings.length > 0);
  feedback.classList.remove("is-success");
}

function showViscosityFeedback(form, message, className) {
  const feedback = form.querySelector("[data-viscosity-feedback]");
  feedback.textContent = message;
  feedback.hidden = false;
  feedback.classList.toggle("is-warning", className === "is-warning");
  feedback.classList.toggle("is-success", className === "is-success");
}

function elasticityFormNumber(form, name) {
  const control = form.elements.namedItem(name);
  if (!control || control.value.trim() === "") return null;
  const value = Number(control.value.trim().replace(",", "."));
  if (!Number.isFinite(value)) return null;
  const unitSelect = form.querySelector(`[data-elasticity-unit="${name}"]`);
  if (!unitSelect) return value;
  const factors = unitSelect.dataset.unitKind === "mass"
    ? { kg: 1, g: 0.001 }
    : { m: 1, cm: 0.01, mm: 0.001 };
  const factor = factors[unitSelect.value];
  return factor ? value * factor : null;
}

function elasticityDecimalPlacesError(value) {
  const rawValue = String(value).trim();
  if (!rawValue) return "";
  return /^[+-]?\d+(?:[.,]\d{1,2})?$/.test(rawValue)
    ? ""
    : "Gunakan maksimal 2 angka di belakang koma.";
}

function elasticityWarnings(form) {
  const warnings = [];
  let invalidPrecision = false;
  const positiveNames = new Set([
    "spanLengthM",
    "widthM",
    "thicknessM",
    "mirrorDistanceM",
    "leverArmM",
    "gravityMPerS2",
    "massKg"
  ]);
  form.querySelectorAll("[data-elasticity-number]").forEach((input) => {
    const rawValue = input.value.trim();
    let error = elasticityDecimalPlacesError(rawValue);
    const value = rawValue && !error ? Number(rawValue.replace(",", ".")) : null;
    if (rawValue && error) invalidPrecision = true;
    if (!error && value !== null && positiveNames.has(input.name) && value <= 0) {
      error = "Nilai ini harus lebih besar dari 0.";
    }
    if (!error && input.name === "finalScaleM") {
      const initialScale = elasticityFormNumber(form, "initialScaleM");
      if (value !== null && initialScale !== null && Math.abs(value - initialScale) === 0) {
        error = "Skala awal dan akhir harus berbeda agar ΔS tidak bernilai 0.";
      }
    }
    input.setCustomValidity(error);
  });
  if (invalidPrecision) {
    warnings.push("Setiap input angka harus berupa bilangan bulat atau memiliki maksimal 2 angka di belakang koma.");
  }
  const positiveValues = [...positiveNames].map((name) => elasticityFormNumber(form, name));
  if (positiveValues.some((value) => value !== null && value <= 0)) {
    warnings.push("L, b, d, D, r, g, dan m harus lebih besar dari 0.");
  }
  const initialScale = elasticityFormNumber(form, "initialScaleM");
  const finalScale = elasticityFormNumber(form, "finalScaleM");
  if (initialScale !== null && finalScale !== null && Math.abs(finalScale - initialScale) === 0) {
    warnings.push("S₀ dan S₁ harus berbeda agar pergeseran skala tidak bernilai 0.");
  }
  return warnings;
}

function updateElasticityFeedback(form) {
  const feedback = form.querySelector("[data-elasticity-feedback]");
  const warnings = elasticityWarnings(form);
  feedback.textContent = warnings.join(" ");
  feedback.hidden = warnings.length === 0;
  feedback.classList.toggle("is-warning", warnings.length > 0);
  feedback.classList.remove("is-success");
}

function updateElasticityTheoryInput(input) {
  const rawValue = input.value.trim();
  let error = elasticityDecimalPlacesError(rawValue);
  const value = rawValue && !error ? Number(rawValue.replace(",", ".")) : null;
  if (rawValue && !error && (!Number.isFinite(value) || value <= 0)) {
    error = "Nilai E teori harus lebih besar dari 0.";
  }
  if (rawValue && !error && !Number.isFinite(value * 1e9)) {
    error = "Nilai E teori berada di luar rentang yang dapat diproses.";
  }
  input.setCustomValidity(error);
  const errorMessage = main.querySelector("[data-elasticity-theory-error]");
  if (errorMessage) {
    errorMessage.textContent = error;
    errorMessage.hidden = !error;
  }
  state.elasticityTheoryPa = rawValue && !error ? value * 1e9 : null;
}

function updateElasticityFinishAvailability() {
  const canFinish = state.elasticityRecords.length > 0 && state.elasticityTheoryPa !== null;
  const finishButton = main.querySelector('[data-action="finish-elasticity-experiment"]');
  if (finishButton) finishButton.disabled = !canFinish;
  const finishHint = main.querySelector("[data-elasticity-finish-hint]");
  if (finishHint) finishHint.hidden = canFinish;
}

function showElasticityFeedback(form, message, className) {
  const feedback = form.querySelector("[data-elasticity-feedback]");
  feedback.textContent = message;
  feedback.hidden = false;
  feedback.classList.toggle("is-warning", className === "is-warning");
  feedback.classList.toggle("is-success", className === "is-success");
}

function applyDensityPreset(form, field) {
  const presets = field === "fluid" ? FLUID_PRESETS : BALL_PRESETS;
  const presetSelect = form.querySelector(`[data-density-preset="${field}"]`);
  const densityInput = form.querySelector(`[data-density-input="${field}"]`);
  const unitSelect = form.querySelector(`[data-density-unit="${field}"]`);
  const preset = presets.find((item) => item.value === presetSelect.value);
  if (!preset) {
    console.error(`Preset rapat massa ${field} tidak tersedia.`);
    return;
  }
  if (preset.densityKgM3 === null) {
    densityInput.value = "";
    densityInput.focus();
  } else {
    const density = unitSelect.value === "g/cm3" ? preset.densityKgM3 / 1000 : preset.densityKgM3;
    densityInput.value = density.toFixed(2);
  }
  updateViscosityFeedback(form);
}

function convertDensityUnit(form, unitSelect) {
  const field = unitSelect.dataset.densityUnit;
  const densityInput = form.querySelector(`[data-density-input="${field}"]`);
  const previousUnit = unitSelect.dataset.lastUnit || unitSelect.value;
  if (densityInput.value.trim() !== "" && previousUnit !== unitSelect.value) {
    const value = Number(densityInput.value);
    if (Number.isFinite(value)) {
      const densityKgM3 = previousUnit === "g/cm3" ? value * 1000 : value;
      const converted = unitSelect.value === "g/cm3" ? densityKgM3 / 1000 : densityKgM3;
      densityInput.value = converted.toFixed(5);
    }
  }
  unitSelect.dataset.lastUnit = unitSelect.value;
  updateViscosityFeedback(form);
}

function renderViscosityTableRows() {
  if (!state.viscosityRecords.length) {
    return '<tr><td class="table-empty" colspan="17">Belum ada data pengukuran.</td></tr>';
  }
  return state.viscosityRecords.map((record, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHtml(record.fluidLabel)}</td>
      <td>${formatMeasurement(record.fluidDensityKgM3)}</td>
      <td>${formatMeasurement(record.temperatureC)}</td>
      <td>${escapeHtml(record.ballLabel)}</td>
      <td>${formatMeasurement(record.ballDensityKgM3)}</td>
      <td>${formatMeasurement(record.ballDiameterMm)}</td>
      <td>${formatMeasurement(record.tubeDiameterCm)}</td>
      <td>${formatMeasurement(record.distanceCm)}</td>
      <td>${formatMeasurement(record.fallTimeS)}</td>
      <td>${formatMeasurement(record.gravityMPerS2)}</td>
      <td>${formatMeasurement(record.radiusM)}</td>
      <td>${formatMeasurement(record.radiusSquaredM2)}</td>
      <td>${formatMeasurement(record.terminalVelocityMPerS)}</td>
      <td>${formatMeasurement(record.viscosityPaS)}</td>
      <td>${record.correctedViscosityPaS === null ? "—" : formatMeasurement(record.correctedViscosityPaS)}</td>
      <td><button class="text-button delete-record-button" type="button" data-action="delete-viscosity-record" data-index="${index}" aria-label="Hapus baris percobaan ${index + 1}">Hapus Baris</button></td>
    </tr>`).join("");
}

function renderElasticityResultCard(record) {
    if (!record) {
      return `
        <article class="viscosity-result-card is-empty">
          <p class="eyebrow">HASIL PERCOBAAN</p>
          <h2>Belum ada hasil elastisitas</h2>
          <p>Isi variabel dimensi dan data pengamatan, lalu hitung untuk melihat gaya, pergeseran, lendutan, dan modulus elastisitas.</p>
        </article>`;
    }

    const index = state.elasticityRecords.indexOf(record) + 1;
    return `
      <article class="viscosity-result-card">
        <div class="result-card-heading">
          <div><p class="eyebrow">HASIL PERCOBAAN ${index}</p><h2>Modulus Elastisitas</h2></div>
        </div>
        <div class="viscosity-result-metrics">
          <div class="viscosity-result-metric"><span>Gaya berat (F)</span><strong>${formatMeasurement(record.weightN)} N</strong></div>
          <div class="viscosity-result-metric"><span>Pergeseran skala (ΔS)</span><strong>${formatMeasurement(record.scaleShiftM)} m</strong></div>
          <div class="viscosity-result-metric"><span>Lendutan batang (y)</span><strong>${formatMeasurement(record.deflectionM)} m</strong></div>
          <div class="viscosity-result-metric"><span>Modulus elastisitas (E)</span><strong>${formatMeasurement(record.elasticModulusPa)} Pa</strong><small>${formatMeasurement(record.elasticModulusPa / 1e9)} GPa</small></div>
        </div>
        <p class="result-calculation">
          F = mg; ΔS = |S₁ − S₀|; y = rΔS/(2D); E = FL³/(4bd³y).
          Hasil ini dihitung dari data pengamatan percobaan ${index}.
        </p>
      </article>`;
}

function renderElasticityTableRows() {
    if (!state.elasticityRecords.length) {
      return '<tr><td class="table-empty" colspan="17">Belum ada data pengukuran.</td></tr>';
    }
    return state.elasticityRecords.map((record, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${record.loadPhase === "unloading" ? "Pengurangan" : "Penambahan"}</td>
        <td>${formatMeasurement(record.spanLengthM)}</td>
        <td>${formatMeasurement(record.widthM)}</td>
        <td>${formatMeasurement(record.thicknessM)}</td>
        <td>${formatMeasurement(record.mirrorDistanceM)}</td>
        <td>${formatMeasurement(record.leverArmM)}</td>
        <td>${formatMeasurement(record.gravityMPerS2)}</td>
        <td>${formatMeasurement(record.massKg)}</td>
        <td>${formatMeasurement(record.initialScaleM)}</td>
        <td>${formatMeasurement(record.finalScaleM)}</td>
        <td>${formatMeasurement(record.weightN)}</td>
        <td>${formatMeasurement(record.scaleShiftM)}</td>
        <td>${formatMeasurement(record.deflectionM)}</td>
        <td>${formatMeasurement(record.elasticModulusPa)}</td>
        <td>${formatMeasurement(record.elasticModulusPa / 1e9)}</td>
        <td><button class="text-button delete-record-button" type="button" data-action="delete-elasticity-record" data-index="${index}" aria-label="Hapus baris percobaan ${index + 1}">Hapus Baris</button></td>
      </tr>`).join("");
}

function refreshViscosityOutputs() {
  const records = state.viscosityRecords;
  const tableBody = main.querySelector("[data-viscosity-table-body]");
  if (tableBody) tableBody.innerHTML = renderViscosityTableRows();

  const resultContainer = main.querySelector("[data-viscosity-result]");
  if (resultContainer) {
    resultContainer.innerHTML = renderViscosityResultCard(records[records.length - 1]);
  }
  const regressionSummary = main.querySelector("[data-regression-summary]");
  if (regressionSummary) regressionSummary.innerHTML = renderRegressionSummary();
  main.querySelectorAll('[data-action="reset-viscosity-records"], [data-action="export-viscosity-xlsx"]')
    .forEach((button) => {
      button.disabled = records.length === 0;
    });
  updateViscosityFinishAvailability();
  setupViscosityCharts();
}

function refreshElasticityOutputs() {
  const records = state.elasticityRecords;
  const tableBody = main.querySelector("[data-elasticity-table-body]");
  if (tableBody) tableBody.innerHTML = renderElasticityTableRows();

  const resultContainer = main.querySelector("[data-elasticity-result]");
  if (resultContainer) {
    resultContainer.innerHTML = renderElasticityResultCard(records[records.length - 1]);
  }

  main.querySelectorAll('[data-action="reset-elasticity-records"], [data-action="export-elasticity-xlsx"]')
    .forEach((button) => {
      button.disabled = records.length === 0;
    });
  updateElasticityFinishAvailability();
  setupElasticityCharts();
}

function updateViscosityFinishAvailability() {
  const finishButton = main.querySelector('[data-action="finish-viscosity-experiment"]');
  if (finishButton) {
    const canFinish = state.viscosityRecords.length > 0 && state.viscosityTheoryPaS !== null;
    finishButton.disabled = !canFinish;
    const finishHint = main.querySelector(".viscosity-finish-actions p");
    if (finishHint) finishHint.hidden = canFinish;
  }
}

function viscosityTrend(records) {
  if (records.length < 3) return null;
  return linearRegression(records.slice(0, 3).map((record, index) => ({
    x: index,
    y: record.viscosityPaS
  })));
}

function viscosityDeviationPercent(actual, expected) {
  const deviationPercent = Math.abs(actual - expected) / expected * 100;
  return deviationPercent < 1e-10 ? 0 : Number(deviationPercent.toPrecision(10));
}

function analyzeViscosityExperiment(records, theoreticalPaS) {
  if (!records.length || !Number.isFinite(theoreticalPaS) || theoreticalPaS <= 0) {
    return { quality: null, averageViscosity: null, errorPercent: null };
  }

  const averageViscosity = records.reduce((total, record) => total + record.viscosityPaS, 0) / records.length;
  const errorPercent = viscosityDeviationPercent(averageViscosity, theoreticalPaS);
  const quality = errorPercent < 5
    ? "good"
    : errorPercent <= 10
      ? "fair"
      : "poor";
  return { quality, averageViscosity, errorPercent };
}

function analyzeElasticityExperiment(records, theoreticalPa) {
  if (!records.length || !Number.isFinite(theoreticalPa) || theoreticalPa <= 0) {
    return { quality: null, averageModulus: null, errorPercent: null };
  }

  const averageModulus = records.reduce((total, record) => total + record.elasticModulusPa, 0) / records.length;
  const errorPercent = viscosityDeviationPercent(averageModulus, theoreticalPa);
  const quality = errorPercent < 5
    ? "good"
    : errorPercent <= 10
      ? "fair"
      : "poor";
  return { quality, averageModulus, errorPercent };
}

function getViscosityAnomalyDeviation(record) {
  const comparableRecords = state.viscosityRecords.filter((savedRecord) =>
    savedRecord.fluidDensityKgM3 === record.fluidDensityKgM3
    && savedRecord.temperatureC === record.temperatureC
    && savedRecord.ballDensityKgM3 === record.ballDensityKgM3
    && savedRecord.gravityMPerS2 === record.gravityMPerS2
  );
  if (comparableRecords.length < 3) return null;

  const trend = viscosityTrend(comparableRecords);
  const expectedViscosity = trend
    ? trend.slope * (comparableRecords.length) + trend.intercept
    : comparableRecords[comparableRecords.length - 1].viscosityPaS;
  if (!Number.isFinite(expectedViscosity) || expectedViscosity <= 0) return null;
  return viscosityDeviationPercent(record.viscosityPaS, expectedViscosity);
}

function commitViscosityRecord(form, record, message) {
  state.viscosityRecords.push(record);
  state.viscositySessionHasNewData = true;
  saveState();
  refreshViscosityOutputs();
  showViscosityFeedback(form, message, "is-success");
}

function showViscosityAnomalyDialog(form, record, deviationPercent) {
  if (pendingViscositySubmission) return;
  pendingViscositySubmission = { form, record };
  const dialog = document.createElement("dialog");
  dialog.className = "viscosity-anomaly-dialog";
  dialog.setAttribute("aria-labelledby", "viscosity-anomaly-title");
  dialog.setAttribute("aria-describedby", "viscosity-anomaly-description");
  dialog.innerHTML = `
    <h2 id="viscosity-anomaly-title">Periksa Data Pengukuran</h2>
    <p id="viscosity-anomaly-description">
      Hasil pengambilan data Anda error sebesar ${formatMeasurement(deviationPercent)}% dari prediksi pola data sebelumnya. Apakah mau mengambil ulang data?
    </p>
    <p class="anomaly-deviation">
      Batas toleransi error: 10%.
    </p>
    <p class="anomaly-trend-note">
      Tiga percobaan pertama pada kondisi yang sama menjadi acuan tetap. Pemeriksaan dimulai pada percobaan ke-4.
    </p>
    <div class="anomaly-dialog-actions">
      <button class="primary-button" type="button" data-action="redo-anomalous-viscosity">Iya</button>
      <button class="secondary-button" type="button" data-action="accept-anomalous-viscosity">Tidak</button>
    </div>`;
  dialog.addEventListener("cancel", (event) => event.preventDefault());
  document.body.append(dialog);
  dialog.showModal();
  dialog.querySelector('[data-action="redo-anomalous-viscosity"]').focus();
}

function saveViscosityMeasurement(form) {
  const warnings = viscosityWarnings(form);
  if (warnings.length) {
    updateViscosityFeedback(form);
    return;
  }

  const fluidDensityKgM3 = densityInSI(form, "fluid");
  const ballDensityKgM3 = densityInSI(form, "ball");
  const ballDiameterMm = viscosityFormNumber(form, "ballDiameterMm");
  const tubeDiameterCm = viscosityFormNumber(form, "tubeDiameterCm");
  const distanceCm = viscosityFormNumber(form, "distanceCm");
  const fallTimeS = viscosityFormNumber(form, "fallTimeS");
  const temperatureC = viscosityFormNumber(form, "temperatureC");
  const gravityMPerS2 = viscosityFormNumber(form, "gravityMPerS2");
  if ([fluidDensityKgM3, ballDensityKgM3, ballDiameterMm, tubeDiameterCm, distanceCm, fallTimeS, temperatureC, gravityMPerS2]
    .some((value) => value === null)) {
    showViscosityFeedback(form, "Lengkapi semua nilai pengukuran dengan angka yang valid.", "is-warning");
    return;
  }
  if ([fluidDensityKgM3, ballDensityKgM3, ballDiameterMm, tubeDiameterCm, distanceCm, fallTimeS, gravityMPerS2]
    .some((value) => value <= 0)) {
    showViscosityFeedback(form, "Rapat massa, diameter, jarak, waktu, dan gravitasi harus lebih besar dari 0.", "is-warning");
    return;
  }

  const ballDiameterM = ballDiameterMm / 1000;
  const tubeDiameterM = tubeDiameterCm / 100;
  const distanceM = distanceCm / 100;
  const radiusM = ballDiameterM / 2;
  const radiusSquaredM2 = radiusM ** 2;
  const terminalVelocityMPerS = distanceM / fallTimeS;
  const numerator = 2 * radiusSquaredM2 * gravityMPerS2 * (ballDensityKgM3 - fluidDensityKgM3);
  const viscosityPaS = numerator / (9 * terminalVelocityMPerS);
  const wallCorrection = form.elements.namedItem("wallCorrection").checked;
  const correctedViscosityPaS = wallCorrection
    ? numerator / (9 * terminalVelocityMPerS * (1 + 2.4 * (ballDiameterM / tubeDiameterM)))
    : null;
  const calculatedValues = [
    radiusM,
    radiusSquaredM2,
    terminalVelocityMPerS,
    viscosityPaS,
    correctedViscosityPaS
  ].filter((value) => value !== null);
  if (!calculatedValues.every(Number.isFinite)) {
    showViscosityFeedback(form, "Hasil perhitungan berada di luar rentang angka yang dapat diproses.", "is-warning");
    return;
  }
  const fluidPreset = FLUID_PRESETS.find((preset) => preset.value === form.elements.namedItem("fluidType").value);
  const ballPreset = BALL_PRESETS.find((preset) => preset.value === form.elements.namedItem("ballMaterial").value);

  const record = {
    materialId: 1,
    fluidLabel: fluidPreset ? fluidPreset.label : "Isi Manual",
    fluidDensityKgM3,
    temperatureC,
    ballLabel: ballPreset ? ballPreset.label : "Isi Manual",
    ballDensityKgM3,
    ballDiameterMm,
    tubeDiameterCm,
    distanceCm,
    fallTimeS,
    gravityMPerS2,
    wallCorrection,
    radiusM,
    radiusSquaredM2,
    terminalVelocityMPerS,
    viscosityPaS,
    correctedViscosityPaS
  };
  const anomalyDeviation = getViscosityAnomalyDeviation(record);
  if (anomalyDeviation !== null && anomalyDeviation > 10) {
    showViscosityAnomalyDialog(form, record, anomalyDeviation);
    return;
  }

  commitViscosityRecord(form, record, "Perhitungan berhasil disimpan ke tabel.");
}

function inferElasticityLoadPhase(massKg) {
  const previousRecord = state.elasticityRecords[state.elasticityRecords.length - 1];
  if (!previousRecord || massKg > previousRecord.massKg) return "loading";
  if (massKg < previousRecord.massKg) return "unloading";
  return previousRecord.loadPhase === "unloading" ? "unloading" : "loading";
}

function saveElasticityMeasurement(form) {
  const warnings = elasticityWarnings(form);
  if (warnings.length) {
    updateElasticityFeedback(form);
    return;
  }

  const spanLengthM = elasticityFormNumber(form, "spanLengthM");
  const widthM = elasticityFormNumber(form, "widthM");
  const thicknessM = elasticityFormNumber(form, "thicknessM");
  const mirrorDistanceM = elasticityFormNumber(form, "mirrorDistanceM");
  const leverArmM = elasticityFormNumber(form, "leverArmM");
  const gravityMPerS2 = elasticityFormNumber(form, "gravityMPerS2");
  const massKg = elasticityFormNumber(form, "massKg");
  const initialScaleM = elasticityFormNumber(form, "initialScaleM");
  const finalScaleM = elasticityFormNumber(form, "finalScaleM");
  const inputValues = [
    spanLengthM, widthM, thicknessM, mirrorDistanceM, leverArmM,
    gravityMPerS2, massKg, initialScaleM, finalScaleM
  ];
  if (inputValues.some((value) => value === null)) {
    showElasticityFeedback(form, "Lengkapi semua variabel dengan angka yang valid.", "is-warning");
    return;
  }
  if ([spanLengthM, widthM, thicknessM, mirrorDistanceM, leverArmM, gravityMPerS2, massKg]
    .some((value) => value <= 0)) {
    showElasticityFeedback(form, "L, b, d, D, r, g, dan m harus lebih besar dari 0.", "is-warning");
    return;
  }

  const weightN = massKg * gravityMPerS2;
  const scaleShiftM = Math.abs(finalScaleM - initialScaleM);
  if (scaleShiftM === 0) {
    showElasticityFeedback(form, "S₀ dan S₁ harus berbeda agar ΔS tidak bernilai 0.", "is-warning");
    return;
  }
  const deflectionM = leverArmM * scaleShiftM / (2 * mirrorDistanceM);
  const elasticModulusPa = weightN * spanLengthM ** 3
    / (4 * widthM * thicknessM ** 3 * deflectionM);
  if (![weightN, scaleShiftM, deflectionM, elasticModulusPa].every(Number.isFinite)
    || deflectionM <= 0 || elasticModulusPa <= 0) {
    showElasticityFeedback(form, "Hasil perhitungan berada di luar rentang angka yang dapat diproses.", "is-warning");
    return;
  }

  state.elasticityRecords.push({
    materialId: 2,
    spanLengthM,
    widthM,
    thicknessM,
    mirrorDistanceM,
    leverArmM,
    gravityMPerS2,
    massKg,
    initialScaleM,
    finalScaleM,
    loadPhase: inferElasticityLoadPhase(massKg),
    weightN,
    scaleShiftM,
    deflectionM,
    elasticModulusPa
  });
  state.elasticitySessionHasNewData = true;
  saveState();
  refreshElasticityOutputs();
  showElasticityFeedback(form, "Perhitungan berhasil disimpan ke tabel.", "is-success");
}

function diffractionFormNumber(form, name) {
  const control = form.elements.namedItem(name);
  if (!control || control.value.trim() === "") return null;
  const value = Number(control.value.trim().replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function diffractionWarnings(form) {
  const warnings = [];
  let invalidPrecision = false;
  form.querySelectorAll("[data-diffraction-number]").forEach((input) => {
    const rawValue = input.value.trim();
    let error = measurementDecimalPlacesError(rawValue);
    const value = rawValue && !error ? Number(rawValue.replace(",", ".")) : null;
    if (rawValue && error) invalidPrecision = true;
    if (!error && value !== null && value <= 0) {
      error = "Nilai harus lebih besar dari 0.";
    }
    input.setCustomValidity(error);
  });

  const innerDiameterMm = diffractionFormNumber(form, "innerDiameterMm");
  const outerDiameterMm = diffractionFormNumber(form, "outerDiameterMm");
  if (innerDiameterMm !== null && outerDiameterMm !== null && outerDiameterMm <= innerDiameterMm) {
    warnings.push("Diameter cincin luar (D₂) harus lebih besar daripada diameter cincin dalam (D₁).");
    form.elements.namedItem("outerDiameterMm").setCustomValidity(
      "Diameter cincin luar harus lebih besar daripada diameter cincin dalam."
    );
  }
  if (invalidPrecision) {
    warnings.push("Gunakan bilangan bulat atau maksimal 2 angka di belakang koma.");
  }
  return warnings;
}

function updateDiffractionFeedback(form) {
  const feedback = form.querySelector("[data-diffraction-feedback]");
  const warnings = diffractionWarnings(form);
  feedback.textContent = warnings.join(" ");
  feedback.hidden = warnings.length === 0;
  feedback.classList.toggle("is-warning", warnings.length > 0);
  feedback.classList.remove("is-success");
}

function showDiffractionFeedback(form, message, className) {
  const feedback = form.querySelector("[data-diffraction-feedback]");
  feedback.textContent = message;
  feedback.hidden = false;
  feedback.classList.toggle("is-warning", className === "is-warning");
  feedback.classList.toggle("is-success", className === "is-success");
}

function calculateDiffractionRecord(tubeLengthMm, acceleratingVoltageKV, innerDiameterMm, outerDiameterMm) {
  const acceleratingVoltageV = acceleratingVoltageKV * 1000;
  const deBroglieWavelengthNm = PLANCK_CONSTANT_J_S
    / Math.sqrt(2 * ELECTRON_MASS_KG * ELECTRON_CHARGE_C * acceleratingVoltageV) * 1e9;
  const ringAngleDeg = (diameterMm) => (
    Math.atan(diameterMm / (2 * tubeLengthMm)) / 2 * 180 / Math.PI
  );
  const thetaInnerDeg = ringAngleDeg(innerDiameterMm);
  const thetaOuterDeg = ringAngleDeg(outerDiameterMm);
  const latticeSpacingInnerNm = deBroglieWavelengthNm / (2 * Math.sin(thetaInnerDeg * Math.PI / 180));
  const latticeSpacingOuterNm = deBroglieWavelengthNm / (2 * Math.sin(thetaOuterDeg * Math.PI / 180));
  const inverseSqrtVoltageVMinusHalf = 1 / Math.sqrt(acceleratingVoltageV);
  const values = [
    acceleratingVoltageV,
    deBroglieWavelengthNm,
    thetaInnerDeg,
    thetaOuterDeg,
    latticeSpacingInnerNm,
    latticeSpacingOuterNm,
    inverseSqrtVoltageVMinusHalf
  ];
  if (!values.every((value) => Number.isFinite(value) && value > 0)) return null;
  return {
    materialId: 4,
    tubeLengthMm,
    acceleratingVoltageKV,
    acceleratingVoltageV,
    innerDiameterMm,
    outerDiameterMm,
    deBroglieWavelengthNm,
    thetaInnerDeg,
    thetaOuterDeg,
    latticeSpacingInnerNm,
    latticeSpacingOuterNm,
    inverseSqrtVoltageVMinusHalf
  };
}

function refreshDiffractionOutputs() {
  const tableBody = main.querySelector("[data-diffraction-table-body]");
  if (tableBody) tableBody.innerHTML = renderDiffractionTableRows();
  const results = main.querySelector("[data-diffraction-results]");
  if (results) results.innerHTML = renderDiffractionAnalysis(
    electronDiffractionAnalysis(state.diffractionRecords)
  );
  const regressionSummary = main.querySelector("[data-diffraction-regression-summary]");
  if (regressionSummary) {
    regressionSummary.textContent = electronDiffractionAnalysis(state.diffractionRecords).regressionSummary;
  }
  const hasRecords = state.diffractionRecords.length > 0;
  main.querySelectorAll('[data-action="reset-diffraction-records"], [data-action="export-diffraction-xlsx"]')
    .forEach((button) => {
      button.disabled = !hasRecords;
    });
  const finishButton = main.querySelector('[data-action="finish-diffraction-experiment"]');
  const analysis = electronDiffractionAnalysis(state.diffractionRecords);
  const hasRegression = Boolean(analysis.innerRegression && analysis.outerRegression);
  if (finishButton) {
    finishButton.disabled = !hasRecords || !hasRegression || !state.diffractionSessionHasNewData;
  }
  const finishStatus = main.querySelector("[data-diffraction-finish-status]");
  if (finishStatus && hasRecords && !hasRegression) {
    finishStatus.textContent = "Tambahkan data pada minimal dua tegangan berbeda agar regresi dan ringkasan eksperimen dapat dihitung.";
  } else if (finishStatus && !state.diffractionSessionHasNewData && hasRecords) {
    finishStatus.textContent = "Sesi sebelumnya sudah selesai. Tambahkan data baru untuk mencatat sesi berikutnya.";
  } else if (finishStatus && hasRecords) {
    finishStatus.textContent = "Data siap dianalisis. Tekan Selesai untuk melihat ringkasan eksperimen.";
  } else if (finishStatus) {
    finishStatus.textContent = "Tambahkan data pengukuran untuk memulai analisis.";
  }
  setupDiffractionChart();
}

function saveDiffractionMeasurement(form) {
  const warnings = diffractionWarnings(form);
  if (warnings.length) {
    updateDiffractionFeedback(form);
    return;
  }

  const tubeLengthMm = diffractionFormNumber(form, "tubeLengthMm");
  const acceleratingVoltageKV = diffractionFormNumber(form, "acceleratingVoltageKV");
  const innerDiameterMm = diffractionFormNumber(form, "innerDiameterMm");
  const outerDiameterMm = diffractionFormNumber(form, "outerDiameterMm");
  if ([tubeLengthMm, acceleratingVoltageKV, innerDiameterMm, outerDiameterMm].some((value) => value === null)) {
    showDiffractionFeedback(form, "Lengkapi L, V, D₁, dan D₂ dengan angka yang valid.", "is-warning");
    return;
  }

  const record = calculateDiffractionRecord(
    tubeLengthMm,
    acceleratingVoltageKV,
    innerDiameterMm,
    outerDiameterMm
  );
  if (!record) {
    showDiffractionFeedback(form, "Hasil perhitungan berada di luar rentang angka yang dapat diproses.", "is-warning");
    return;
  }

  state.diffractionTubeLengthMm = tubeLengthMm;
  state.diffractionRecords.push(record);
  state.diffractionSessionHasNewData = true;
  saveState();
  form.elements.namedItem("acceleratingVoltageKV").value = "";
  form.elements.namedItem("innerDiameterMm").value = "";
  form.elements.namedItem("outerDiameterMm").value = "";
  updateDiffractionFeedback(form);
  refreshDiffractionOutputs();
  showDiffractionFeedback(form, "Perhitungan berhasil ditambahkan ke tabel dan analisis.", "is-success");
}

function pendulumFormNumber(form, name) {
  const control = form.elements.namedItem(name);
  if (!control || control.value.trim() === "") return null;
  const value = Number(control.value.replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function updatePendulumModeGuidance(form) {
  const mode = form.elements.namedItem("variationMode").value;
  const guidance = form.querySelector("[data-pendulum-mode-guidance]");
  const massInput = form.elements.namedItem("massValue");
  const angleInput = form.elements.namedItem("initialAngleDeg");
  const labelMass = form.querySelector('label[for="pendulum-mass"] span');
  const labelAngle = form.querySelector('label[for="pendulum-angle"] span');
  if (mode === "mass") {
    guidance.textContent = "Mode variasi massa: ubah massa beban; pertahankan L dan θ tetap. Isi satu sampai tiga waktu untuk n ayunan. Panjang dan massa dikonversi ke SI saat dihitung.";
    labelMass.textContent = "Massa beban (variabel)";
    labelAngle.textContent = "Sudut simpangan awal θ (dikontrol)";
  } else if (mode === "angle") {
    guidance.textContent = "Mode variasi sudut: ubah θ; pertahankan L dan massa tetap. Bandingkan periode pada sudut <15° dan ≥15°. Isi satu sampai tiga waktu untuk n ayunan.";
    labelMass.textContent = "Massa beban (dikontrol)";
    labelAngle.textContent = "Sudut simpangan awal θ (variabel)";
  } else {
    guidance.textContent = "Mode variasi panjang: ubah L, jaga parameter lain tetap. Isi satu sampai tiga waktu pengukuran; panjang dikonversi ke meter dan massa ke kilogram.";
    labelMass.textContent = "Massa beban (opsional)";
    labelAngle.textContent = "Sudut simpangan awal (opsional)";
  }
  massInput.setAttribute("aria-required", String(mode !== "length"));
  angleInput.setAttribute("aria-required", String(mode !== "length"));
}

function pendulumWarnings(form) {
  const warnings = [];
  let invalidPrecision = false;
  form.querySelectorAll("[data-pendulum-number]").forEach((input) => {
    const error = measurementDecimalPlacesError(input.value);
    input.setCustomValidity(error);
    if (input.value.trim() && error) invalidPrecision = true;
  });
  const mode = form.elements.namedItem("variationMode").value;
  const oscillationCount = pendulumFormNumber(form, "oscillationCount");
  const referenceGravity = pendulumFormNumber(form, "referenceGravityMPerS2");
  const length = pendulumFormNumber(form, "lengthValue");
  const mass = pendulumFormNumber(form, "massValue");
  const angle = pendulumFormNumber(form, "initialAngleDeg");
  const times = [1, 2, 3]
    .map((repeat) => pendulumFormNumber(form, `time${repeat}S`))
    .filter((value) => value !== null);

  if (!["length", "mass", "angle"].includes(mode)) warnings.push("Pilih mode variasi yang tersedia.");
  if (oscillationCount === null || !Number.isInteger(oscillationCount) || oscillationCount <= 0) {
    warnings.push("Jumlah ayunan harus berupa bilangan bulat lebih besar dari 0.");
  }
  if (referenceGravity === null || referenceGravity <= 0) {
    warnings.push("Gravitasi referensi harus lebih besar dari 0 m/s².");
  }
  if (length === null || length <= 0) warnings.push("Panjang tali harus lebih besar dari 0.");
  if (mode !== "length" && (mass === null || mass <= 0)) {
    warnings.push("Isi massa beban yang positif untuk mode uji massa atau sudut.");
  } else if (mass !== null && mass <= 0) {
    warnings.push("Massa beban harus lebih besar dari 0.");
  }
  if (mode !== "length" && (angle === null || angle <= 0 || angle > 90)) {
    warnings.push("Isi sudut simpangan antara 0° dan 90° untuk mode uji massa atau sudut.");
  } else if (angle !== null && (angle <= 0 || angle > 90)) {
    warnings.push("Sudut simpangan harus lebih besar dari 0° dan tidak melebihi 90°.");
  }
  if (!times.length) warnings.push("Isi sedikitnya satu waktu pengukuran t1, t2, atau t3.");
  if (times.some((value) => value <= 0)) warnings.push("Setiap waktu pengukuran harus lebih besar dari 0 s.");
  if (invalidPrecision) warnings.push("Gunakan bilangan bulat atau maksimal 2 angka di belakang koma.");
  return warnings;
}

function updatePendulumFeedback(form) {
  updatePendulumModeGuidance(form);
  const feedback = form.querySelector("[data-pendulum-feedback]");
  const warnings = pendulumWarnings(form);
  feedback.textContent = warnings.join(" ");
  feedback.hidden = warnings.length === 0;
  feedback.classList.toggle("is-warning", warnings.length > 0);
  feedback.classList.remove("is-success");
}

function calculatePendulumRecord({
  variationMode,
  oscillationCount,
  referenceGravityMPerS2,
  lengthM,
  massKg,
  initialAngleDeg,
  timesS
}) {
  const averageTimeS = pendulumMean(timesS);
  const periodS = averageTimeS / oscillationCount;
  const periodSquaredS2 = periodS ** 2;
  const experimentalGravityMPerS2 = 4 * Math.PI ** 2 * lengthM / periodSquaredS2;
  const values = [
    averageTimeS,
    periodS,
    periodSquaredS2,
    experimentalGravityMPerS2
  ];
  if (!values.every((value) => Number.isFinite(value) && value > 0)) return null;
  return {
    materialId: 3,
    variationMode,
    oscillationCount,
    referenceGravityMPerS2,
    lengthM,
    massKg,
    initialAngleDeg,
    timesS,
    averageTimeS,
    periodS,
    periodSquaredS2,
    experimentalGravityMPerS2
  };
}

function refreshPendulumOutputs() {
  const tableBody = main.querySelector("[data-pendulum-table-body]");
  if (tableBody) tableBody.innerHTML = renderPendulumTableRows();
  const analysis = analyzePendulumExperiment(state.pendulumRecords);
  const analysisContainer = main.querySelector("[data-pendulum-analysis]");
  if (analysisContainer) analysisContainer.innerHTML = renderPendulumAnalysis(analysis);
  const regressionSummary = main.querySelector("[data-pendulum-regression-summary]");
  if (regressionSummary) regressionSummary.textContent = analysis.regressionSummary;
  const hasRecords = state.pendulumRecords.length > 0;
  main.querySelectorAll('[data-action="reset-pendulum-records"], [data-action="export-pendulum-xlsx"]')
    .forEach((button) => {
      button.disabled = !hasRecords;
    });
  const finishButton = main.querySelector('[data-action="finish-pendulum-experiment"]');
  if (finishButton) finishButton.disabled = !analysis.quality || !state.pendulumSessionHasNewData;
  const finishStatus = main.querySelector("[data-pendulum-finish-status]");
  if (finishStatus && !analysis.quality) {
    finishStatus.textContent = hasRecords
      ? "Tambahkan sedikitnya dua data mode panjang dengan L berbeda agar slope dan g dari grafik dapat dihitung."
      : "Tambahkan data pengukuran untuk memulai analisis.";
  } else if (finishStatus && !state.pendulumSessionHasNewData) {
    finishStatus.textContent = "Sesi sebelumnya sudah selesai. Tambahkan data baru untuk mencatat sesi berikutnya.";
  } else if (finishStatus) {
    finishStatus.textContent = "Data siap dianalisis. Tekan Selesai untuk melihat ringkasan eksperimen.";
  }
  setupPendulumCharts();
}

function savePendulumMeasurement(form) {
  const warnings = pendulumWarnings(form);
  if (warnings.length) {
    updatePendulumFeedback(form);
    return;
  }

  const variationMode = form.elements.namedItem("variationMode").value;
  const oscillationCount = pendulumFormNumber(form, "oscillationCount");
  const referenceGravityMPerS2 = pendulumFormNumber(form, "referenceGravityMPerS2");
  const lengthValue = pendulumFormNumber(form, "lengthValue");
  const lengthM = form.elements.namedItem("lengthUnit").value === "cm"
    ? lengthValue / 100
    : lengthValue;
  const massValue = pendulumFormNumber(form, "massValue");
  const massKg = massValue === null
    ? null
    : form.elements.namedItem("massUnit").value === "g"
      ? massValue / 1000
      : massValue;
  const initialAngleDeg = pendulumFormNumber(form, "initialAngleDeg");
  const timesS = [1, 2, 3]
    .map((repeat) => pendulumFormNumber(form, `time${repeat}S`))
    .filter((value) => value !== null);
  const record = calculatePendulumRecord({
    variationMode,
    oscillationCount,
    referenceGravityMPerS2,
    lengthM,
    massKg,
    initialAngleDeg,
    timesS
  });
  if (!record) {
    const feedback = form.querySelector("[data-pendulum-feedback]");
    feedback.textContent = "Hasil perhitungan berada di luar rentang angka yang dapat diproses.";
    feedback.hidden = false;
    feedback.classList.add("is-warning");
    return;
  }

  state.pendulumVariationMode = variationMode;
  state.pendulumOscillationCount = oscillationCount;
  state.pendulumGravityReferenceMPerS2 = referenceGravityMPerS2;
  state.pendulumRecords.push(record);
  state.pendulumSessionHasNewData = true;
  saveState();
  [1, 2, 3].forEach((repeat) => {
    form.elements.namedItem(`time${repeat}S`).value = "";
  });
  refreshPendulumOutputs();
  const feedback = form.querySelector("[data-pendulum-feedback]");
  feedback.textContent = "Perhitungan berhasil ditambahkan ke tabel dan grafik.";
  feedback.hidden = false;
  feedback.classList.remove("is-warning");
  feedback.classList.add("is-success");
}

/* =========================================================
   6. NAVIGASI DAN RENDER
   ========================================================= */
const tabs = [
  { id: "home", screen: "home", icon: `<svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9M9 21v-7h6v7"/></svg>`, label: "Beranda" },
  { id: "materials", screen: "materials", icon: `<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 3v7l3-2 3 2V3"/></svg>`, label: "Toolkit" },
  { id: "quiz", screen: "quiz", icon: `<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M8 12l1.5 1.5L12 11M13 13h3M8 17l1.5 1.5L12 16M13 17h3"/></svg>`, label: "Kuis" },
  { id: "rank", screen: "rank", icon: `<svg viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v2a4 4 0 0 0 4 4M16 6h3v2a4 4 0 0 1-4 4M12 13v5M8 21h8M10 18h4"/></svg>`, label: "Peringkat" },
  { id: "profile", icon: `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`, label: "Profil" }
];

function renderNavigation() {
  const visible = state.screen !== "welcome" && state.screen !== "lesson" && state.screen !== "data";
  nav.hidden = !visible;
  document.querySelector("#app").classList.toggle("nav-hidden", !visible);
  document.querySelector("#app").classList.toggle("toolkit-active", state.screen === "materials");
  if (!visible) return;
  nav.innerHTML = tabs.map((tab) => `
    <button class="nav-item ${state.activeTab === tab.id ? "is-active" : ""}"
      type="button" data-action="tab" data-tab="${tab.id}" aria-current="${state.activeTab === tab.id ? "page" : "false"}">
      <span class="nav-icon" aria-hidden="true">${tab.icon}</span>
      <span class="nav-label">${tab.label}</span>
    </button>`).join("");
}

function openProfilePage() {
  state.activeTab = "profile";
  state.screen = "profile";
  state.avatarPickerOpen = false;
  state.profileEditingName = false;
  state.settingsNotice = "";
  render(true);
}

function render(resetScroll = false) {
  applyTheme();
  if (state.screen === "welcome") main.innerHTML = renderWelcome();
  else if (state.screen === "profile") main.innerHTML = renderProfile();
  else if (state.screen === "lesson") main.innerHTML = renderLesson();
  else if (state.screen === "data") main.innerHTML = renderDataCapture();
  else if (state.screen === "data-summary") main.innerHTML = renderExperimentSummary();
  else if (state.screen === "elasticity-summary") main.innerHTML = renderElasticitySummary();
  else if (state.screen === "pendulum-summary") main.innerHTML = renderPendulumSummary();
  else if (state.screen === "diffraction-summary") main.innerHTML = renderDiffractionSummary();
  else if (state.screen === "materials") main.innerHTML = renderToolkit();
  else if (state.screen === "library") main.innerHTML = renderMaterialLibrary();
  else if (state.screen === "quiz") main.innerHTML = renderQuiz();
  else if (state.screen === "rank") main.innerHTML = renderRanking();
  else main.innerHTML = renderHome();
  renderNavigation();
  setupLessonPageViewer();
  setupModuleCarousel();
  if (state.screen === "materials" && state.toolkitTab === "calculator") {
    updateAllLabCalculators();
  }
  if (state.screen === "data") {
    const form = main.querySelector('[data-form="viscosity-data"]');
    if (form) updateViscosityFeedback(form);
    const elasticityForm = main.querySelector('[data-form="elasticity-data"]');
    if (elasticityForm) updateElasticityFeedback(elasticityForm);
    const diffractionForm = main.querySelector('[data-form="diffraction-data"]');
    if (diffractionForm) updateDiffractionFeedback(diffractionForm);
    const pendulumForm = main.querySelector('[data-form="pendulum-data"]');
    if (pendulumForm) updatePendulumModeGuidance(pendulumForm);
    const elasticityTheoryInput = main.querySelector("[data-elasticity-theory]");
    if (elasticityTheoryInput) updateElasticityTheoryInput(elasticityTheoryInput);
    const theoryInput = main.querySelector("[data-viscosity-theory]");
    if (theoryInput) updateViscosityTheoryInput(theoryInput);
    updateViscosityFinishAvailability();
    updateElasticityFinishAvailability();
  }

  if (resetScroll) {
    scrollResetPending = true;
    main.scrollTop = 0;
    requestAnimationFrame(() => {
      main.scrollTop = 0;
      scrollResetPending = false;
      updateWelcomeHeader();
      updateHomeHeader();
      updateLessonHeader();
      updateLibraryHeader();
      updateToolkitHeader();
      setupScrollReveal();
      setupViscosityCharts();
      setupElasticityCharts();
      setupDiffractionChart();
      setupPendulumCharts();
    });
    return;
  }
  updateWelcomeHeader();
  updateHomeHeader();
  updateLessonHeader();
  updateLibraryHeader();
  updateToolkitHeader();
  setupScrollReveal();
  setupViscosityCharts();
  setupElasticityCharts();
  setupDiffractionChart();
  setupPendulumCharts();
}

function setupModuleCarousel() {
  const track = main.querySelector("[data-module-carousel]");
  if (!track) return;

  const cards = Array.from(track.querySelectorAll(".module-card"));
  const cycleSize = MATERIALS.length;
  let dragState = null;
  let suppressClickUntil = 0;
  const cycleDistance = cards[cycleSize].offsetLeft - cards[0].offsetLeft;
  const updateActiveCard = () => {
    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    let activeIndex = 0;
    let nearestDistance = Infinity;

    cards.forEach((card, index) => {
      const bounds = card.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - trackCenter);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        activeIndex = index;
      }
    });

    if (activeIndex < cycleSize) {
      activeIndex += cycleSize;
      track.scrollLeft += cycleDistance;
      if (dragState) dragState.startScrollLeft += cycleDistance;
    } else if (activeIndex >= cycleSize * 2) {
      activeIndex -= cycleSize;
      track.scrollLeft -= cycleDistance;
      if (dragState) dragState.startScrollLeft -= cycleDistance;
    }

    cards.forEach((card, index) => {
      const isActive = index === activeIndex;
      card.classList.toggle("is-active", isActive);
      if (isActive) card.setAttribute("aria-current", "true");
      else card.removeAttribute("aria-current");
    });
  };
  let updateFrame = 0;
  track.addEventListener("scroll", () => {
    if (updateFrame) cancelAnimationFrame(updateFrame);
    updateFrame = requestAnimationFrame(updateActiveCard);
  }, { passive: true });
  track.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startScrollLeft: track.scrollLeft,
      moved: false
    };
    const card = event.target instanceof Element ? event.target.closest(".module-card") : null;
    (card || track).setPointerCapture(event.pointerId);
  });
  track.addEventListener("pointermove", (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - dragState.startX;
    const deltaY = event.clientY - dragState.startY;
    if (!dragState.moved && Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY)) {
      dragState.moved = true;
      track.classList.add("is-dragging");
    }
    if (dragState.moved) {
      event.preventDefault();
      track.scrollLeft = dragState.startScrollLeft - deltaX;
    }
  });
  const endDrag = (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) return;
    if (dragState.moved) suppressClickUntil = performance.now() + 100;
    dragState = null;
    track.classList.remove("is-dragging");
  };
  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("lostpointercapture", endDrag);
  track.addEventListener("click", (event) => {
    if (performance.now() > suppressClickUntil) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickUntil = 0;
  }, true);

  const firstMiddleCard = cards[cycleSize];
  const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
  const firstMiddleCardCenter = firstMiddleCard.getBoundingClientRect().left + firstMiddleCard.offsetWidth / 2;
  track.scrollLeft += firstMiddleCardCenter - trackCenter;
  updateActiveCard();
}

function setupScrollReveal() {
  if (scrollRevealObserver) scrollRevealObserver.disconnect();
  if (!("IntersectionObserver" in window)) return;

  scrollRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    root: main,
    rootMargin: "0px 0px -32px 0px",
    threshold: 0.05
  });

  const viewportBottom = main.getBoundingClientRect().bottom;
  main.querySelectorAll(
    ".card, .material-row, .material-pill, .primary-button, .secondary-button, .section-heading"
  ).forEach((element) => {
    if (element.getBoundingClientRect().bottom <= viewportBottom) return;
    element.classList.add("scroll-reveal");
    scrollRevealObserver.observe(element);
  });
}

function setChartCanvasHeight(canvas, datasetCount) {
  const wideHeight = 320 + Math.max(0, datasetCount - 3) * 26;
  const narrowHeight = 272 + Math.max(0, datasetCount - 1) * 30;
  canvas.style.setProperty("--chart-height-wide", `${wideHeight}px`);
  canvas.style.setProperty("--chart-height-narrow", `${narrowHeight}px`);
}

function ensureChartDownloadButton(canvas, chart) {
  const container = canvas.closest(".viscosity-chart-container");
  if (!container || container.querySelector("[data-download-chart]")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "secondary-button chart-download-button";
  button.dataset.downloadChart = "";
  button.textContent = "Unduh grafik (PNG)";
  button.addEventListener("click", () => downloadChartPng(chart, canvas));
  container.append(button);
}

function downloadChartPng(chart, sourceCanvas) {
  const sourceRect = sourceCanvas.getBoundingClientRect();
  const exportScale = 2;
  const exportWidth = Math.max(320, Math.round((sourceRect.width || sourceCanvas.clientWidth || 600) * exportScale));
  const exportHeight = Math.max(240, Math.round((sourceRect.height || sourceCanvas.clientHeight || 320) * exportScale));
  const exportCanvas = document.createElement("canvas");
  exportCanvas.width = exportWidth;
  exportCanvas.height = exportHeight;
  const sourceConfig = chart.config._config || {
    type: chart.config.type,
    data: chart.data,
    options: chart.options
  };
  const datasets = (sourceConfig.data?.datasets || []).map((dataset) => ({
    ...dataset,
    tension: 0,
    data: Array.isArray(dataset.data) ? dataset.data.map((point) => ({ ...point })) : dataset.data
  }));
  const sourceOptions = sourceConfig.options || {};
  const sourcePlugins = sourceOptions.plugins || {};
  const sourceLegend = sourcePlugins.legend || {};
  const sourceScales = sourceOptions.scales || {};
  const exportScales = Object.fromEntries(
    Object.entries(sourceScales).map(([scaleName, scaleOptions]) => [
      scaleName,
      {
        ...(scaleOptions || {}),
        beginAtZero: false,
        grace: "5%",
        ticks: { ...(scaleOptions?.ticks || {}), color: "#333333" },
        title: { ...(scaleOptions?.title || {}), color: "#333333" },
        grid: { ...(scaleOptions?.grid || {}), color: "#d9d9d9" },
        border: { ...(scaleOptions?.border || {}), color: "#333333" }
      }
    ])
  );
  const exportConfig = {
    type: sourceConfig.type,
    data: { ...sourceConfig.data, datasets },
    options: {
      ...sourceOptions,
      plugins: {
        ...sourcePlugins,
        legend: {
          ...sourceLegend,
          labels: { ...(sourceLegend.labels || {}), color: "#333333" }
        }
      },
      scales: exportScales,
      responsive: false,
      maintainAspectRatio: false,
      animation: false
    },
    plugins: [{
      id: "laboraWhiteExportBackground",
      beforeDraw(exportChartInstance) {
        const context = exportChartInstance.ctx;
        context.save();
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, exportChartInstance.width, exportChartInstance.height);
        context.restore();
      }
    }]
  };
  let exportChart = null;
  try {
    exportChart = new window.Chart(exportCanvas, exportConfig);
    const whiteExportCanvas = document.createElement("canvas");
    whiteExportCanvas.width = exportCanvas.width;
    whiteExportCanvas.height = exportCanvas.height;
    const whiteContext = whiteExportCanvas.getContext("2d");
    whiteContext.fillStyle = "#ffffff";
    whiteContext.fillRect(0, 0, whiteExportCanvas.width, whiteExportCanvas.height);
    whiteContext.drawImage(exportCanvas, 0, 0);
    whiteExportCanvas.toBlob((blob) => {
      if (!blob) {
        console.error("Grafik gagal diekspor menjadi PNG.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const download = document.createElement("a");
      const chartName = sourceCanvas.getAttribute("aria-label") || "labora-grafik";
      const now = new Date();
      const exportedAt =
        `${String(now.getDate()).padStart(2, "0")}-` +
        `${String(now.getMonth() + 1).padStart(2, "0")}-` +
        `${now.getFullYear()}_` +
        `${String(now.getHours()).padStart(2, "0")}-` +
        `${String(now.getMinutes()).padStart(2, "0")}-` +
        `${String(now.getSeconds()).padStart(2, "0")}`;
      download.download = `${chartName.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "labora-grafik"}-${exportedAt}.png`;
      download.href = url;
      document.body.append(download);
      download.click();
      download.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      exportChart.destroy();
    }, "image/png");
  } catch (error) {
    if (exportChart) exportChart.destroy();
    console.error("Grafik gagal diekspor.", error);
  }
}

function setupViscosityCharts() {
  viscosityCharts.forEach((chart) => chart.destroy());
  viscosityCharts = [];
  const canvases = main.querySelectorAll("canvas[data-viscosity-chart]");
  if (!canvases.length) return;

  const records = state.viscosityRecords;
  const chartColors = getComputedStyle(document.documentElement);
  const colors = [
    chartColors.getPropertyValue("--chart-blue").trim() || "#1769AA",
    chartColors.getPropertyValue("--chart-teal").trim() || "#008C95",
    chartColors.getPropertyValue("--chart-orange").trim() || "#D96800",
    chartColors.getPropertyValue("--chart-purple").trim() || "#7954A1"
  ];
  const regressionColor = chartColors.getPropertyValue("--chart-regression").trim() || "#C62F5D";

  const sortChartPoints = (points) => [...points].sort((first, second) => first.x - second.x);

  canvases.forEach((canvas) => {
    const chartName = canvas.dataset.viscosityChart;
    const status = main.querySelector(`[data-chart-status="${chartName}"]`);
    if (!records.length) {
      status.textContent = "Grafik akan tampil setelah data percobaan disimpan.";
      status.hidden = false;
      canvas.hidden = true;
      return;
    }
    if (typeof window.Chart !== "function") {
      status.textContent = "Grafik tidak dapat dimuat karena Chart.js tidak tersedia. Tabel riwayat tetap dapat digunakan.";
      status.hidden = false;
      canvas.hidden = true;
      console.error("Chart.js tidak tersedia; grafik viskositas tidak dapat ditampilkan.");
      return;
    }

    let datasets = [];
    let xTitle = "";
    let yTitle = "";
    if (chartName === "distance-time") {
      xTitle = "Waktu jatuh, t (s)";
      yTitle = "Jarak tempuh, h (m)";
      const points = records.map((record) => ({
        x: record.fallTimeS,
        y: record.distanceCm / 100
      }));
      datasets = [{
        label: "Data percobaan",
        data: sortChartPoints(points),
        backgroundColor: colors[0],
        borderColor: colors[0],
        borderWidth: 2.5,
        pointRadius: 5,
        showLine: true,
        tension: 0
      }];
      const regression = linearRegression(points);
      if (regression) {
        datasets.push({
          label: "Regresi linear",
          data: [
            { x: regression.minX, y: regression.slope * regression.minX + regression.intercept },
            { x: regression.maxX, y: regression.slope * regression.maxX + regression.intercept }
          ],
          borderColor: regressionColor,
          backgroundColor: regressionColor,
          borderWidth: 2.5,
          borderDash: [7, 4],
          pointRadius: 0,
          showLine: true
        });
      }
    } else if (chartName === "velocity-radius") {
      xTitle = "Kuadrat jari-jari, r² (m²)";
      yTitle = "Kecepatan terminal, v (m/s)";
      viscosityRegressionGroups().forEach((group, index) => {
        const color = colors[index % colors.length];
        datasets.push({
          label: `Kondisi ${index + 1} · ${group.fluidLabel} / ${group.ballLabel}`,
          data: sortChartPoints(group.points),
          backgroundColor: color,
          borderColor: color,
          borderWidth: 2.5,
          pointRadius: 5,
          showLine: true,
          tension: 0
        });
        if (group.regression) {
          datasets.push({
            label: `Regresi kondisi ${index + 1}`,
            data: [
              { x: group.regression.minX, y: group.regression.slope * group.regression.minX + group.regression.intercept },
              { x: group.regression.maxX, y: group.regression.slope * group.regression.maxX + group.regression.intercept }
            ],
            borderColor: regressionColor,
            backgroundColor: regressionColor,
            borderWidth: 2.5,
            borderDash: [7, 4],
            pointRadius: 0,
            showLine: true
          });
        }
      });
    } else if (chartName === "velocity-density") {
      xTitle = "Selisih rapat massa, ρb − ρf (kg/m³)";
      yTitle = "Kecepatan terminal, v (m/s)";
      datasets = [{
        label: "Data percobaan",
        data: sortChartPoints(records.map((record) => ({
          x: record.ballDensityKgM3 - record.fluidDensityKgM3,
          y: record.terminalVelocityMPerS
        }))),
        backgroundColor: colors[1],
        borderColor: colors[1],
        borderWidth: 2.5,
        pointRadius: 5,
        showLine: true,
        tension: 0
      }];
    } else if (chartName === "viscosity-temperature") {
      xTitle = "Suhu fluida, T (°C)";
      yTitle = "Koefisien viskositas, η (Pa·s)";
      datasets = [{
        label: "η standar",
        data: sortChartPoints(records.map((record) => ({ x: record.temperatureC, y: record.viscosityPaS }))),
        backgroundColor: colors[0],
        borderColor: colors[0],
        borderWidth: 2.5,
        pointRadius: 5,
        showLine: true,
        tension: 0
      }];
      const correctedRecords = records.filter((record) => record.correctedViscosityPaS !== null);
      if (correctedRecords.length) {
        datasets.push({
          label: "η terkoreksi",
          data: sortChartPoints(correctedRecords.map((record) => ({ x: record.temperatureC, y: record.correctedViscosityPaS }))),
          backgroundColor: colors[1],
          borderColor: colors[1],
          borderWidth: 2.5,
          pointRadius: 5,
          showLine: true,
          tension: 0
        });
      }
    } else {
      return;
    }

    try {
      canvas.hidden = false;
      status.hidden = true;
      setChartCanvasHeight(canvas, datasets.length);
      const chart = new window.Chart(canvas, {
        type: "scatter",
        data: { datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "nearest", intersect: true },
          plugins: {
            legend: { position: "bottom" },
            tooltip: {
              callbacks: {
                label: (context) => `${context.dataset.label}: (${formatChartNumber(context.parsed.x)}, ${formatChartNumber(context.parsed.y)})`
              }
            }
          },
          scales: {
            x: {
              type: "linear",
              title: { display: true, text: xTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            },
            y: {
              beginAtZero: true,
              title: { display: true, text: yTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            }
          }
        }
      });
      ensureChartDownloadButton(canvas, chart);
      viscosityCharts.push(chart);
    } catch (error) {
      canvas.hidden = true;
      status.textContent = "Grafik gagal ditampilkan. Tabel riwayat tetap dapat digunakan.";
      status.hidden = false;
      console.error(`Grafik ${chartName} gagal dibuat.`, error);
    }
  });
}

function groupElasticityRecords(records, fields) {
  const grouped = new Map();
  records.forEach((record) => {
    const key = fields.map((field) => record[field]).join("|");
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(record);
  });
  return Array.from(grouped.values());
}

function setupElasticityCharts() {
  elasticityCharts.forEach((chart) => chart.destroy());
  elasticityCharts = [];
  const canvases = main.querySelectorAll("canvas[data-elasticity-chart]");
  if (!canvases.length) return;

  const records = state.elasticityRecords;
  const chartColors = getComputedStyle(document.documentElement);
  const colors = [
    chartColors.getPropertyValue("--chart-blue").trim() || "#1769AA",
    chartColors.getPropertyValue("--chart-teal").trim() || "#008C95",
    chartColors.getPropertyValue("--chart-orange").trim() || "#D96800",
    chartColors.getPropertyValue("--chart-purple").trim() || "#7954A1"
  ];
  const regressionColor = chartColors.getPropertyValue("--chart-regression").trim() || "#C62F5D";
  const sortPoints = (points) => [...points].sort((first, second) => first.x - second.x);
  const pointDataset = (label, points, color) => ({
    label,
    data: sortPoints(points),
    backgroundColor: color,
    borderColor: color,
    borderWidth: 2,
    pointRadius: 5,
    showLine: true,
    tension: 0
  });
  const regressionDataset = (label, regression) => ({
    label,
    data: [
      { x: regression.minX, y: regression.slope * regression.minX + regression.intercept },
      { x: regression.maxX, y: regression.slope * regression.maxX + regression.intercept }
    ],
    borderColor: regressionColor,
    backgroundColor: regressionColor,
    borderWidth: 2.5,
    borderDash: [7, 4],
    pointRadius: 0,
    showLine: true
  });
  const summarize = (selector, entries, fallback) => {
    const element = main.querySelector(`[data-elasticity-chart-summary="${selector}"]`);
    if (element) element.textContent = entries.length ? entries.join(" · ") : fallback;
  };

  const forceGroups = groupElasticityRecords(records, ["spanLengthM", "widthM", "thicknessM"]);
  const forceDatasets = [];
  const forceSummary = [];
  forceGroups.forEach((group, index) => {
    const reference = group[0];
    const points = group.map((record) => ({ x: record.weightN, y: record.deflectionM }));
    const color = colors[index % colors.length];
    const label = `Kondisi ${index + 1} · L ${formatMeasurement(reference.spanLengthM)} m, b ${formatMeasurement(reference.widthM)} m, d ${formatMeasurement(reference.thicknessM)} m`;
    forceDatasets.push(pointDataset(label, points, color));
    const regression = linearRegression(points);
    if (!regression) return;
    forceDatasets.push(regressionDataset(`Regresi kondisi ${index + 1}`, regression));
    if (regression.slope > 0) {
      const elasticModulusPa = reference.spanLengthM ** 3
        / (4 * reference.widthM * reference.thicknessM ** 3 * regression.slope);
      if (Number.isFinite(elasticModulusPa)) {
        forceSummary.push(`Kondisi ${index + 1}: E = ${formatMeasurement(elasticModulusPa)} Pa (${formatMeasurement(elasticModulusPa / 1e9)} GPa)`);
      }
    }
  });
  summarize("force-deflection", forceSummary, "Diperlukan minimal dua gaya berbeda dengan L, b, dan d yang sama.");

  const scaleGroups = groupElasticityRecords(records, [
    "spanLengthM", "widthM", "thicknessM", "mirrorDistanceM", "leverArmM", "gravityMPerS2"
  ]);
  const scaleDatasets = [];
  const scaleSummary = [];
  scaleGroups.forEach((group, index) => {
    const reference = group[0];
    const points = group.map((record) => ({ x: record.massKg, y: record.scaleShiftM }));
    const color = colors[index % colors.length];
    scaleDatasets.push(pointDataset(`Kondisi ${index + 1}`, points, color));
    const regression = linearRegression(points);
    if (!regression) return;
    scaleDatasets.push(regressionDataset(`Regresi kondisi ${index + 1}`, regression));
    if (regression.slope > 0) {
      const elasticModulusPa = reference.gravityMPerS2 * reference.spanLengthM ** 3 * reference.mirrorDistanceM
        / (2 * reference.widthM * reference.thicknessM ** 3 * reference.leverArmM * regression.slope);
      if (Number.isFinite(elasticModulusPa)) {
        scaleSummary.push(`Kondisi ${index + 1}: E = ${formatMeasurement(elasticModulusPa)} Pa (${formatMeasurement(elasticModulusPa / 1e9)} GPa)`);
      }
    }
  });
  summarize("scale-mass", scaleSummary, "Diperlukan minimal dua massa berbeda pada kondisi yang sama.");

  const phaseDatasets = ["loading", "unloading"].map((phase, index) => {
    const phaseRecords = records.filter((record) => (
      phase === "unloading" ? record.loadPhase === "unloading" : record.loadPhase !== "unloading"
    ));
    return pointDataset(
      phase === "unloading" ? "Pengurangan beban" : "Penambahan beban",
      phaseRecords.map((record) => ({ x: record.massKg, y: record.finalScaleM })),
      colors[index]
    );
  }).filter((dataset) => dataset.data.length);

  const spanGroups = groupElasticityRecords(records, ["widthM", "thicknessM", "weightN"]);
  const spanDatasets = [];
  spanGroups.forEach((group, index) => {
    const reference = group[0];
    const points = group.map((record) => ({ x: record.spanLengthM ** 3, y: record.deflectionM }));
    const color = colors[index % colors.length];
    spanDatasets.push(pointDataset(`Kondisi ${index + 1}`, points, color));
    const regression = linearRegression(points);
    if (regression) spanDatasets.push(regressionDataset(`Regresi kondisi ${index + 1}`, regression));
  });

  const thicknessGroups = groupElasticityRecords(records, ["weightN", "spanLengthM", "widthM"]);
  const thicknessDatasets = [];
  thicknessGroups.forEach((group, index) => {
    const points = group.map((record) => ({
      x: 1 / record.thicknessM ** 3,
      y: record.deflectionM
    }));
    const color = colors[index % colors.length];
    thicknessDatasets.push(pointDataset(`Kondisi ${index + 1}`, points, color));
    const regression = linearRegression(points);
    if (regression) thicknessDatasets.push(regressionDataset(`Regresi kondisi ${index + 1}`, regression));
  });

  const widthGroups = groupElasticityRecords(records, ["weightN", "spanLengthM", "thicknessM"]);
  const widthDatasets = [];
  widthGroups.forEach((group, index) => {
    const points = group.map((record) => ({
      x: 1 / record.widthM,
      y: record.deflectionM
    }));
    const color = colors[index % colors.length];
    widthDatasets.push(pointDataset(`Kondisi ${index + 1}`, points, color));
    const regression = linearRegression(points);
    if (regression) widthDatasets.push(regressionDataset(`Regresi kondisi ${index + 1}`, regression));
  });

  const stressStrainPoints = records.map((record) => ({
    x: 6 * record.thicknessM * record.deflectionM / record.spanLengthM ** 2,
    y: 3 * record.weightN * record.spanLengthM / (2 * record.widthM * record.thicknessM ** 2)
  })).filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));
  const stressStrainRegression = linearRegression(stressStrainPoints);
  const stressStrainDatasets = [pointDataset("Data percobaan", stressStrainPoints, colors[0])];
  if (stressStrainRegression) {
    stressStrainDatasets.push(regressionDataset("Regresi linear", stressStrainRegression));
  }
  summarize(
    "stress-strain",
    stressStrainRegression && stressStrainRegression.slope > 0
      ? [`E dari gradien = ${formatMeasurement(stressStrainRegression.slope)} Pa (${formatMeasurement(stressStrainRegression.slope / 1e9)} GPa)`]
      : [],
    "Diperlukan minimal dua regangan berbeda untuk menghitung gradien."
  );

  const chartSpecs = {
    "force-deflection": {
      xTitle: "Gaya beban, F (N)",
      yTitle: "Lendutan batang, y (m)",
      datasets: forceDatasets
    },
    "scale-mass": {
      xTitle: "Massa beban, m (kg)",
      yTitle: "Pergeseran skala, ΔS (m)",
      datasets: scaleDatasets
    },
    "loading-unloading": {
      xTitle: "Massa beban, m (kg)",
      yTitle: "Pembacaan skala akhir, S₁ (m)",
      datasets: phaseDatasets,
      yBeginAtZero: false
    },
    "span-cubed": {
      xTitle: "Panjang tumpuan pangkat tiga, L³ (m³)",
      yTitle: "Lendutan batang, y (m)",
      datasets: spanDatasets
    },
    "inverse-thickness-cubed": {
      xTitle: "Kebalikan tebal pangkat tiga, 1/d³ (m⁻³)",
      yTitle: "Lendutan batang, y (m)",
      datasets: thicknessDatasets
    },
    "inverse-width": {
      xTitle: "Kebalikan lebar, 1/b (m⁻¹)",
      yTitle: "Lendutan batang, y (m)",
      datasets: widthDatasets
    },
    "stress-strain": {
      xTitle: "Regangan, ε",
      yTitle: "Tegangan, σ (Pa)",
      datasets: stressStrainDatasets
    }
  };

  canvases.forEach((canvas) => {
    const chartName = canvas.dataset.elasticityChart;
    const status = main.querySelector(`[data-elasticity-chart-status="${chartName}"]`);
    const spec = chartSpecs[chartName];
    if (!records.length) {
      status.textContent = "Grafik akan tampil setelah data percobaan disimpan.";
      status.hidden = false;
      canvas.hidden = true;
      return;
    }
    if (typeof window.Chart !== "function") {
      status.textContent = "Grafik tidak tersedia karena Chart.js gagal dimuat. Tabel riwayat tetap dapat digunakan.";
      status.hidden = false;
      canvas.hidden = true;
      console.error("Chart.js tidak tersedia; grafik elastisitas tidak dapat ditampilkan.");
      return;
    }
    if (!spec || !spec.datasets.some((dataset) => dataset.data.length)) {
      status.textContent = "Belum ada data yang dapat ditampilkan pada grafik ini.";
      status.hidden = false;
      canvas.hidden = true;
      return;
    }

    try {
      canvas.hidden = false;
      status.hidden = true;
      setChartCanvasHeight(canvas, spec.datasets.length);
      const chart = new window.Chart(canvas, {
        type: "scatter",
        data: { datasets: spec.datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "nearest", intersect: true },
          plugins: {
            legend: { position: "bottom" },
            tooltip: {
              callbacks: {
                label: (context) => `${context.dataset.label}: (${formatChartNumber(context.parsed.x)}, ${formatChartNumber(context.parsed.y)})`
              }
            }
          },
          scales: {
            x: {
              type: "linear",
              title: { display: true, text: spec.xTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            },
            y: {
              beginAtZero: spec.yBeginAtZero !== false,
              title: { display: true, text: spec.yTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            }
          }
        }
      });
      ensureChartDownloadButton(canvas, chart);
      elasticityCharts.push(chart);
    } catch (error) {
      canvas.hidden = true;
      status.textContent = "Grafik gagal ditampilkan. Tabel riwayat tetap dapat digunakan.";
      status.hidden = false;
      console.error(`Grafik elastisitas ${chartName} gagal dibuat.`, error);
    }
  });
}

function setupDiffractionChart() {
  diffractionCharts.forEach((chart) => chart.destroy());
  diffractionCharts = [];
  const canvas = main.querySelector("canvas[data-diffraction-chart]");
  if (!canvas) return;
  setupDiffractionVoltageChart();
  const status = main.querySelector("[data-diffraction-chart-status]");
  const records = state.diffractionRecords;
  if (!records.length) {
    status.textContent = "Grafik tampil setelah data pengukuran disimpan.";
    status.hidden = false;
    canvas.hidden = true;
    return;
  }
  if (typeof window.Chart !== "function") {
    status.textContent = "Grafik tidak tersedia karena Chart.js gagal dimuat. Tabel dan hasil analisis tetap dapat digunakan.";
    status.hidden = false;
    canvas.hidden = true;
    console.error("Chart.js tidak tersedia; grafik difraksi elektron tidak dapat ditampilkan.");
    return;
  }

  const rootStyle = getComputedStyle(document.documentElement);
  const innerColor = rootStyle.getPropertyValue("--chart-blue").trim() || "#1769AA";
  const outerColor = rootStyle.getPropertyValue("--chart-teal").trim() || "#008C95";
  const regressionColor = rootStyle.getPropertyValue("--chart-regression").trim() || "#C62F5D";
  const innerPoints = records.map((record) => ({
    x: record.inverseSqrtVoltageVMinusHalf,
    y: record.innerDiameterMm
  })).sort((first, second) => first.x - second.x);
  const outerPoints = records.map((record) => ({
    x: record.inverseSqrtVoltageVMinusHalf,
    y: record.outerDiameterMm
  })).sort((first, second) => first.x - second.x);
  const datasets = [
    {
      label: "Cincin dalam D₁",
      data: innerPoints,
      backgroundColor: innerColor,
      borderColor: innerColor,
      borderWidth: 2,
      pointRadius: 5,
      showLine: true
    },
    {
      label: "Cincin luar D₂",
      data: outerPoints,
      backgroundColor: outerColor,
      borderColor: outerColor,
      borderWidth: 2,
      pointRadius: 5,
      showLine: true
    }
  ];
  const regressionDataset = (label, points) => {
    const regression = linearRegression(points);
    if (!regression) return;
    datasets.push({
      label,
      data: [
        { x: regression.minX, y: regression.slope * regression.minX + regression.intercept },
        { x: regression.maxX, y: regression.slope * regression.maxX + regression.intercept }
      ],
      borderColor: regressionColor,
      backgroundColor: regressionColor,
      borderWidth: 2.5,
      borderDash: [7, 4],
      pointRadius: 0,
      showLine: true
    });
  };
  regressionDataset("Regresi D₁", innerPoints);
  regressionDataset("Regresi D₂", outerPoints);

  try {
    canvas.hidden = false;
    status.hidden = true;
    setChartCanvasHeight(canvas, datasets.length);
    const chart = new window.Chart(canvas, {
      type: "scatter",
      data: { datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "nearest", intersect: true },
        plugins: {
          legend: { position: "bottom" },
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: (${formatChartNumber(context.parsed.x)}, ${formatChartNumber(context.parsed.y)} mm)`
            }
          }
        },
        scales: {
          x: {
            type: "linear",
            title: { display: true, text: "1/√V (V⁻⁰·⁵)" },
            ticks: { callback: (value) => formatChartNumber(Number(value)) }
          },
          y: {
            beginAtZero: true,
            title: { display: true, text: "Diameter cincin (mm)" },
            ticks: { callback: (value) => formatChartNumber(Number(value)) }
          }
        }
      }
    });
    ensureChartDownloadButton(canvas, chart);
    diffractionCharts.push(chart);
  } catch (error) {
    canvas.hidden = true;
    status.textContent = "Grafik gagal ditampilkan. Tabel dan hasil analisis tetap dapat digunakan.";
    status.hidden = false;
    console.error("Grafik difraksi elektron gagal dibuat.", error);
  }
}

function setupDiffractionVoltageChart() {
  const canvas = main.querySelector("canvas[data-diffraction-voltage-chart]");
  if (!canvas) return;
  const status = main.querySelector("[data-diffraction-voltage-chart-status]");
  const records = state.diffractionRecords;
  if (!records.length) {
    status.textContent = "Grafik tampil setelah data pengukuran disimpan.";
    status.hidden = false;
    canvas.hidden = true;
    return;
  }
  if (typeof window.Chart !== "function") {
    status.textContent = "Grafik tidak tersedia karena Chart.js gagal dimuat. Tabel dan hasil analisis tetap dapat digunakan.";
    status.hidden = false;
    canvas.hidden = true;
    console.error("Chart.js tidak tersedia; grafik tegangan terhadap diameter difraksi tidak dapat ditampilkan.");
    return;
  }

  const rootStyle = getComputedStyle(document.documentElement);
  const innerColor = rootStyle.getPropertyValue("--chart-blue").trim() || "#1769AA";
  const outerColor = rootStyle.getPropertyValue("--chart-teal").trim() || "#008C95";
  const innerPoints = records.map((record) => ({
    x: record.acceleratingVoltageKV,
    y: record.innerDiameterMm
  })).sort((first, second) => first.x - second.x);
  const outerPoints = records.map((record) => ({
    x: record.acceleratingVoltageKV,
    y: record.outerDiameterMm
  })).sort((first, second) => first.x - second.x);

  try {
    canvas.hidden = false;
    status.hidden = true;
    setChartCanvasHeight(canvas, 2);
    const chart = new window.Chart(canvas, {
      type: "scatter",
      data: {
        datasets: [
          {
            label: "Cincin dalam D₁",
            data: innerPoints,
            backgroundColor: innerColor,
            borderColor: innerColor,
            borderWidth: 2,
            pointRadius: 5,
            showLine: true
          },
          {
            label: "Cincin luar D₂",
            data: outerPoints,
            backgroundColor: outerColor,
            borderColor: outerColor,
            borderWidth: 2,
            pointRadius: 5,
            showLine: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "nearest", intersect: true },
        plugins: {
          legend: { position: "bottom" },
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: (${formatChartNumber(context.parsed.x)} kV, ${formatChartNumber(context.parsed.y)} mm)`
            }
          }
        },
        scales: {
          x: {
            type: "linear",
            title: { display: true, text: "Tegangan pemercepat, V (kV)" },
            ticks: { callback: (value) => formatChartNumber(Number(value)) }
          },
          y: {
            beginAtZero: true,
            title: { display: true, text: "Diameter cincin, D (mm)" },
            ticks: { callback: (value) => formatChartNumber(Number(value)) }
          }
        }
      }
    });
    ensureChartDownloadButton(canvas, chart);
    diffractionCharts.push(chart);
  } catch (error) {
    canvas.hidden = true;
    status.textContent = "Grafik gagal ditampilkan. Tabel dan hasil analisis tetap dapat digunakan.";
    status.hidden = false;
    console.error("Grafik tegangan terhadap diameter difraksi gagal dibuat.", error);
  }
}

function pendulumTheoryPeriod(lengthM, gravityMPerS2, angleDeg = 0) {
  const angleRad = angleDeg * Math.PI / 180;
  const angleSquared = angleRad ** 2;
  const correction = 1
    + angleSquared / 16
    + 11 * angleSquared ** 2 / 3072
    + 173 * angleSquared ** 3 / 737280
    + 22931 * angleSquared ** 4 / 1321205760;
  return 2 * Math.PI * Math.sqrt(lengthM / gravityMPerS2) * correction;
}

function setupPendulumCharts() {
  pendulumCharts.forEach((chart) => chart.destroy());
  pendulumCharts = [];
  const canvases = main.querySelectorAll("canvas[data-pendulum-chart]");
  if (!canvases.length) return;
  const records = state.pendulumRecords;
  const lengthRecords = records.filter((record) => record.variationMode === "length");
  const massGroups = pendulumControlGroups(
    records,
    "mass",
    ["lengthM", "initialAngleDeg", "referenceGravityMPerS2"]
  );
  const angleGroups = pendulumControlGroups(
    records,
    "angle",
    ["lengthM", "massKg", "referenceGravityMPerS2"]
  );
  const rootStyle = getComputedStyle(document.documentElement);
  const colors = [
    rootStyle.getPropertyValue("--chart-blue").trim() || "#1769AA",
    rootStyle.getPropertyValue("--chart-teal").trim() || "#008C95",
    rootStyle.getPropertyValue("--chart-orange").trim() || "#D96800",
    rootStyle.getPropertyValue("--chart-purple").trim() || "#7954A1"
  ];
  const regressionColor = rootStyle.getPropertyValue("--chart-regression").trim() || "#C62F5D";
  const sortPoints = (points) => [...points].sort((first, second) => first.x - second.x);
  const makeCurve = (minimum, maximum, calculateY, samples = 40) => {
    const minX = minimum === maximum ? Math.max(0, minimum * 0.8) : minimum;
    const maxX = minimum === maximum ? maximum * 1.2 : maximum;
    return Array.from({ length: samples + 1 }, (_, index) => {
      const x = minX + (maxX - minX) * index / samples;
      return { x, y: calculateY(x) };
    });
  };
  const chartDefinitions = {
    "length-period-squared": {
      records: lengthRecords,
      xTitle: "Panjang tali, L (m)",
      yTitle: "Kuadrat periode, T² (s²)",
      yBeginAtZero: true,
      createDatasets: () => {
        const points = lengthRecords.map((record) => ({ x: record.lengthM, y: record.periodSquaredS2 }));
        const datasets = [{
          label: "Data pengukuran",
          data: sortPoints(points),
          backgroundColor: colors[0],
          borderColor: colors[0],
          pointRadius: 5,
          showLine: false
        }];
        const regression = linearRegression(points);
        if (regression && regression.slope > 0) {
          datasets.push({
            label: "Regresi linear",
            data: [
              { x: regression.minX, y: regression.slope * regression.minX + regression.intercept },
              { x: regression.maxX, y: regression.slope * regression.maxX + regression.intercept }
            ],
            backgroundColor: regressionColor,
            borderColor: regressionColor,
            borderWidth: 2.5,
            borderDash: [7, 4],
            pointRadius: 0,
            showLine: true
          });
        }
        return datasets;
      }
    },
    "length-period": {
      records: lengthRecords,
      xTitle: "Panjang tali, L (m)",
      yTitle: "Periode, T (s)",
      yBeginAtZero: true,
      createDatasets: () => {
        const points = lengthRecords.map((record) => ({ x: record.lengthM, y: record.periodS }));
        const minLength = Math.min(...lengthRecords.map((record) => record.lengthM));
        const maxLength = Math.max(...lengthRecords.map((record) => record.lengthM));
        const gravity = pendulumMean(lengthRecords.map((record) => record.referenceGravityMPerS2));
        const angles = lengthRecords
          .map((record) => record.initialAngleDeg)
          .filter((value) => value !== null);
        const angle = angles.length ? pendulumMean(angles) : 0;
        return [
          {
            label: "Data pengukuran",
            data: sortPoints(points),
            backgroundColor: colors[0],
            borderColor: colors[0],
            pointRadius: 5,
            showLine: false
          },
          {
            label: "Kurva teori T ∝ √L",
            data: makeCurve(minLength, maxLength, (length) => pendulumTheoryPeriod(length, gravity, angle)),
            backgroundColor: colors[1],
            borderColor: colors[1],
            borderWidth: 2.5,
            pointRadius: 0,
            showLine: true,
            tension: 0
          }
        ];
      }
    },
    "mass-period": {
      records: records.filter((record) => record.variationMode === "mass"),
      xTitle: "Massa beban, m (kg)",
      yTitle: "Periode, T (s)",
      yBeginAtZero: false,
      createDatasets: () => massGroups.flatMap((group, index) => {
        const color = colors[index % colors.length];
        const points = group.records.map((record) => ({ x: record.massKg, y: record.periodS }));
        const averagePeriod = pendulumMean(group.records.map((record) => record.periodS));
        const masses = group.records.map((record) => record.massKg);
        const minMass = Math.min(...masses);
        const maxMass = Math.max(...masses);
        return [
          {
            label: `Pengukuran · L ${formatMeasurement(group.lengthM)} m, θ ${formatMeasurement(group.initialAngleDeg)}°`,
            data: sortPoints(points),
            backgroundColor: color,
            borderColor: color,
            pointRadius: 5,
            showLine: false
          },
          ...(new Set(masses).size >= 2 ? [{
            label: `Rata-rata T · kondisi ${index + 1}`,
            data: [{ x: minMass, y: averagePeriod }, { x: maxMass, y: averagePeriod }],
            backgroundColor: color,
            borderColor: color,
            borderDash: [6, 4],
            borderWidth: 2,
            pointRadius: 0,
            showLine: true
          }] : [])
        ];
      })
    },
    "angle-period": {
      records: records.filter((record) => record.variationMode === "angle"),
      xTitle: "Sudut simpangan awal, θ (°)",
      yTitle: "Periode, T (s)",
      yBeginAtZero: false,
      createDatasets: () => angleGroups.flatMap((group, index) => {
        const color = colors[index % colors.length];
        const points = group.records.map((record) => ({
          x: record.initialAngleDeg,
          y: record.periodS
        }));
        const maxAngle = Math.max(...group.records.map((record) => record.initialAngleDeg));
        return [
          {
            label: `Data pengukuran · L ${formatMeasurement(group.lengthM)} m, m ${formatMeasurement(group.massKg)} kg`,
            data: sortPoints(points),
            backgroundColor: color,
            borderColor: color,
            pointRadius: 5,
            showLine: false
          },
          {
            label: `Kurva teori sudut · kondisi ${index + 1}`,
            data: makeCurve(
              0,
              Math.max(15, maxAngle),
              (angle) => pendulumTheoryPeriod(group.lengthM, group.referenceGravityMPerS2, angle)
            ),
            backgroundColor: color,
            borderColor: color,
            borderDash: [6, 4],
            borderWidth: 2,
            pointRadius: 0,
            showLine: true,
            tension: 0
          }
        ];
      })
    }
  };

  if (typeof window.Chart !== "function") {
    canvases.forEach((canvas) => {
      const status = main.querySelector(`[data-pendulum-chart-status="${canvas.dataset.pendulumChart}"]`);
      status.textContent = "Grafik tidak tersedia karena Chart.js gagal dimuat. Tabel dan hasil analisis tetap dapat digunakan.";
      status.hidden = false;
      canvas.hidden = true;
    });
    console.error("Chart.js tidak tersedia; grafik eksperimen bandul tidak dapat ditampilkan.");
    return;
  }

  canvases.forEach((canvas) => {
    const chartName = canvas.dataset.pendulumChart;
    const definition = chartDefinitions[chartName];
    const status = main.querySelector(`[data-pendulum-chart-status="${chartName}"]`);
    if (!definition.records.length) {
      status.textContent = "Grafik tampil setelah data pada mode ini disimpan.";
      status.hidden = false;
      canvas.hidden = true;
      return;
    }

    try {
      canvas.hidden = false;
      status.hidden = true;
      const datasets = definition.createDatasets();
      setChartCanvasHeight(canvas, datasets.length);
      const chart = new window.Chart(canvas, {
        type: "scatter",
        data: { datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "nearest", intersect: true },
          plugins: {
            legend: { position: "bottom" },
            tooltip: {
              callbacks: {
                label: (context) => `${context.dataset.label}: (${formatChartNumber(context.parsed.x)}, ${formatChartNumber(context.parsed.y)})`
              }
            }
          },
          scales: {
            x: {
              type: "linear",
              title: { display: true, text: definition.xTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            },
            y: {
              beginAtZero: definition.yBeginAtZero,
              title: { display: true, text: definition.yTitle },
              ticks: { callback: (value) => formatChartNumber(Number(value)) }
            }
          }
        }
      });
      ensureChartDownloadButton(canvas, chart);
      pendulumCharts.push(chart);
    } catch (error) {
      canvas.hidden = true;
      status.textContent = "Grafik gagal ditampilkan. Tabel dan hasil analisis tetap dapat digunakan.";
      status.hidden = false;
      console.error(`Grafik bandul "${chartName}" gagal dibuat.`, error);
    }
  });
}

/* =========================================================
   7. INTERAKSI: FORM, NAVIGASI, PENCARIAN, PROGRES
   ========================================================= */
function updateHomeHeader() {
  if (scrollResetPending) return;
  const header = main.querySelector(".home-hero");
  if (!header) return;
  if (!header.dataset.expandedHeight) {
    const expandedHeight = header.getBoundingClientRect().height;
    header.dataset.expandedHeight = String(expandedHeight);
    header.nextElementSibling.style.setProperty(
      "--home-hero-collapse-space",
      `${Math.max(0, expandedHeight - 54)}px`
    );
  }
  const isCompact = header.classList.contains("is-compact");
  if (!isCompact && main.scrollTop > 24) {
    header.classList.add("is-compact");
  } else if (isCompact && main.scrollTop < 6) {
    header.classList.remove("is-compact");
  }
}

function updateWelcomeHeader() {
  if (scrollResetPending) return;
  const header = main.querySelector(".welcome-header");
  if (!header) return;
  const spacer = header.nextElementSibling;
  if (!spacer) return;
  if (!header.dataset.expandedHeight) {
    const expandedHeight = header.getBoundingClientRect().height;
    header.dataset.expandedHeight = String(expandedHeight);
    spacer.style.setProperty(
      "--welcome-header-collapse-space",
      `${Math.max(0, expandedHeight - 52)}px`
    );
  }

  const isCompact = header.classList.contains("is-compact");
  const shouldCompact = isCompact ? main.scrollTop >= 6 : main.scrollTop > 24;
  if (shouldCompact === isCompact) return;

  const expandedHeight = Number(header.dataset.expandedHeight);
  const compactHeight = 52;
  const currentHeaderHeight = header.getBoundingClientRect().height;
  const currentSpacerHeight = spacer.getBoundingClientRect().height;
  const targetHeaderHeight = shouldCompact ? compactHeight : expandedHeight;
  const targetSpacerHeight = shouldCompact ? Math.max(0, expandedHeight - compactHeight) : 0;
  const movingElements = [
    header.querySelector(".brand-mark"),
    header.querySelector("h1"),
    header.querySelector(".theme-button")
  ].filter(Boolean);
  const previousPositions = movingElements.map((element) => element.getBoundingClientRect());

  header.classList.toggle("is-compact", shouldCompact);

  if (typeof header.animate === "function") {
    const headerAnimation = header.animate([
      { height: `${currentHeaderHeight}px` },
      { height: `${targetHeaderHeight}px` }
    ], { duration: 220, easing: "ease", fill: "both" });
    headerAnimation.onfinish = () => headerAnimation.cancel();
    if (currentSpacerHeight !== targetSpacerHeight) {
      const spacerAnimation = spacer.animate([
        { height: `${currentSpacerHeight}px` },
        { height: `${targetSpacerHeight}px` }
      ], { duration: 220, easing: "ease", fill: "both" });
      spacerAnimation.onfinish = () => spacerAnimation.cancel();
    }
  }

  movingElements.forEach((element, index) => {
    const previous = previousPositions[index];
    const current = element.getBoundingClientRect();
    const offsetX = previous.left - current.left;
    const offsetY = previous.top - current.top;
    if ((offsetX === 0 && offsetY === 0) || typeof element.animate !== "function") return;
    element.animate([
      { transform: `translate(${offsetX}px, ${offsetY}px)` },
      { transform: "translate(0, 0)" }
    ], { duration: 220, easing: "ease" });
  });
}

function updateLessonHeader() {
  if (scrollResetPending) return;
  const header = main.querySelector(".lesson-header");
  if (!header) return;
  const spacer = header.nextElementSibling;
  if (spacer && !header.dataset.expandedHeight) {
    const expandedHeight = header.getBoundingClientRect().height;
    header.dataset.expandedHeight = String(expandedHeight);
    spacer.style.setProperty(
      "--lesson-header-collapse-space",
      `${Math.max(0, expandedHeight - 52)}px`
    );
  }
  const isCompact = header.classList.contains("is-compact");
  const shouldCompact = isCompact ? main.scrollTop >= 6 : main.scrollTop > 24;
  if (shouldCompact === isCompact) return;

  const expandedHeight = Number(header.dataset.expandedHeight);
  const compactHeight = 52;
  const currentHeaderHeight = header.getBoundingClientRect().height;
  const currentSpacerHeight = spacer ? spacer.getBoundingClientRect().height : 0;
  const targetHeaderHeight = shouldCompact ? compactHeight : expandedHeight;
  const targetSpacerHeight = shouldCompact ? Math.max(0, expandedHeight - compactHeight) : 0;
  const movingElements = [
    header.querySelector(".back-button"),
    header.querySelector(".lesson-heading"),
    header.querySelector(".theme-button")
  ].filter(Boolean);
  const previousPositions = movingElements.map((element) => element.getBoundingClientRect());

  header.classList.toggle("is-compact", shouldCompact);

  if (typeof header.animate === "function") {
    const headerAnimation = header.animate([
      { height: `${currentHeaderHeight}px` },
      { height: `${targetHeaderHeight}px` }
    ], { duration: 220, easing: "ease", fill: "both" });
    headerAnimation.onfinish = () => headerAnimation.cancel();
    if (spacer && currentSpacerHeight !== targetSpacerHeight) {
      const spacerAnimation = spacer.animate([
        { height: `${currentSpacerHeight}px` },
        { height: `${targetSpacerHeight}px` }
      ], { duration: 220, easing: "ease", fill: "both" });
      spacerAnimation.onfinish = () => spacerAnimation.cancel();
    }
  }

  movingElements.forEach((element, index) => {
    const previous = previousPositions[index];
    const current = element.getBoundingClientRect();
    const offsetX = previous.left - current.left;
    const offsetY = previous.top - current.top;
    if (offsetX === 0 && offsetY === 0) return;
    if (typeof element.animate !== "function") return;
    element.animate([
      { transform: `translate(${offsetX}px, ${offsetY}px)` },
      { transform: "translate(0, 0)" }
    ], { duration: 220, easing: "ease" });
  });
}

function updateLibraryHeader() {
  if (scrollResetPending) return;
  const header = main.querySelector(".library-header");
  if (!header) return;
  const spacer = header.nextElementSibling;
  if (spacer && !header.dataset.expandedHeight) {
    const expandedHeight = header.getBoundingClientRect().height;
    header.dataset.expandedHeight = String(expandedHeight);
    spacer.style.setProperty(
      "--library-header-collapse-space",
      `${Math.max(0, expandedHeight - 52)}px`
    );
  }

  const isCompact = header.classList.contains("is-compact");
  const shouldCompact = isCompact ? main.scrollTop >= 6 : main.scrollTop > 24;
  if (shouldCompact === isCompact) return;

  const expandedHeight = Number(header.dataset.expandedHeight);
  const compactHeight = 52;
  const currentHeaderHeight = header.getBoundingClientRect().height;
  const currentSpacerHeight = spacer ? spacer.getBoundingClientRect().height : 0;
  const targetHeaderHeight = shouldCompact ? compactHeight : expandedHeight;
  const targetSpacerHeight = shouldCompact ? Math.max(0, expandedHeight - compactHeight) : 0;
  const movingElements = [
    header.querySelector(".eyebrow"),
    header.querySelector(".theme-button")
  ].filter(Boolean);
  const previousPositions = movingElements.map((element) => element.getBoundingClientRect());

  header.classList.toggle("is-compact", shouldCompact);

  if (typeof header.animate === "function") {
    const headerAnimation = header.animate([
      { height: `${currentHeaderHeight}px` },
      { height: `${targetHeaderHeight}px` }
    ], { duration: 220, easing: "ease", fill: "both" });
    headerAnimation.onfinish = () => headerAnimation.cancel();
    if (spacer && currentSpacerHeight !== targetSpacerHeight) {
      const spacerAnimation = spacer.animate([
        { height: `${currentSpacerHeight}px` },
        { height: `${targetSpacerHeight}px` }
      ], { duration: 220, easing: "ease", fill: "both" });
      spacerAnimation.onfinish = () => spacerAnimation.cancel();
    }
  }

  movingElements.forEach((element, index) => {
    const previous = previousPositions[index];
    const current = element.getBoundingClientRect();
    const offsetX = previous.left - current.left;
    const offsetY = previous.top - current.top;
    if (offsetX === 0 && offsetY === 0) return;
    if (typeof element.animate !== "function") return;
    element.animate([
      { transform: `translate(${offsetX}px, ${offsetY}px)` },
      { transform: "translate(0, 0)" }
    ], { duration: 220, easing: "ease" });
  });
}

function updateToolkitHeader() {
  if (scrollResetPending) return;
  const header = main.querySelector(".toolkit-heading");
  if (!header) return;
  const spacer = header.nextElementSibling;
  if (spacer && !header.dataset.expandedHeight) {
    const expandedHeight = header.getBoundingClientRect().height;
    header.dataset.expandedHeight = String(expandedHeight);
    spacer.style.setProperty(
      "--toolkit-header-collapse-space",
      `${Math.max(0, expandedHeight - 52)}px`
    );
  }

  const isCompact = header.classList.contains("is-compact");
  const shouldCompact = isCompact ? main.scrollTop >= 6 : main.scrollTop > 24;
  if (shouldCompact === isCompact) return;

  const expandedHeight = Number(header.dataset.expandedHeight);
  const compactHeight = 52;
  const currentHeaderHeight = header.getBoundingClientRect().height;
  const currentSpacerHeight = spacer ? spacer.getBoundingClientRect().height : 0;
  const targetHeaderHeight = shouldCompact ? compactHeight : expandedHeight;
  const targetSpacerHeight = shouldCompact ? Math.max(0, expandedHeight - compactHeight) : 0;
  const movingElements = [
    header.querySelector(".eyebrow"),
    header.querySelector(".page-title")
  ].filter(Boolean);
  const previousPositions = movingElements.map((element) => element.getBoundingClientRect());

  header.classList.toggle("is-compact", shouldCompact);

  if (typeof header.animate === "function") {
    const headerAnimation = header.animate([
      { height: `${currentHeaderHeight}px` },
      { height: `${targetHeaderHeight}px` }
    ], { duration: 220, easing: "ease", fill: "both" });
    headerAnimation.onfinish = () => headerAnimation.cancel();
    if (spacer && currentSpacerHeight !== targetSpacerHeight) {
      const spacerAnimation = spacer.animate([
        { height: `${currentSpacerHeight}px` },
        { height: `${targetSpacerHeight}px` }
      ], { duration: 220, easing: "ease", fill: "both" });
      spacerAnimation.onfinish = () => spacerAnimation.cancel();
    }
  }

  movingElements.forEach((element, index) => {
    const previous = previousPositions[index];
    const current = element.getBoundingClientRect();
    const offsetX = previous.left - current.left;
    const offsetY = previous.top - current.top;
    if ((offsetX === 0 && offsetY === 0) || typeof element.animate !== "function") return;
    element.animate([
      { transform: `translate(${offsetX}px, ${offsetY}px)` },
      { transform: "translate(0, 0)" }
    ], { duration: 220, easing: "ease" });
  });
}

main.addEventListener("scroll", updateWelcomeHeader, { passive: true });
main.addEventListener("scroll", updateHomeHeader, { passive: true });
main.addEventListener("scroll", updateLessonHeader, { passive: true });
main.addEventListener("scroll", updateLibraryHeader, { passive: true });
main.addEventListener("scroll", updateToolkitHeader, { passive: true });

function startLearning(name) {
  state.name = name.trim() || "Pelajar";
  state.screen = "home";
  state.activeTab = "home";
  state.homeQuote = randomHomeQuote();
  saveState();
  render();
}

function deleteViscosityRecord(index) {
  if (!Number.isInteger(index) || index < 0 || index >= state.viscosityRecords.length) {
    console.error("Nomor baris riwayat viskositas tidak valid.");
    return;
  }
  state.viscosityRecords.splice(index, 1);
  saveState();
  refreshViscosityOutputs();
}

function resetViscosityRecords() {
  if (!state.viscosityRecords.length) return;
  if (!window.confirm("Hapus seluruh riwayat percobaan viskositas?")) return;
  state.viscosityRecords = [];
  saveState();
  refreshViscosityOutputs();
}

function deleteElasticityRecord(index) {
  if (!Number.isInteger(index) || index < 0 || index >= state.elasticityRecords.length) {
    console.error("Nomor baris riwayat elastisitas tidak valid.");
    return;
  }
  state.elasticityRecords.splice(index, 1);
  saveState();
  refreshElasticityOutputs();
}

function resetElasticityRecords() {
  if (!state.elasticityRecords.length) return;
  if (!window.confirm("Hapus seluruh riwayat percobaan elastisitas?")) return;
  state.elasticityRecords = [];
  saveState();
  refreshElasticityOutputs();
}

function deleteDiffractionRecord(index) {
  if (!Number.isInteger(index) || index < 0 || index >= state.diffractionRecords.length) {
    console.error("Nomor baris riwayat difraksi elektron tidak valid.");
    return;
  }
  state.diffractionRecords.splice(index, 1);
  if (!state.diffractionRecords.length) state.diffractionSessionHasNewData = false;
  saveState();
  refreshDiffractionOutputs();
}

function resetDiffractionRecords() {
  if (!state.diffractionRecords.length) return;
  if (!window.confirm("Hapus seluruh riwayat percobaan difraksi elektron?")) return;
  state.diffractionRecords = [];
  state.diffractionSessionHasNewData = false;
  saveState();
  refreshDiffractionOutputs();
}

function deletePendulumRecord(index) {
  if (!Number.isInteger(index) || index < 0 || index >= state.pendulumRecords.length) {
    console.error("Nomor baris riwayat bandul tidak valid.");
    return;
  }
  state.pendulumRecords.splice(index, 1);
  if (!state.pendulumRecords.length) state.pendulumSessionHasNewData = false;
  saveState();
  refreshPendulumOutputs();
}

function resetPendulumRecords() {
  if (!state.pendulumRecords.length) return;
  if (!window.confirm("Hapus seluruh riwayat eksperimen bandul?")) return;
  state.pendulumRecords = [];
  state.pendulumSessionHasNewData = false;
  saveState();
  refreshPendulumOutputs();
}

function formatExportTimestamp(date = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${pad(date.getDate())}-${pad(date.getMonth() + 1)}-${date.getFullYear()}_${pad(date.getHours())}.${pad(date.getMinutes())}.${pad(date.getSeconds())}`;
}

function createExportWorksheet(headers, rows) {
  const worksheet = window.XLSX.utils.aoa_to_sheet([headers, ...rows]);
  worksheet["!cols"] = headers.map((header, columnIndex) => {
    const longestValue = rows.reduce((longest, row) => {
      const value = row[columnIndex];
      return Math.max(longest, value === null ? 0 : String(value).length);
    }, header.length);
    return { wch: Math.min(255, Math.max(12, longestValue + 2)) };
  });
  worksheet["!autofilter"] = { ref: worksheet["!ref"] };
  return worksheet;
}

function exportViscosityRecords() {
  if (!state.viscosityRecords.length) {
    console.warn("Tidak ada riwayat viskositas untuk diekspor.");
    return;
  }
  if (!window.XLSX) {
    const message = "Ekspor Excel tidak tersedia karena pustaka spreadsheet gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.";
    const feedback = main.querySelector("[data-viscosity-feedback]");
    if (feedback) {
      feedback.textContent = message;
      feedback.hidden = false;
      feedback.classList.add("is-warning");
      feedback.classList.remove("is-success");
    }
    console.error(message);
    return;
  }

  const headers = [
    "Nomor Percobaan",
    "Fluida",
    "Rapat Massa Fluida (kg/m³)",
    "Suhu Fluida (°C)",
    "Bahan Bola",
    "Rapat Massa Bola (kg/m³)",
    "Diameter Bola (mm)",
    "Diameter Dalam Tabung (cm)",
    "Jarak Tempuh (cm)",
    "Waktu Jatuh (s)",
    "Gravitasi (m/s²)",
    "r (m)",
    "r² (m²)",
    "v (m/s)",
    "η standar (Pa·s)",
    "η standar (Poise)",
    "η terkoreksi (Pa·s)",
    "η terkoreksi (Poise)",
    "Koreksi Ladenburg"
  ];
  const rows = state.viscosityRecords.map((record, index) => [
    index + 1,
    record.fluidLabel,
    record.fluidDensityKgM3,
    record.temperatureC,
    record.ballLabel,
    record.ballDensityKgM3,
    record.ballDiameterMm,
    record.tubeDiameterCm,
    record.distanceCm,
    record.fallTimeS,
    record.gravityMPerS2,
    record.radiusM,
    record.radiusSquaredM2,
    record.terminalVelocityMPerS,
    record.viscosityPaS,
    record.viscosityPaS * 10,
    record.correctedViscosityPaS,
    record.correctedViscosityPaS === null ? "" : record.correctedViscosityPaS * 10,
    record.wallCorrection ? "Ya" : "Tidak"
  ]);
  const detailHeaders = [
    "Percobaan",
    "Fluida",
    "Suhu (°C)",
    "η yang diperoleh (Pa·s)"
  ];
  const detailRows = state.viscosityRecords.map((record, index) => [
    index + 1,
    record.fluidLabel,
    record.temperatureC,
    record.viscosityPaS
  ]);
  try {
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(headers, rows),
      "Riwayat Viskositas"
    );
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(detailHeaders, detailRows),
      "Rincian Viskositas"
    );
    const file = window.XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([file], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `riwayat-viskositas-${formatExportTimestamp()}.xlsx`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  } catch (error) {
    const message = "File Excel gagal dibuat. Riwayat percobaan tetap tersimpan di browser.";
    const feedback = main.querySelector("[data-viscosity-feedback]");
    if (feedback) {
      feedback.textContent = message;
      feedback.hidden = false;
      feedback.classList.add("is-warning");
      feedback.classList.remove("is-success");
    }
    console.error(message, error);
  }
}

function exportElasticityRecords() {
  if (!state.elasticityRecords.length) {
    console.warn("Tidak ada riwayat elastisitas untuk diekspor.");
    return;
  }
  if (!window.XLSX) {
    const message = "Ekspor Excel tidak tersedia karena pustaka spreadsheet gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.";
    const form = main.querySelector('[data-form="elasticity-data"]');
    if (form) showElasticityFeedback(form, message, "is-warning");
    console.error(message);
    return;
  }

  const headers = [
    "Nomor Percobaan",
    "Fase Pembebanan",
    "Jarak Tumpuan (m)",
    "Lebar Penampang (m)",
    "Tebal Penampang (m)",
    "Jarak Cermin ke Skala (m)",
    "Panjang Lengan Tuas (m)",
    "Gravitasi (m/s²)",
    "Massa Beban (kg)",
    "Skala Awal S₀ (m)",
    "Skala Akhir S₁ (m)",
    "Gaya Beban F (N)",
    "Pergeseran Skala ΔS (m)",
    "Lendutan y (m)",
    "Modulus Young E (Pa)",
    "Modulus Young E (GPa)"
  ];
  const rows = state.elasticityRecords.map((record, index) => [
    index + 1,
    record.loadPhase === "unloading" ? "Pengurangan beban" : "Penambahan beban",
    record.spanLengthM,
    record.widthM,
    record.thicknessM,
    record.mirrorDistanceM,
    record.leverArmM,
    record.gravityMPerS2,
    record.massKg,
    record.initialScaleM,
    record.finalScaleM,
    record.weightN,
    record.scaleShiftM,
    record.deflectionM,
    record.elasticModulusPa,
    record.elasticModulusPa / 1e9
  ]);
  const detailHeaders = [
    "Percobaan",
    "Fase",
    "Massa (kg)",
    "Gaya (N)",
    "ΔS (m)",
    "y (m)",
    "E (Pa)",
    "Galat (%)"
  ];
  const detailRows = state.elasticityRecords.map((record, index) => [
    index + 1,
    record.loadPhase === "unloading" ? "Pengurangan" : "Penambahan",
    record.massKg,
    record.weightN,
    record.scaleShiftM,
    record.deflectionM,
    record.elasticModulusPa,
    Number.isFinite(state.elasticityTheoryPa) && state.elasticityTheoryPa > 0
      ? viscosityDeviationPercent(record.elasticModulusPa, state.elasticityTheoryPa)
      : ""
  ]);
  try {
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(headers, rows),
      "Riwayat Elastisitas"
    );
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(detailHeaders, detailRows),
      "Rincian Elastisitas"
    );
    const file = window.XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([file], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `riwayat-elastisitas-${formatExportTimestamp()}.xlsx`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  } catch (error) {
    const message = "File Excel gagal dibuat. Riwayat percobaan tetap tersimpan di browser.";
    const form = main.querySelector('[data-form="elasticity-data"]');
    if (form) showElasticityFeedback(form, message, "is-warning");
    console.error(message, error);
  }
}

function exportDiffractionRecords() {
  if (!state.diffractionRecords.length) {
    console.warn("Tidak ada riwayat difraksi elektron untuk diekspor.");
    return;
  }
  if (!window.XLSX) {
    const message = "Ekspor Excel tidak tersedia karena pustaka spreadsheet gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.";
    const form = main.querySelector('[data-form="diffraction-data"]');
    if (form) showDiffractionFeedback(form, message, "is-warning");
    console.error(message);
    return;
  }

  const headers = [
    "Percobaan",
    "Panjang Tabung L (mm)",
    "Tegangan V (kV)",
    "Tegangan V (V)",
    "Diameter Dalam D₁ (mm)",
    "Diameter Luar D₂ (mm)",
    "λ de Broglie teori (nm)",
    "Sudut θ₁ (derajat)",
    "Sudut θ₂ (derajat)",
    "Jarak Kisi d₁ exp (nm)",
    "Jarak Kisi d₂ exp (nm)",
    "1/√V (V⁻⁰·⁵)"
  ];
  const rows = state.diffractionRecords.map((record, index) => [
    index + 1,
    record.tubeLengthMm,
    record.acceleratingVoltageKV,
    record.acceleratingVoltageV,
    record.innerDiameterMm,
    record.outerDiameterMm,
    record.deBroglieWavelengthNm,
    record.thetaInnerDeg,
    record.thetaOuterDeg,
    record.latticeSpacingInnerNm,
    record.latticeSpacingOuterNm,
    record.inverseSqrtVoltageVMinusHalf
  ]);
  const analysis = electronDiffractionAnalysis(state.diffractionRecords);
  const summaryHeaders = ["Hasil Analisis", "Nilai", "Satuan / Keterangan"];
  const summaryRows = [
    ["Rata-rata d₁", analysis.averageInnerNm, "nm"],
    ["Referensi d₁", INNER_LATTICE_REFERENCE_NM, "nm"],
    ["Galat d₁", analysis.innerErrorPercent, "%"],
    ["Rata-rata d₂", analysis.averageOuterNm, "nm"],
    ["Referensi d₂", OUTER_LATTICE_REFERENCE_NM, "nm"],
    ["Galat d₂", analysis.outerErrorPercent, "%"],
    ["Slope regresi D₁", analysis.innerRegression?.slope ?? "", "mm·V⁰·⁵"],
    ["R² regresi D₁", analysis.innerRegression?.rSquared ?? "", ""],
    ["Slope regresi D₂", analysis.outerRegression?.slope ?? "", "mm·V⁰·⁵"],
    ["R² regresi D₂", analysis.outerRegression?.rSquared ?? "", ""],
    ["Kesimpulan", analysis.conclusion, ""]
  ];

  try {
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(headers, rows),
      "Data Difraksi"
    );
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(summaryHeaders, summaryRows),
      "Analisis Difraksi"
    );
    const file = window.XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([file], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `riwayat-difraksi-elektron-${formatExportTimestamp()}.xlsx`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  } catch (error) {
    const message = "File Excel gagal dibuat. Riwayat percobaan tetap tersimpan di browser.";
    const form = main.querySelector('[data-form="diffraction-data"]');
    if (form) showDiffractionFeedback(form, message, "is-warning");
    console.error(message, error);
  }
}

function exportPendulumRecords() {
  if (!state.pendulumRecords.length) {
    console.warn("Tidak ada riwayat eksperimen bandul untuk diekspor.");
    return;
  }
  if (!window.XLSX) {
    const message = "Ekspor Excel tidak tersedia karena pustaka spreadsheet gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.";
    const feedback = main.querySelector("[data-pendulum-feedback]");
    if (feedback) {
      feedback.textContent = message;
      feedback.hidden = false;
      feedback.classList.add("is-warning");
      feedback.classList.remove("is-success");
    }
    console.error(message);
    return;
  }

  const analysis = analyzePendulumExperiment(state.pendulumRecords);
  const headers = [
    "Percobaan",
    "Mode Variasi",
    "Jumlah Ayunan n",
    "Gravitasi Referensi (m/s²)",
    "Panjang Tali L (m)",
    "Massa Beban (kg)",
    "Sudut Simpangan (derajat)",
    "Waktu t1 (s)",
    "Waktu t2 (s)",
    "Waktu t3 (s)",
    "Waktu Rata-rata (s)",
    "Periode T (s)",
    "Kuadrat Periode T² (s²)",
    "Gravitasi Eksperimen (m/s²)"
  ];
  const modeLabels = { length: "Panjang", mass: "Massa", angle: "Sudut" };
  const rows = state.pendulumRecords.map((record, index) => [
    index + 1,
    modeLabels[record.variationMode],
    record.oscillationCount,
    record.referenceGravityMPerS2,
    record.lengthM,
    record.massKg ?? "",
    record.initialAngleDeg ?? "",
    record.timesS[0] ?? "",
    record.timesS[1] ?? "",
    record.timesS[2] ?? "",
    record.averageTimeS,
    record.periodS,
    record.periodSquaredS2,
    record.experimentalGravityMPerS2
  ]);
  const analysisRows = [
    ["Slope regresi T² terhadap L", analysis.slope ?? "", "s²/m"],
    ["R² regresi", analysis.regression?.rSquared ?? "", ""],
    ["Gravitasi dari grafik", analysis.gravityFromGraphMPerS2 ?? "", "m/s²"],
    ["Rata-rata gravitasi tabel", analysis.averageGravityMPerS2 ?? "", "m/s²"],
    ["Ketidakpastian rata-rata (s/√N)", analysis.gravityUncertaintyMPerS2 ?? "", "m/s²"],
    ["Gravitasi referensi rata-rata", analysis.referenceGravityMPerS2 ?? "", "m/s²"],
    ["Galat gravitasi dari grafik", analysis.errorPercent ?? "", "%"],
    ["Kesimpulan uji massa", analysis.controls.massConclusion, ""],
    ["Kesimpulan uji sudut", analysis.controls.angleConclusion, ""]
  ];
  try {
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(headers, rows),
      "Data Bandul"
    );
    window.XLSX.utils.book_append_sheet(
      workbook,
      createExportWorksheet(["Hasil Analisis", "Nilai", "Satuan / Keterangan"], analysisRows),
      "Analisis Bandul"
    );
    const file = window.XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([file], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    const url = URL.createObjectURL(blob);
    const download = document.createElement("a");
    download.href = url;
    download.download = `riwayat-eksperimen-bandul-${formatExportTimestamp()}.xlsx`;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  } catch (error) {
    const message = "File Excel gagal dibuat. Riwayat percobaan tetap tersimpan di browser.";
    const feedback = main.querySelector("[data-pendulum-feedback]");
    if (feedback) {
      feedback.textContent = message;
      feedback.hidden = false;
      feedback.classList.add("is-warning");
      feedback.classList.remove("is-success");
    }
    console.error(message, error);
  }
}

async function checkMaterialPdf(item) {
  try {
    const response = await fetch(materialPdfUrl(item), {
      method: "HEAD",
      cache: "no-store"
    });
    if (state.screen !== "lesson" || state.selectedMaterial !== item.id) return;
    if (response.status === 404) {
      state.pdfStatus = "missing";
    } else if (!response.ok) {
      throw new Error(`Server mengembalikan status HTTP ${response.status}.`);
    } else {
      const contentType = response.headers.get("content-type") || "";
      if (contentType && !/application\/pdf|application\/octet-stream/i.test(contentType)) {
        throw new Error(`File memiliki tipe "${contentType}", bukan PDF.`);
      }
      state.pdfStatus = "available";
    }
  } catch (error) {
    if (state.screen !== "lesson" || state.selectedMaterial !== item.id) return;
    console.error(`Gagal memeriksa PDF untuk "${item.title}".`, error);
    state.pdfStatus = "error";
    state.pdfError = error instanceof Error ? error.message : String(error);
  }
  render();
}

function openMaterial(id) {
  const item = MATERIALS.find((material) => material.id === id);
  if (!item) return;
  showMaterialHook(item);
}

const MATERIAL_HOOKS = {
  1: {
    kicker: "Pembuka Praktikum",
    hook: "Kenapa madu mengalir lebih lambat daripada air?",
    prompt: "Mari buktikan perbedaan kekentalan lewat percobaan."
  },
  2: {
    kicker: "Pembuka Praktikum",
    hook: "Mengapa pegas kembali ke bentuk awal setelah ditarik?",
    prompt: "Mari amati hubungan gaya dan pertambahan panjang."
  },
  3: {
    kicker: "Pembuka Praktikum",
    hook: "Apa yang memengaruhi ayunan sebuah bandul?",
    prompt: "Mari uji panjang tali dan massa beban."
  },
  4: {
    kicker: "Pembuka Praktikum",
    hook: "Bagaimana elektron dapat membentuk pola gelombang?",
    prompt: "Mari amati pola cincin hasil difraksi elektron."
  },
  5: {
    kicker: "Pembuka Praktikum",
    hook: "Apa yang membuat kereta bergerak lebih cepat?",
    prompt: "Mari hubungkan gaya, massa, dan percepatan."
  },
  6: {
    kicker: "Pembuka Praktikum",
    hook: "Bisakah satu kali pengukuran dianggap pasti?",
    prompt: "Mari pelajari ketelitian dan ketidakpastian."
  },
  7: {
    kicker: "Pembuka Praktikum",
    hook: "Beban mana yang turun jika dua beban berbeda digantung?",
    prompt: "Mari prediksi geraknya dari selisih massa."
  },
  8: {
    kicker: "Pembuka Praktikum",
    hook: "Mengapa tali bisa membentuk pola yang diam?",
    prompt: "Mari temukan simpul dan perut gelombang."
  },
  9: {
    kicker: "Pembuka Praktikum",
    hook: "Ke mana bayangan terbentuk saat benda bergerak?",
    prompt: "Mari uji letak bayangan dan jarak fokus lensa."
  },
  10: {
    kicker: "Pembuka Praktikum",
    hook: "Mengapa cahaya membentuk garis terang dan gelap?",
    prompt: "Mari amati pola cahaya pada kisi difraksi."
  },
  11: {
    kicker: "Pembuka Praktikum",
    hook: "Ke mana arus mengalir pada rangkaian bercabang?",
    prompt: "Mari uji tegangan, arus, dan hambatan."
  },
  12: {
    kicker: "Pembuka Praktikum",
    hook: "Kapan arus pada rangkaian RLC menjadi paling besar?",
    prompt: "Mari cari frekuensi resonansi."
  },
  13: {
    kicker: "Pembuka Praktikum",
    hook: "Bisakah sinyal kecil diperbesar tanpa berubah bentuk?",
    prompt: "Mari bandingkan cara kerja penguat op-amp."
  },
  14: {
    kicker: "Pembuka Praktikum",
    hook: "Mengapa cahaya tertentu dapat melepaskan elektron?",
    prompt: "Mari pelajari efek fotolistrik."
  },
  15: {
    kicker: "Pembuka Praktikum",
    hook: "Mengapa benda panas memancarkan cahaya yang berbeda?",
    prompt: "Mari hubungkan suhu dengan radiasi."
  },
  16: {
    kicker: "Pembuka Praktikum",
    hook: "Mengapa lampu hidrogen memiliki garis warna tertentu?",
    prompt: "Mari hubungkan spektrum dengan tingkat energi."
  }
};

function showMaterialHook(item) {
  const hook = MATERIAL_HOOKS[item.id] || {
    kicker: "Pembuka Praktikum",
    hook: `Apa yang menarik dari ${item.title}?`,
    prompt: "Penasaran? Yuk temukan jawabannya lewat materi ini."
  };
  const existing = document.querySelector("[data-material-hook-dialog]");
  if (existing) existing.remove();
  const dialog = document.createElement("dialog");
  dialog.className = "material-hook-dialog";
  dialog.dataset.materialHookDialog = "";
  dialog.innerHTML = `
    <button class="material-hook-close" type="button" aria-label="Tutup">×</button>
    <div class="material-hook-badge" aria-hidden="true">${escapeHtml(item.icon)}</div>
    <p class="material-hook-kicker">${escapeHtml(hook.kicker)}</p>
    <h2>${escapeHtml(hook.hook)}</h2>
    <p class="material-hook-prompt">${escapeHtml(hook.prompt)}</p>
    <button class="primary-button material-hook-start" type="button">Mulai Pelajari</button>`;
  document.body.append(dialog);
  const close = () => dialog.close();
  dialog.querySelector(".material-hook-close").addEventListener("click", close);
  dialog.querySelector(".material-hook-start").addEventListener("click", () => {
    dialog.close();
    enterMaterialLesson(item);
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function enterMaterialLesson(item) {
  state.selectedMaterial = item.id;
  state.screen = "lesson";
  state.pdfError = "";
  const hasPageImages = hasMaterialPageImages(item);
  state.pdfStatus = hasPageImages ? "images" : location.protocol === "file:" ? "local" : "checking";
  render(true);
  if (!hasPageImages && state.pdfStatus === "checking") void checkMaterialPdf(item);
}

main.addEventListener("submit", (event) => {
  if (event.target.matches("[data-quiz-form]")) {
    event.preventDefault();
    submitQuiz();
    return;
  }
  const profileNameForm = event.target.closest('[data-form="profile-name"]');
  if (profileNameForm) {
    event.preventDefault();
    const name = new FormData(profileNameForm).get("name");
    if (typeof name !== "string" || !name.trim()) {
      profileNameForm.elements.namedItem("name").focus();
      return;
    }
    state.name = name.trim().slice(0, 40);
    state.profileEditingName = false;
    saveState();
    render();
    return;
  }
  const viscosityForm = event.target.closest('[data-form="viscosity-data"]');
  if (viscosityForm) {
    event.preventDefault();
    saveViscosityMeasurement(viscosityForm);
    return;
  }
  const elasticityForm = event.target.closest('[data-form="elasticity-data"]');
  if (elasticityForm) {
    event.preventDefault();
    saveElasticityMeasurement(elasticityForm);
    return;
  }
  const pendulumForm = event.target.closest('[data-form="pendulum-data"]');
  if (pendulumForm) {
    event.preventDefault();
    savePendulumMeasurement(pendulumForm);
    return;
  }
  const diffractionForm = event.target.closest('[data-form="diffraction-data"]');
  if (diffractionForm) {
    event.preventDefault();
    saveDiffractionMeasurement(diffractionForm);
    return;
  }
  const form = event.target.closest('[data-form="welcome"]');
  if (!form) return;
  event.preventDefault();
  startLearning(new FormData(form).get("name") || "");
});

main.addEventListener("input", (event) => {
  const labInput = event.target.closest("[data-lab-input]");
  if (labInput) {
    const card = labInput.closest("[data-lab-card]");
    if (labInput.dataset.labInput === "wavelengthNm") {
      const wavelength = Number(labInput.value);
      const slider = card?.querySelector("[data-photon-slider]");
      if (slider && wavelength > 0 && Number.isFinite(wavelength)) {
        slider.value = String(Math.max(Number(slider.min), Math.min(Number(slider.max), Math.log10(wavelength))));
      }
    }
    if (card) updateLabCalculator(card);
    return;
  }
  if (event.target.matches("[data-photon-slider]")) {
    const card = event.target.closest("[data-lab-card]");
    const wavelength = 10 ** Number(event.target.value);
    const input = card?.querySelector('[data-lab-input="wavelengthNm"]');
    if (input) input.value = Number(wavelength.toPrecision(5)).toString();
    if (card) updateLabCalculator(card);
    return;
  }
  if (event.target.matches("[data-converter-value]")) {
    const converterCard = event.target.closest("[data-converter-card]");
    if (converterCard) updateToolkitConverter(converterCard);
    return;
  }
  if (event.target.matches("[data-constant-search]")) {
    state.constantSearch = event.target.value;
    filterToolkitConstants();
    return;
  }
  if (event.target.matches("[data-formula-search]")) {
    state.formulaSearch = event.target.value;
    filterToolkitFormulas();
    return;
  }
  if (event.target.matches("[data-search]")) {
    const cursor = event.target.selectionStart;
    state.search = event.target.value;
    render();
    const updatedSearch = main.querySelector("[data-search]");
    updatedSearch.focus();
    updatedSearch.setSelectionRange(cursor, cursor);
    return;
  }
  if (event.target.matches("[data-viscosity-theory]")) {
    updateViscosityTheoryInput(event.target);
    saveState();
    updateViscosityFinishAvailability();
    return;
  }
  if (event.target.matches("[data-elasticity-theory]")) {
    updateElasticityTheoryInput(event.target);
    saveState();
    updateElasticityFinishAvailability();
    return;
  }
  const form = event.target.closest('[data-form="viscosity-data"]');
  if (form) updateViscosityFeedback(form);
  const elasticityForm = event.target.closest('[data-form="elasticity-data"]');
  if (elasticityForm) updateElasticityFeedback(elasticityForm);
  const diffractionForm = event.target.closest('[data-form="diffraction-data"]');
  if (diffractionForm) {
    if (event.target.name === "tubeLengthMm") {
      state.diffractionTubeLengthMm = diffractionFormNumber(diffractionForm, "tubeLengthMm");
      saveState();
    }
    updateDiffractionFeedback(diffractionForm);
    return;
  }
  const pendulumForm = event.target.closest('[data-form="pendulum-data"]');
  if (pendulumForm) {
    updatePendulumFeedback(pendulumForm);
  }
});

main.addEventListener("change", (event) => {
  const quizAnswer = event.target.closest("[data-action=\"quiz-answer\"]");
  if (quizAnswer) {
    const questionId = Number(quizAnswer.dataset.questionId);
    if (state.quizLockedQuestionIds.has(questionId) || state.quizSubmitted) {
      quizAnswer.checked = false;
      return;
    }
    const selectedIndex = Number(quizAnswer.value);
    state.quizAnswers[questionId] = selectedIndex;
    state.quizLockedQuestionIds.add(questionId);
    const question = (window.LABORA_QUIZ_DATA || []).find((item) => item.id === questionId);
    const selectedOption = quizAnswer.closest(".quiz-option");
    const questionFieldset = quizAnswer.closest(".quiz-question");
    if (questionFieldset) {
      questionFieldset.querySelectorAll(".quiz-option").forEach((option) => {
        option.classList.remove("is-selected", "is-correct", "is-wrong");
      });
    }
    if (selectedOption) {
      selectedOption.classList.add("is-selected");
      if (question && selectedIndex === question.jawaban) {
        selectedOption.classList.add("is-correct");
      } else if (question) {
        selectedOption.classList.add("is-wrong");
      }
      questionFieldset.classList.add("is-locked");
    }
    const form = quizAnswer.closest("[data-quiz-form]");
    if (form) {
      const questions = (window.LABORA_QUIZ_DATA || []).filter((question) => question.slug === state.quizActiveSlug);
      const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton) submitButton.disabled = questions.some((question) => state.quizAnswers[question.id] === undefined);
    }
    return;
  }
  if (event.target.matches("[data-converter-unit]")) {
    const converterCard = event.target.closest("[data-converter-card]");
    if (converterCard) updateToolkitConverter(converterCard);
    return;
  }
  if (event.target.matches("[data-formula-module]")) {
    state.formulaModuleFilter = event.target.value;
    filterToolkitFormulas();
    return;
  }
  const viscosityForm = event.target.closest('[data-form="viscosity-data"]');
  if (viscosityForm) {
    if (event.target.matches("[data-density-preset]")) {
      applyDensityPreset(viscosityForm, event.target.dataset.densityPreset);
    } else if (event.target.matches("[data-density-unit]")) {
      convertDensityUnit(viscosityForm, event.target);
    } else {
      updateViscosityFeedback(viscosityForm);
    }
    return;
  }
  const elasticityForm = event.target.closest('[data-form="elasticity-data"]');
  if (elasticityForm) updateElasticityFeedback(elasticityForm);
  const diffractionForm = event.target.closest('[data-form="diffraction-data"]');
  if (diffractionForm) {
    if (event.target.name === "tubeLengthMm") {
      state.diffractionTubeLengthMm = diffractionFormNumber(diffractionForm, "tubeLengthMm");
      saveState();
    }
    updateDiffractionFeedback(diffractionForm);
    return;
  }
  const pendulumForm = event.target.closest('[data-form="pendulum-data"]');
  if (pendulumForm) {
    state.pendulumVariationMode = pendulumForm.elements.namedItem("variationMode").value;
    updatePendulumFeedback(pendulumForm);
  }
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action } = button.dataset;

  if (action === "open-quiz") {
    state.quizActiveSlug = button.dataset.slug;
    state.quizAnswers = {};
    state.quizLockedQuestionIds = new Set();
    state.quizSubmitted = false;
    state.quizStartedAt = Date.now();
    state.quizFinalScore = null;
    render(true);
    return;
  }
  if (action === "back-quiz") {
    state.quizActiveSlug = null;
    state.quizAnswers = {};
    state.quizLockedQuestionIds = new Set();
    state.quizSubmitted = false;
    state.quizStartedAt = null;
    state.quizFinalScore = null;
    render(true);
    return;
  }
  if (action === "close-quiz-result") {
    button.closest(".quiz-result-overlay")?.remove();
    return;
  }

  if (action === "zoom-lesson-page") {
    if (event.detail === 0 && event.pointerType !== "touch") openLessonPageZoom(button);
    else if (event.detail >= 2 && event.pointerType !== "touch") openLessonPageZoom(button);
    return;
  }

  if (
    action === "lesson-image-zoom-in"
    || action === "lesson-image-zoom-out"
    || action === "lesson-image-zoom-reset"
    || action === "lesson-image-zoom-close"
  ) {
    const dialog = button.closest("[data-zoom-dialog]");
    if (!dialog) return;
    const currentZoom = Number(dialog.dataset.zoom) || 1;
    if (action === "lesson-image-zoom-in") updateLessonImageZoom(dialog, currentZoom + 0.5, true);
    else if (action === "lesson-image-zoom-out") updateLessonImageZoom(dialog, currentZoom - 0.5, true);
    else if (action === "lesson-image-zoom-reset") updateLessonImageZoom(dialog, 1);
    else dialog.close();
    return;
  }

  if (action === "lesson-page-next" || action === "lesson-page-previous") {
    const viewer = button.closest(".lesson-pages");
    if (viewer) turnLessonPage(viewer, action === "lesson-page-next" ? 1 : -1);
    return;
  }

  if (action === "redo-anomalous-viscosity" || action === "accept-anomalous-viscosity") {
    const pending = pendingViscositySubmission;
    const dialog = button.closest("dialog");
    if (!pending || !dialog) {
      console.error("Dialog pengukuran anomali tidak memiliki data percobaan yang menunggu.");
      return;
    }

    pendingViscositySubmission = null;
    dialog.close();
    dialog.remove();
    if (action === "redo-anomalous-viscosity") {
      ["ballDiameterMm", "distanceCm", "fallTimeS"].forEach((name) => {
        const field = pending.form.elements.namedItem(name);
        if (field) field.value = "";
      });
      showViscosityFeedback(
        pending.form,
        "Silakan ulangi pengukuran bola, jarak tempuh, dan waktu jatuh. Riwayat sebelumnya tetap tersimpan.",
        "is-warning"
      );
      pending.form.elements.namedItem("ballDiameterMm").focus();
    } else {
      commitViscosityRecord(
        pending.form,
        pending.record,
        "Percobaan disimpan sesuai pilihan Anda."
      );
    }
    return;
  }

  if (action === "theme") {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    updateThemeButtons();
    if (state.screen === "profile") render();
  } else if (action === "profile-theme") {
    const theme = button.dataset.themeValue;
    if (theme !== "dark" && theme !== "light") {
      console.error("Tema profil yang dipilih tidak tersedia.");
      return;
    }
    state.theme = theme;
    saveState();
    render();
  } else if (action === "weekly-goal") {
    const goal = Number(button.dataset.value);
    if (![1, 2, 3].includes(goal)) {
      console.error("Target belajar mingguan tidak valid.");
      return;
    }
    state.weeklyGoalModules = goal;
    saveState();
    render();
  } else if (action === "toggle-reminders") {
    state.remindersEnabled = !state.remindersEnabled;
    saveState();
    render();
  } else if (action === "toggle-effects") {
    state.effectsEnabled = !state.effectsEnabled;
    saveState();
    render();
  } else if (action === "settings-gravity") {
    const gravity = Number(button.dataset.value);
    if (![9.8, 10].includes(gravity)) {
      console.error("Nilai gravitasi default tidak valid.");
      return;
    }
    state.gravityDefault = gravity;
    state.pendulumGravityReferenceMPerS2 = gravity;
    saveState();
    render();
  } else if (action === "settings-precision") {
    const precision = Number(button.dataset.value);
    if (![2, 3, 4].includes(precision)) {
      console.error("Presisi desimal kalkulator tidak valid.");
      return;
    }
    state.calculatorPrecision = precision;
    saveState();
    render();
  } else if (action === "settings-guide") {
    state.toolkitGuideOpen = !state.toolkitGuideOpen;
    render();
  } else if (action === "open-toolkit") {
    state.activeTab = "materials";
    state.screen = "materials";
    state.toolkitTab = "calculator";
    render(true);
  } else if (action === "export-progress") {
    exportProgress();
  } else if (action === "reset-progress") {
    resetLearningProgress();
  } else if (action === "toggle-avatar-picker") {
    state.avatarPickerOpen = !state.avatarPickerOpen;
    render();
  } else if (action === "edit-profile-name") {
    state.profileEditingName = true;
    render();
    main.querySelector("#profile-display-name").focus();
    main.querySelector("#profile-display-name").select();
  } else if (action === "cancel-profile-name") {
    state.profileEditingName = false;
    render();
  } else if (action === "swap-converter-units") {
    const converterCard = button.closest("[data-converter-card]");
    const from = converterCard && converterCard.querySelector('[data-converter-unit="from"]');
    const to = converterCard && converterCard.querySelector('[data-converter-unit="to"]');
    if (!converterCard || !from || !to) {
      console.error("Kontrol penukar satuan tidak tersedia.");
      return;
    }
    const currentFrom = from.value;
    from.value = to.value;
    to.value = currentFrom;
    updateToolkitConverter(converterCard);
  } else if (action === "apply-converter-example") {
    const converterCard = button.closest("[data-converter-card]");
    const value = converterCard && converterCard.querySelector("[data-converter-value]");
    const from = converterCard && converterCard.querySelector('[data-converter-unit="from"]');
    const to = converterCard && converterCard.querySelector('[data-converter-unit="to"]');
    if (!converterCard || !value || !from || !to) {
      console.error("Contoh konversi tidak memiliki kontrol yang diperlukan.");
      return;
    }
    value.value = button.dataset.exampleValue;
    from.value = button.dataset.exampleFrom;
    to.value = button.dataset.exampleTo;
    updateToolkitConverter(converterCard);
  } else if (action === "copy-converter-result") {
    const value = button.dataset.copyValue;
    if (!value || button.disabled) {
      console.error("Hasil konversi belum tersedia untuk disalin.");
      return;
    }
    void copyToolkitText(value, "Hasil konversi berhasil disalin.");
  } else if (action === "toolkit-tab") {
    const tab = button.dataset.toolkitTab;
    if (!TOOLKIT_TABS.some((item) => item.id === tab)) {
      console.error("Menu Toolkit yang dipilih tidak tersedia.");
      return;
    }
    state.toolkitTab = tab;
    render();
    if (tab === "converter") updateToolkitConverter();
    if (tab === "constants") filterToolkitConstants();
    if (tab === "formulas") filterToolkitFormulas();
  } else if (action === "copy-lab-result") {
    const value = button.dataset.copyValue;
    if (!value || button.disabled) {
      console.error("Hasil statistik belum tersedia untuk disalin.");
      return;
    }
    void copyToolkitText(value, "Hasil x̄ ± Δx berhasil disalin.");
  } else if (action === "copy-constant") {
    const value = button.dataset.copyValue;
    if (!value) {
      console.error("Nilai konstanta untuk disalin kosong.");
      return;
    }
    void copyToolkitConstant(value);
  } else if (action === "skip-name") {
    startLearning("Pelajar");
  } else if (action === "select-avatar") {
    const avatar = button.dataset.avatar;
    if (!AVATARS.some((item) => item.file === avatar)) {
      console.error("Avatar yang dipilih tidak tersedia.");
      return;
    }
    state.avatar = avatar;
    saveState();
    if (state.screen === "profile") {
      state.avatarPickerOpen = false;
      render();
      return;
    }
    main.querySelectorAll(".avatar-option").forEach((option) => {
      const selected = option.dataset.avatar === state.avatar;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
  } else if (action === "edit-name") {
    openProfilePage();
  } else if (action === "tab") {
    const tab = tabs.find((item) => item.id === button.dataset.tab);
    if (!tab) {
      console.error("Tab navigasi tidak tersedia.");
      return;
    }
    if (tab.id === "profile") {
      openProfilePage();
    } else {
      state.activeTab = tab.id;
      state.screen = tab.screen;
      if (tab.id === "materials") state.search = "";
      render(true);
    }
  } else if (action === "show-materials") {
    state.activeTab = "materials";
    state.screen = "library";
    state.search = "";
    render(true);
  } else if (action === "open-material" || action === "lesson-step") {
    const id = Number(button.dataset.id);
    if (!id) return;
    openMaterial(id);
  } else if (action === "start-data") {
    state.screen = "data";
    render(true);
  } else if (action === "finish-viscosity-experiment") {
    const analysis = analyzeViscosityExperiment(state.viscosityRecords, state.viscosityTheoryPaS);
    if (!analysis.quality) {
      console.warn("Ringkasan eksperimen memerlukan minimal empat percobaan pada kondisi yang sama.");
      return;
    }
    if (state.viscositySessionHasNewData) {
      state.experimentSessionsCompleted += 1;
      state.viscositySessionHasNewData = false;
      saveState();
    }
    const messages = EXPERIMENT_FEEDBACK[analysis.quality];
    state.experimentFeedback = messages[Math.floor(Math.random() * messages.length)];
    state.screen = "data-summary";
    render(true);
  } else if (action === "finish-elasticity-experiment") {
    const analysis = analyzeElasticityExperiment(state.elasticityRecords, state.elasticityTheoryPa);
    if (!analysis.quality) {
      console.warn("Ringkasan eksperimen memerlukan nilai E teori yang valid dan minimal satu percobaan Elastisitas.");
      return;
    }
    if (state.elasticitySessionHasNewData) {
      state.experimentSessionsCompleted += 1;
      state.elasticitySessionHasNewData = false;
      saveState();
    }
    const messages = EXPERIMENT_FEEDBACK[analysis.quality];
    state.elasticityExperimentFeedback = messages[Math.floor(Math.random() * messages.length)];
    state.screen = "elasticity-summary";
    render(true);
  } else if (action === "finish-diffraction-experiment") {
    const analysis = electronDiffractionAnalysis(state.diffractionRecords);
    if (!analysis.quality || !analysis.innerRegression || !analysis.outerRegression) {
      console.warn("Ringkasan difraksi elektron memerlukan data pada minimal dua tegangan berbeda.");
      return;
    }
    if (!state.diffractionSessionHasNewData) return;
    state.experimentSessionsCompleted += 1;
    state.diffractionSessionHasNewData = false;
    saveState();
    state.diffractionExperimentFeedback = EXPERIMENT_FEEDBACK[analysis.quality][
      Math.floor(Math.random() * EXPERIMENT_FEEDBACK[analysis.quality].length)
    ];
    state.screen = "diffraction-summary";
    render(true);
  } else if (action === "finish-pendulum-experiment") {
    const analysis = analyzePendulumExperiment(state.pendulumRecords);
    if (!analysis.quality || !state.pendulumSessionHasNewData) {
      console.warn("Ringkasan bandul memerlukan data baru dan regresi positif dari minimal dua panjang tali berbeda.");
      return;
    }
    state.experimentSessionsCompleted += 1;
    state.pendulumSessionHasNewData = false;
    saveState();
    const messages = EXPERIMENT_FEEDBACK[analysis.quality];
    state.pendulumExperimentFeedback = messages[Math.floor(Math.random() * messages.length)];
    state.screen = "pendulum-summary";
    render(true);
  } else if (action === "back-to-elasticity-data") {
    state.screen = "data";
    render(true);
  } else if (action === "back-to-diffraction-data") {
    state.screen = "data";
    render(true);
  } else if (action === "back-to-pendulum-data") {
    state.screen = "data";
    render(true);
  } else if (action === "back-to-data") {
    state.screen = "data";
    render(true);
  } else if (action === "back-to-lesson") {
    state.screen = "lesson";
    render(true);
  } else if (action === "back") {
    state.screen = state.activeTab === "quiz" ? "quiz" : "home";
    render();
  } else if (action === "delete-viscosity-record") {
    deleteViscosityRecord(Number(button.dataset.index));
  } else if (action === "delete-elasticity-record") {
    deleteElasticityRecord(Number(button.dataset.index));
  } else if (action === "delete-diffraction-record") {
    deleteDiffractionRecord(Number(button.dataset.index));
  } else if (action === "delete-pendulum-record") {
    deletePendulumRecord(Number(button.dataset.index));
  } else if (action === "reset-viscosity-records") {
    resetViscosityRecords();
  } else if (action === "reset-elasticity-records") {
    resetElasticityRecords();
  } else if (action === "reset-diffraction-records") {
    resetDiffractionRecords();
  } else if (action === "reset-pendulum-records") {
    resetPendulumRecords();
  } else if (action === "export-viscosity-xlsx") {
    exportViscosityRecords();
  } else if (action === "export-elasticity-xlsx") {
    exportElasticityRecords();
  } else if (action === "export-diffraction-xlsx") {
    exportDiffractionRecords();
  } else if (action === "export-pendulum-xlsx") {
    exportPendulumRecords();
  } else if (action === "complete") {
    state.completed.add(Number(button.dataset.id));
    saveState();
    playInteractionSound();
    render();
  }
});

render();
