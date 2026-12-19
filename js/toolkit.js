const SI_PREFIXES = [
  ["p", "piko", 1e-12],
  ["n", "nano", 1e-9],
  ["μ", "mikro", 1e-6],
  ["m", "mili", 1e-3],
  ["c", "senti", 1e-2],
  ["d", "desi", 1e-1],
  ["", "", 1],
  ["da", "deka", 1e1],
  ["h", "hekto", 1e2],
  ["k", "kilo", 1e3],
  ["M", "mega", 1e6]
];

function prefixedUnits(symbol, name, baseFactor) {
  return SI_PREFIXES.map(([prefix, prefixName, factor]) => [
    `${prefix}${symbol}`,
    prefixName ? `${prefixName}${name}` : name,
    factor * baseFactor
  ]);
}

window.LABORA_TOOLKIT = {
  units: [
    { id: "length", label: "Panjang & skala mikro", units: [...prefixedUnits("m", "meter", 1), ["Å", "angstrom", 1e-10]] },
    { id: "mass", label: "Massa", units: prefixedUnits("g", "gram", 1e-3) },
    { id: "time", label: "Waktu", units: prefixedUnits("s", "detik", 1) },
    { id: "frequency", label: "Frekuensi", units: prefixedUnits("Hz", "hertz", 1) },
    { id: "force", label: "Gaya", units: [...prefixedUnits("N", "newton", 1), ["dyne", "dyne", 1e-5]] },
    { id: "pressure", label: "Tekanan", units: [...prefixedUnits("Pa", "pascal", 1), ["atm", "atmosfer", 101325]] },
    { id: "viscosity", label: "Viskositas dinamis", units: [...prefixedUnits("Pa·s", "pascal detik", 1), ["P", "poise", 0.1], ["cP", "centipoise", 1e-3]] },
    { id: "energy", label: "Energi", units: [...prefixedUnits("J", "joule", 1), ...prefixedUnits("eV", "elektron-volt", 1.602176634e-19)] },
    { id: "charge", label: "Muatan listrik", units: prefixedUnits("C", "coulomb", 1) },
    { id: "resistance", label: "Hambatan listrik", units: prefixedUnits("Ω", "ohm", 1) },
    { id: "capacitance", label: "Kapasitansi", units: prefixedUnits("F", "farad", 1) },
    { id: "inductance", label: "Induktansi", units: prefixedUnits("H", "henry", 1) },
    { id: "angle", label: "Sudut", units: [...prefixedUnits("rad", "radian", 1), ["°", "derajat", Math.PI / 180]] },
    { id: "temperature", label: "Suhu", units: [...prefixedUnits("K", "kelvin", 1), ["°C", "Celsius", 1, 273.15]] }
  ],
  constants: [
    { symbol: "g", name: "Percepatan gravitasi standar", value: "9.80665", unit: "m/s²" },
    { symbol: "G", name: "Konstanta gravitasi universal", value: "6.67430 × 10⁻¹¹", unit: "m³/(kg·s²)", copy: "6.67430e-11" },
    { symbol: "π", name: "Konstanta pi", value: "3.141592653589793", unit: "tanpa satuan", copy: "3.141592653589793" },
    { symbol: "h", name: "Konstanta Planck", value: "6.62607015 × 10⁻³⁴", unit: "J·s", copy: "6.62607015e-34" },
    { symbol: "h", name: "Konstanta Planck", value: "4.135667696 × 10⁻¹⁵", unit: "eV·s", copy: "4.135667696e-15" },
    { symbol: "ħ", name: "Konstanta Planck tereduksi", value: "1.054571817 × 10⁻³⁴", unit: "J·s", copy: "1.054571817e-34" },
    { symbol: "c", name: "Kecepatan cahaya di ruang hampa", value: "299792458", unit: "m/s" },
    { symbol: "e", name: "Muatan elementer elektron", value: "1.602176634 × 10⁻¹⁹", unit: "C", copy: "1.602176634e-19" },
    { symbol: "kₑ", name: "Konstanta Coulomb", value: "8.9875517862 × 10⁹", unit: "N·m²/C²", copy: "8.9875517862e9" },
    { symbol: "mₑ", name: "Massa diam elektron", value: "9.1093837015 × 10⁻³¹", unit: "kg", copy: "9.1093837015e-31" },
    { symbol: "Rₕ", name: "Konstanta Rydberg", value: "1.097373156816 × 10⁷", unit: "m⁻¹", copy: "1.097373156816e7" },
    { symbol: "σ", name: "Konstanta Stefan–Boltzmann", value: "5.670374419 × 10⁻⁸", unit: "W/(m²·K⁴)", copy: "5.670374419e-8" },
    { symbol: "b", name: "Konstanta pergeseran Wien", value: "2.897771955 × 10⁻³", unit: "m·K", copy: "2.897771955e-3" },
    { symbol: "kB", name: "Konstanta Boltzmann", value: "1.380649 × 10⁻²³", unit: "J/K", copy: "1.380649e-23" },
    { symbol: "ε₀", name: "Permitivitas ruang hampa", value: "8.8541878188 × 10⁻¹²", unit: "F/m", copy: "8.8541878188e-12" },
    { symbol: "μ₀", name: "Permeabilitas vakum", value: "1.25663706127 × 10⁻⁶", unit: "N/A²", copy: "1.25663706127e-6" }
  ],
  formulas: [
    { id: 1, equations: ["vₜ = s/t", "η = 2r²g(ρᵦ − ρ_f)/(9vₜ)"], variables: "r: jari-jari bola (m); ρᵦ, ρ_f: massa jenis bola dan fluida (kg/m³); g: percepatan gravitasi (m/s²); s: jarak tempuh (m); t: waktu (s); η: viskositas dinamis (Pa·s).", note: "Berlaku untuk bola jatuh dalam aliran laminar (hukum Stokes) dengan ρᵦ > ρ_f." },
    { id: 2, equations: ["k = F/Δx", "σ = F/A", "ε = ΔL/L₀", "Y = σ/ε = FL₀/(AΔL)"], variables: "F: gaya (N); Δx, ΔL, L₀: perubahan dan panjang awal (m); A: luas penampang (m²); k: konstanta pegas (N/m); σ: tegangan (Pa); ε: regangan (tanpa satuan); Y: Modulus Young (Pa).", note: "Hubungan tegangan–regangan berlaku pada daerah elastis linear." },
    { id: 3, equations: ["T = 2π√(L/g)", "g = 4π²L/T²"], variables: "L: panjang tali (m); T: periode satu ayunan (s); g: percepatan gravitasi (m/s²).", note: "Pendekatan bandul ideal untuk simpangan sudut kecil." },
    { id: 4, equations: ["λ = h/√(2mₑ·e·V)"], variables: "λ: panjang gelombang de Broglie (m); h: konstanta Planck (J·s); mₑ: massa elektron (kg); e: muatan elementer (C); V: tegangan pemercepat (V).", note: "Persamaan ini memakai pendekatan nonrelativistik untuk elektron yang dipercepat dari keadaan diam." },
    { id: 5, equations: ["v̄ = Δx/Δt", "a = Δv/Δt", "p = mv̄"], variables: "Δx: perpindahan (m); Δt: selang waktu (s); v̄: kecepatan rata-rata (m/s); Δv: perubahan kecepatan (m/s); a: percepatan (m/s²); m: massa (kg); p: momentum (kg·m/s)." },
    { id: 6, equations: ["x̄ = (1/N)Σxᵢ", "s = √[Σ(xᵢ − x̄)²/(N − 1)]", "Δx = s/√N", "uᵣ = (Δx/|x̄|) × 100%"], variables: "xᵢ: hasil pengukuran ke-i; x̄: nilai rata-rata; s: simpangan baku sampel; Δx: ketidakpastian rata-rata; N: jumlah data; uᵣ: ketidakpastian relatif. xᵢ, x̄, s, dan Δx memiliki satuan yang sama.", note: "Jika x̄ = 0, ketidakpastian relatif tidak terdefinisi." },
    { id: 7, equations: ["a = [(m₂ − m₁)/(m₁ + m₂)]g", "T = [2m₁m₂/(m₁ + m₂)]g"], variables: "m₁, m₂: massa beban (kg); g: percepatan gravitasi (m/s²); a: percepatan sistem (m/s²); T: tegangan tali (N).", note: "Asumsikan tali dan katrol ideal; arah percepatan pada bentuk ini menganggap m₂ > m₁." },
    { id: 8, equations: ["v = √(F/μ)", "fₙ = nv/(2L)"], variables: "F: tegangan dawai (N); μ: massa per panjang (kg/m); v: cepat rambat (m/s); L: panjang dawai (m); n: nomor harmonik; fₙ: frekuensi harmonik ke-n (Hz).", note: "Frekuensi harmonik ini untuk dawai yang terikat pada kedua ujung." },
    { id: 9, equations: ["1/f = 1/sₒ + 1/sᵢ", "m = hᵢ/hₒ = −sᵢ/sₒ", "n₁ sin θ₁ = n₂ sin θ₂"], variables: "f: jarak fokus (m); sₒ, sᵢ: jarak benda dan bayangan (m); hₒ, hᵢ: tinggi benda dan bayangan (m); m: perbesaran; n₁, n₂: indeks bias; θ₁, θ₂: sudut terhadap garis normal (°).", note: "Persamaan lensa menggunakan lensa tipis dan konvensi tanda untuk jarak." },
    { id: 10, equations: ["d = 1/(1000N)", "mλ = d sin θ  →  λ = d sin θ/m"], variables: "N: kerapatan garis kisi (garis/mm); d: jarak antar garis (m); m: orde terang; λ: panjang gelombang (m); θ: sudut difraksi (°).", note: "Sudut θ diukur dari garis normal kisi." },
    { id: 11, equations: ["Rₛ = R₁ + R₂", "Rₚ = (R₁R₂)/(R₁ + R₂)", "I = V/R", "Vₒᵤₜ = VᵢₙR₂/(R₁ + R₂)"], variables: "R₁, R₂, Rₛ, Rₚ: hambatan (Ω); V, Vᵢₙ, Vₒᵤₜ: tegangan (V); I: arus (A). Pembagi tegangan menganggap keluaran diambil pada R₂." },
    { id: 12, equations: ["Xₗ = 2πfL", "X꜀ = 1/(2πfC)", "Z = √[R² + (Xₗ − X꜀)²]", "φ = tan⁻¹[(Xₗ − X꜀)/R]", "f₀ = 1/(2π√LC)"], variables: "R, Xₗ, X꜀, Z: hambatan, reaktansi, dan impedansi (Ω); f, f₀: frekuensi dan frekuensi resonansi (Hz); L: induktansi (H); C: kapasitansi (F); φ: sudut fase (°).", note: "Rumus impedansi dan fase di atas untuk rangkaian RLC seri." },
    { id: 13, equations: ["Aᵥ = −R_f/R_in  (inverting)", "Aᵥ = 1 + R_f/R_in  (non-inverting)", "Vₒᵤₜ = AᵥVᵢₙ"], variables: "Aᵥ: penguatan tegangan (tanpa satuan); R_f: hambatan umpan balik (Ω); R_in: hambatan masukan (Ω); Vᵢₙ, Vₒᵤₜ: tegangan masukan dan keluaran (V).", note: "Model op-amp ideal; keluaran belum mencapai batas saturasi." },
    { id: 14, equations: ["Eγ = hf = hc/λ", "Kₘₐₓ = hf − Φ", "f₀ = Φ/h"], variables: "Eγ, Kₘₐₓ, Φ: energi foton, energi kinetik maksimum, dan fungsi kerja (J); h: konstanta Planck (J·s); f, f₀: frekuensi foton dan frekuensi ambang (Hz); λ: panjang gelombang (m).", note: "Emisi elektron terjadi jika energi foton memenuhi hf ≥ Φ." },
    { id: 15, equations: ["λₘₐₓ = b/T", "P = εσAT⁴"], variables: "λₘₐₓ: panjang gelombang puncak (m); b: konstanta pergeseran Wien (m·K); T: suhu absolut (K); P: daya radiasi total (W); ε: emisivitas; σ: konstanta Stefan–Boltzmann (W·m⁻²·K⁻⁴); A: luas permukaan (m²).", note: "P menyatakan daya yang dipancarkan; daya bersih ke lingkungan memerlukan suhu lingkungan." },
    { id: 16, equations: ["1/λ = Rₕ(1/n₁² − 1/n₂²),  n₂ > n₁"], variables: "λ: panjang gelombang foton (m); Rₕ: konstanta Rydberg (m⁻¹); n₁, n₂: bilangan kuantum utama. Deret Lyman: n₁ = 1; Balmer: n₁ = 2; Paschen: n₁ = 3." }
  ]
};
