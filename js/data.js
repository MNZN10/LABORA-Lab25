/* =========================================================
   DATA MATERI
   Ubah judul, subjudul, ikon, logo, dan isi untuk mengedit materi.
   Logo menggunakan path relatif dari folder web_labora.
   ========================================================= */
window.LABORA_MATERIALS = [
  { id: 1, title: "Viskositas", subtitle: "Kekentalan fluida", icon: "💧", logo: "logo_materi/viskositas.webp", content: "Isi materi 1 ditulis di sini...\n\nGunakan paragraf baru untuk memisahkan bagian. Anda dapat mengganti teks contoh ini dengan materi pembelajaran.", pageImageDirectory: "materi/viskositas", pageImageCount: 4 },
  { id: 2, title: "Elastisitas", subtitle: "Sifat elastis benda", icon: "🪀", logo: "logo_materi/elastisitas.webp", content: "Isi materi 2 ditulis di sini...\n\nTambahkan penjelasan dan contoh agar materi mudah dipahami.", pageImageDirectory: "materi/elastisitas", pageImageCount: 5 },
  { id: 3, title: "Bandul", subtitle: "Gerak harmonik sederhana", icon: "🕰️", logo: "logo_materi/bandul.webp", content: "Eksperimen bandul sederhana menguji hubungan periode dengan panjang tali, massa beban, dan sudut simpangan awal.\n\nPeriode dihitung dari waktu rata-rata untuk n ayunan: T = t_avg/n. Kuadrat periode T² diregresikan terhadap panjang tali L dalam meter. Dari slope diperoleh gravitasi g_grafik = 4π²/slope, sedangkan gravitasi tiap pengukuran dihitung dengan g_exp = 4π²L/T².\n\nPada pendekatan sudut kecil (θ < 15°), periode bandul ideal hampir tidak dipengaruhi massa maupun besar sudut awal. Untuk simpangan lebih besar, koreksi amplitudo menyebabkan periode meningkat.", pageImageDirectory: "materi/bandul", pageImageCount: 5 },
  { id: 4, title: "Difraksi Elektron", subtitle: "Pola difraksi elektron", icon: "⚛️", logo: "logo_materi/difraksielektron.webp", content: "Eksperimen ini menguji sifat gelombang elektron melalui pola cincin difraksi pada layar.\n\nPanjang gelombang de Broglie dihitung dengan λ = h/√(2meV), dengan tegangan V dalam volt. Dari geometri layar, sudut Bragg dihitung sebagai θ = ½ arctan(D/(2L)), dengan D diameter cincin dan L jarak target ke layar. Jarak antarbidang kristal orde pertama mengikuti hukum Bragg, d = λ/(2 sin θ).\n\nBandingkan rata-rata jarak kisi hasil pengukuran dengan nilai referensi, dan amati regresi diameter cincin terhadap 1/√V.", pageImageDirectory: "materi/difraksi-elektron", pageImageCount: 3 },
  { id: 5, title: "Kereta Dinamika", subtitle: "Gerak dan dinamika kereta", icon: "🚃", logo: "logo_materi/kereta dinamika.webp", content: "Materi kereta dinamika tersedia dalam PDF.", pageImageDirectory: "materi/kereta-dinamika", pageImageCount: 5 },
  { id: 6, title: "Pengukuran dan Ketidakpastian", subtitle: "Dasar pengukuran dan analisis ketidakpastian", icon: "📏", logo: "logo_materi/pengukuran dan ketidakpastian.webp", content: "Materi pengukuran dan ketidakpastian tersedia dalam PDF.", pageImageDirectory: "materi/pengukuran-dan-ketidakpastian", pageImageCount: 5 },
  { id: 7, title: "Pesawat Atwood", subtitle: "Hukum Newton pada sistem katrol", icon: "⚙️", content: "Isi materi 7 ditulis di sini..." },
  { id: 8, title: "Gelombang Stasioner", subtitle: "Gelombang berdiri pada tali", icon: "〰️", content: "Isi materi 8 ditulis di sini..." },
  { id: 9, title: "Lensa & Pembiasan", subtitle: "Pembiasan cahaya dan lensa", icon: "🔍", content: "Isi materi 9 ditulis di sini..." },
  { id: 10, title: "Kisi Difraksi", subtitle: "Pola difraksi pada kisi", icon: "🌈", content: "Isi materi 10 ditulis di sini..." },
  { id: 11, title: "Hukum Ohm & Kirchhoff", subtitle: "Tegangan dan arus pada rangkaian", icon: "🔌", content: "Isi materi 11 ditulis di sini..." },
  { id: 12, title: "Rangkaian RLC", subtitle: "Resonansi rangkaian listrik", icon: "📡", content: "Isi materi 12 ditulis di sini..." },
  { id: 13, title: "Penguat Op-Amp", subtitle: "Penguat operasional", icon: "📈", content: "Isi materi 13 ditulis di sini..." },
  { id: 14, title: "Efek Fotolistrik", subtitle: "Energi kuantum dan emisi elektron", icon: "⚡", content: "Isi materi 14 ditulis di sini..." },
  { id: 15, title: "Radiasi Benda Hitam", subtitle: "Radiasi termal benda hitam", icon: "🌡️", content: "Isi materi 15 ditulis di sini..." },
  { id: 16, title: "Spektrum Hidrogen", subtitle: "Garis spektrum atom hidrogen", icon: "🌌", content: "Isi materi 16 ditulis di sini..." }
];
