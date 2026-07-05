/* ---------- data: pengalaman akademik ---------- */
const akademik = [
  {role:"Asisten Tutorial Aljabar Linier", year:"2026"},
  {role:"Koordinator Asisten Fisika Dasar", year:"2025"},
  {role:"Kerja Praktik", org:"PLN (PERSERO) UP3 METRO", year:"Jun–Jul 2025"},
  {role:"Asisten Praktikum Pengantar Komputer dan Software 1", year:"2023–2024"},
  {role:"Asisten Praktikum Dasar-dasar Pemrograman", year:"2024"},
  {role:"Asisten Praktikum Analisa Data", year:"2024"},
  {role:"Asisten Tutorial Matematika Dasar 1A & 2B", year:"2023–2025"},
  {role:"Asisten Tutorial Kalkulus Peubah Banyak", year:"2024"},
  {role:"Asisten Tutorial Aljabar Linear Elementer", year:"2024"},
  {role:"Asisten Praktikum Simulasi dan Komputasi Matematika", year:"2025"},
  {role:"Asisten Praktikum Fisika Dasar", year:"2023–2025"},
];
const colA = document.getElementById('ledgerColA');
const colB = document.getElementById('ledgerColB');
akademik.forEach((item,i)=>{
  const el = document.createElement('div');
  el.className='ledger-item';
  el.innerHTML = `<div><div class="ledger-role">${item.role}</div><div class="ledger-org">${item.org||'Institut Teknologi Sumatera'}</div></div><div class="ledger-year">${item.year}</div>`;
  (i%2===0?colA:colB).appendChild(el);
});

/* ---------- data: projek ---------- */
const icon = (name)=>{
  const c = 'var(--rose-soft)', t='var(--teal)', ink='rgba(239,232,216,.5)';
  const svgs = {
    growth: `<svg viewBox="0 0 200 100"><path d="M10,85 C 40,84 60,70 80,45 C 100,20 130,10 190,8" fill="none" stroke="${c}" stroke-width="2.5"/><line x1="10" y1="90" x2="190" y2="90" stroke="${ink}"/><line x1="10" y1="10" x2="10" y2="90" stroke="${ink}"/></svg>`,
    plate: `<svg viewBox="0 0 200 100"><circle cx="100" cy="50" r="38" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="8 6"/><path d="M100,12 L100,50 L134,68" stroke="${t}" stroke-width="2"/></svg>`,
    triangle: `<svg viewBox="0 0 200 100"><polygon points="100,14 40,85 160,85" fill="none" stroke="${c}" stroke-width="2.5"/><circle cx="100" cy="61.3" r="26" fill="none" stroke="${t}" stroke-width="1.5" stroke-dasharray="4 4"/></svg>`,
    scatter: `<svg viewBox="0 0 200 100"><line x1="20" y1="85" x2="190" y2="85" stroke="${ink}"/><line x1="20" y1="10" x2="20" y2="85" stroke="${ink}"/><circle cx="45" cy="70" r="3" fill="${c}"/><circle cx="70" cy="55" r="3" fill="${c}"/><circle cx="95" cy="60" r="3" fill="${c}"/><circle cx="115" cy="40" r="3" fill="${c}"/><circle cx="140" cy="35" r="3" fill="${c}"/><circle cx="165" cy="20" r="3" fill="${c}"/><line x1="40" y1="75" x2="170" y2="18" stroke="${t}" stroke-width="1.5"/></svg>`,
    eigen: `<svg viewBox="0 0 200 100"><line x1="100" y1="50" x2="100" y2="50" stroke="${ink}"/><line x1="20" y1="85" x2="180" y2="85" stroke="${ink}"/><line x1="30" y1="90" x2="30" y2="10" stroke="${ink}"/><path d="M30,85 L110,35" stroke="${c}" stroke-width="2.5" marker-end="url(#arrow)"/><path d="M30,85 L150,60" stroke="${t}" stroke-width="2.5" marker-end="url(#arrow2)"/><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="${c}"/></marker><marker id="arrow2" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="${t}"/></marker></defs></svg>`,
    logistic: `<svg viewBox="0 0 200 100"><line x1="15" y1="88" x2="190" y2="88" stroke="${ink}"/><path d="M15,80 C 60,78 80,55 100,40 C 120,25 150,18 190,17" fill="none" stroke="${c}" stroke-width="2.5"/><line x1="15" y1="17" x2="190" y2="17" stroke="${ink}" stroke-dasharray="3 4"/></svg>`,
    pendulum: `<svg viewBox="0 0 200 100"><line x1="100" y1="10" x2="100" y2="10" stroke="${ink}"/><path d="M100,10 L60,80" stroke="${ink}" stroke-width="1.5"/><path d="M100,10 L140,78" stroke="${c}" stroke-width="2"/><circle cx="140" cy="78" r="8" fill="${c}"/><path d="M60,88 A 40 15 0 0 1 140 88" fill="none" stroke="${t}" stroke-dasharray="3 4"/></svg>`,
    dashboard: `<svg viewBox="0 0 200 100"><rect x="20" y="55" width="24" height="32" fill="${c}"/><rect x="55" y="35" width="24" height="52" fill="${t}"/><rect x="90" y="20" width="24" height="67" fill="${c}"/><rect x="125" y="45" width="24" height="42" fill="${t}"/><rect x="160" y="30" width="24" height="57" fill="${c}"/></svg>`,
    lstm: `<svg viewBox="0 0 200 100"><circle cx="30" cy="30" r="7" fill="${c}"/><circle cx="30" cy="70" r="7" fill="${c}"/><circle cx="100" cy="20" r="7" fill="${t}"/><circle cx="100" cy="50" r="7" fill="${t}"/><circle cx="100" cy="80" r="7" fill="${t}"/><circle cx="170" cy="35" r="7" fill="${c}"/><circle cx="170" cy="65" r="7" fill="${c}"/><g stroke="${ink}" stroke-width="1"><line x1="30" y1="30" x2="100" y2="20"/><line x1="30" y1="30" x2="100" y2="50"/><line x1="30" y1="70" x2="100" y2="50"/><line x1="30" y1="70" x2="100" y2="80"/><line x1="100" y1="20" x2="170" y2="35"/><line x1="100" y1="50" x2="170" y2="35"/><line x1="100" y1="50" x2="170" y2="65"/><line x1="100" y1="80" x2="170" y2="65"/></g></svg>`,
    crossing: `<svg viewBox="0 0 200 100"><g fill="${c}"><rect x="20" y="20" width="20" height="60"/><rect x="50" y="20" width="20" height="60"/><rect x="80" y="20" width="20" height="60"/><rect x="110" y="20" width="20" height="60"/><rect x="140" y="20" width="20" height="60"/><rect x="170" y="20" width="15" height="60"/></g><circle cx="100" cy="10" r="4" fill="${t}"/></svg>`,
    spring: `<svg viewBox="0 0 200 100"><line x1="20" y1="20" x2="20" y2="80" stroke="${ink}"/><path d="M20,25 L35,32 L20,39 L35,46 L20,53 L35,60 L20,67 L35,74 L20,80" fill="none" stroke="${c}" stroke-width="2"/><rect x="35" y="45" width="70" height="20" fill="none" stroke="${t}" stroke-width="2"/><circle cx="55" cy="70" r="8" fill="none" stroke="${t}"/><circle cx="90" cy="70" r="8" fill="none" stroke="${t}"/></svg>`,
    iot: `<svg viewBox="0 0 200 100"><rect x="80" y="35" width="40" height="30" fill="none" stroke="${t}" stroke-width="2"/><path d="M100,35 C 90,20 70,20 65,10" fill="none" stroke="${c}" stroke-width="1.5"/><path d="M60,20 A 25 25 0 0 1 100,10" fill="none" stroke="${c}" stroke-width="1.5"/><path d="M50,30 A 45 45 0 0 1 100,-2" fill="none" stroke="${c}" stroke-width="1.5" opacity=".5"/><path d="M30,80 L60,80 L70,55 L85,95 L100,65 L115,80 L170,80" fill="none" stroke="${c}" stroke-width="2"/></svg>`,
    bill: `<svg viewBox="0 0 200 100"><line x1="15" y1="85" x2="190" y2="85" stroke="${ink}"/><path d="M15,70 L45,65 L75,72 L105,50 L135,55 L165,30 L190,25" fill="none" stroke="${c}" stroke-width="2"/><path d="M15,75 L45,70 L75,78 L105,60 L135,63 L165,45 L190,40" fill="none" stroke="${t}" stroke-width="1.5" stroke-dasharray="4 3"/></svg>`,
    stock: `<svg viewBox="0 0 200 100"><line x1="15" y1="85" x2="190" y2="85" stroke="${ink}"/><path d="M15,60 L35,50 L55,68 L75,35 L95,45 L115,20 L135,38 L155,15 L175,28 L190,10" fill="none" stroke="${c}" stroke-width="2"/><path d="M15,65 L35,60 L55,62 L75,45 L95,50 L115,32 L135,42 L155,25 L175,32 L190,18" fill="none" stroke="${t}" stroke-width="1.5" stroke-dasharray="3 3"/></svg>`,
  };
  return svgs[name] || svgs.growth;
};

const projects = [
  {y:"2024", title:"Model Pertumbuhan untuk Pola Pertumbuhan Ragi pada Fermentasi Kulit Singkong", icon:"growth", img:"assets/proj/ragi.png",
   desc:"Membangun model matematika untuk mempelajari pola pertumbuhan ragi selama fermentasi kulit singkong. Data eksperimen diolah menggunakan pendekatan kurva pertumbuhan mikroba, seperti model Logistic dan Gompertz, untuk menggambarkan fase lag, eksponensial, dan stasioner. Simulasi memprediksi jumlah populasi ragi dengan cukup akurat berdasarkan waktu fermentasi, berkontribusi pada optimalisasi proses bioteknologi pangan berbasis limbah kulit singkong."},
  {y:"2024", title:"Replika Piring Pecah", icon:"plate", img:"assets/proj/piring.png",
   desc:"Merekonstruksi bentuk asli piring yang pecah dengan pendekatan matematika dan geometri. Melalui pengukuran panjang busur, sudut pusat, serta keliling pecahan, tim menentukan jari-jari dan bentuk awal piring dengan menggabungkan konsep trigonometri dan geometri lingkaran untuk menyelesaikan masalah praktis rekonstruksi objek pecah."},
  {y:"2024", title:"Segitiga Sama Sisi: Bukti Nyata Postulat Euclid 5", icon:"postulat", img:"assets/proj/postulat.png",
   desc:"Membuktikan postulat kelima Euclid melalui konstruksi segitiga sama sisi dan analisis sudut interior secara geometris, memanfaatkan sifat-sifat dasar segitiga dan vektor arah. Proyek menunjukkan bagaimana prinsip matematika klasik dapat dibuktikan secara visual."},
  {y:"2023", title:"Analisis Pengaruh Jumlah Wisatawan Mancanegara di Bali Terhadap Peningkatan Devisa Pariwisata Indonesia (Regresi Linear & Korelasi)",icon:"wisatawan", img:"assets/proj/wisatawan.png",
   desc:"Menganalisis hubungan antara jumlah wisatawan mancanegara ke Bali dan peningkatan devisa pariwisata Indonesia menggunakan regresi linear sederhana dan analisis korelasi. Data instansi resmi dianalisis secara kuantitatif untuk menghasilkan model prediktif yang menunjukkan hubungan signifikan antar variabel, berguna sebagai dasar pengambilan kebijakan sektor pariwisata."},
  {y:"2024", title:"Penerapan Nilai Eigen dan Vektor Eigen dalam Menentukan Prioritas Faktor Penentu Pemilihan Cafe/Restaurant di Sekitar ITERA", icon:"eigen", img:"assets/proj/eigen.png",
   desc:"Menerapkan konsep nilai eigen dan vektor eigen dari Teori Matriks untuk menentukan faktor-faktor yang memengaruhi pemilihan kafe atau restoran di sekitar kampus ITERA, menggunakan metode Analytical Hierarchy Process (AHP) berdasarkan survei responden mengenai harga, rasa, lokasi, dan suasana."},
  {y:"2024", title:"Analisis Model Pertumbuhan Logistik Untuk Memprediksi Jumlah Penduduk Miskin di Kabupaten Probolinggo", icon:"logistik", img:"assets/proj/logistik.png",
   desc:"Menganalisis dan memodelkan pertumbuhan jumlah penduduk miskin di Kabupaten Probolinggo menggunakan model logistik. Model diaplikasikan untuk memprediksi tren serta mengidentifikasi faktor-faktor yang memengaruhi dinamika perubahan jumlah penduduk miskin, sebagai bahan pertimbangan kebijakan penanggulangan kemiskinan."},
  {y:"2023", title:"Simulasi Gerak Pendulum Dengan Variasi Gravitasi Planet dan Bulan di Tata Surya", icon:"pendulum", img:"assets/proj/pendulum.png",
   desc:"Mensimulasikan gerak pendulum pada berbagai gaya gravitasi planet dan bulan di tata surya melalui persamaan diferensial gerak pendulum sederhana. Simulasi interaktif berbasis web memungkinkan pengguna memilih parameter seperti gravitasi, panjang tali, massa bandul, dan jenis planet/bulan, meningkatkan pemahaman visual terhadap dinamika gerak osilasi."},
  {y:"2023", title:"Dasboard Komoditas Pangan Provinsi Papua", icon:"dashboard", img:"assets/proj/dashboard.png",
   desc:"Visualisasi data harga komoditas pangan Provinsi Papua dalam bentuk dashboard interaktif berbasis web, mencakup harga tertinggi dan terendah dari berbagai komoditas seperti beras dan cabai pada rentang waktu tertentu, dilengkapi grafik garis, diagram lingkaran, serta peta interaktif untuk memudahkan pemangku kebijakan dan masyarakat umum memahami tren harga."},
  {y:"2025", title:"Model Prediksi Produksi Padi Provinsi Lampung Menggunakan Metode Long Short-Term Memory (LSTM)", icon:"lstm", img:"assets/proj/lstm_padi.png",
   desc:"Membangun model prediksi produksi padi di Provinsi Lampung menggunakan metode Long Short-Term Memory (LSTM), memanfaatkan data historis produksi padi beserta variabel pendukung seperti curah hujan, kelembapan, dan suhu rata-rata untuk menghasilkan prediksi yang membantu perencanaan ketahanan pangan dan pengambilan keputusan."},
  {y:"2025", title:"Analisis Risiko Kecelakaan Pejalan Kaki Akibat Kecelakaan Kendaraan Terhadap Penempatan Zebra Cross di ITERA", icon:"crossing", img:"assets/proj/zebra.png",
   desc:"Menganalisis risiko kecelakaan pejalan kaki yang disebabkan oleh kecelakaan kendaraan, khususnya terkait penempatan zebra cross di lingkungan kampus ITERA. Penelitian mengidentifikasi faktor-faktor risiko, mengevaluasi efektivitas penempatan zebra cross saat ini, dan merekomendasikan peningkatan keselamatan pejalan kaki di lingkungan kampus."},
  {y:"2025", title:"Analisis Sistem Dinamik Orde Dua Pada Suspensi Traktor Menggunakan Model Massa-Pegas Untuk Mendukung Pembajakan Sawah dalam Program Ketahanan Pangan", icon:"spring", img:"assets/proj/traktor.png",
   desc:"Menganalisis sistem dinamik orde dua pada suspensi traktor dengan pendekatan model massa-pegas untuk memahami dan mengoptimalkan performa suspensi traktor, khususnya dalam konteks pembajakan sawah, guna mendukung peningkatan efisiensi dan efektivitas proses pertanian dalam program ketahanan pangan."},
  {y:"2025", title:"Simulasi Sistem IoT pada Antisipasi Kebakaran Trafo", icon:"iot", img:"assets/proj/iot.png",
   desc:"Membangun simulasi sistem Internet of Things (IoT) yang mendeteksi potensi kebakaran pada trafo (transformator) listrik secara real-time. Sistem dirancang untuk memantau suhu trafo, dan ketika nilai terdeteksi melebihi ambang batas tertentu (overheat), sistem mengirimkan notifikasi peringatan melalui email sebagai bentuk antisipasi dini terhadap risiko kebakaran instalasi listrik."},
  {y:"2025", title:"Prediksi Total Tagihan Listrik Pelanggan Tarif P1 ULP Sukadana Menggunakan Metode Long Short-Term Memory (LSTM)", icon:"bill", img:"assets/proj/tagihan.png",
   desc:"Dikembangkan selama Kerja Praktik di PT PLN (Persero) UP3 Metro, proyek ini memprediksi total tagihan listrik pelanggan tarif P1 menggunakan metode LSTM. Model dibangun dengan mengidentifikasi pola konsumsi tagihan listrik dari data historis pada periode mendatang, mencakup eksplorasi data, preprocessing, normalisasi, pelatihan model, serta evaluasi tingkat akurasi model — menghasilkan prediksi yang andal untuk mendukung perencanaan pendapatan dan konsumsi energi PT PLN (Persero)."},
  {y:"2026", title:"Prediksi Harga Saham pada Indeks LQ45 Menggunakan Hybrid Long Short-Term Memory (LSTM) dengan Algoritma Evolusi Diferensial (AED)", icon:"stock", img:"assets/proj/saham.png",
   desc:"Skripsi yang mengembangkan model prediksi harga saham perusahaan tergabung Indeks LQ45 menggunakan Hybrid Long Short-Term Memory (LSTM) dengan Algoritma Evolusi Diferensial (AED). AED digunakan untuk mengoptimalkan parameter LSTM guna meningkatkan akurasi prediksi, mencakup proses preprocessing data, pelatihan model, optimasi, serta evaluasi performa — menunjukkan penerapan deep learning dan algoritma optimasi dalam analisis data keuangan untuk mendukung keputusan investasi. Okt 2025 – Mei 2026."},
];

const grid = document.getElementById('projGrid');
projects.forEach((p,i)=>{
  const card = document.createElement('div');
  card.className='proj-card';
  card.dataset.year = p.y;
  const visual = p.img
    ? `<img src="${p.img}" alt="${p.title}" loading="lazy">`
    : icon(p.icon);
  card.innerHTML = `
    <div class="proj-icon${p.img ? ' has-photo' : ''}">${visual}</div>
    <div class="proj-year">${p.y}</div>
    <h3>${p.title}</h3>
    <div class="proj-desc">${p.desc}</div>
    <div class="proj-toggle"><span class="plus">+</span> <span class="label">Baca detail</span></div>
  `;
  card.addEventListener('click', ()=>{
    const willOpen = !card.classList.contains('open');
    card.classList.toggle('open');
    card.querySelector('.proj-toggle .label').textContent = willOpen ? 'Sembunyikan detail' : 'Baca detail';
  });
  grid.appendChild(card);
});

/* ---------- filters ---------- */
document.getElementById('filters').addEventListener('click', (e)=>{
  const btn = e.target.closest('.filter-btn');
  if(!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const yr = btn.dataset.year;
  document.querySelectorAll('.proj-card').forEach(card=>{
    const show = yr==='all' || card.dataset.year===yr || (yr==='2026' && card.dataset.year==='2025');
    card.classList.toggle('hide', !(yr==='all' || card.dataset.year===yr));
  });
});

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); } });
},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* ---------- active dot nav ---------- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#dotnav a');
const navObs = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navLinks.forEach(l=>l.classList.remove('active'));
      const link = document.querySelector(`#dotnav a[href="#${entry.target.id}"]`);
      if(link) link.classList.add('active');
    }
  });
},{threshold:0.5});
sections.forEach(s=>navObs.observe(s));

/* ---------- mobile menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
menuToggle.addEventListener('click', ()=> mobileMenu.classList.add('open'));
closeMenu.addEventListener('click', ()=> mobileMenu.classList.remove('open'));
mobileMenu.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> mobileMenu.classList.remove('open')));

/* ---------- copy to clipboard ---------- */
['emailCard','phoneCard'].forEach(id=>{
  const el = document.getElementById(id);
  el.addEventListener('click', (e)=>{
    const text = el.dataset.copy;
    if(navigator.clipboard){
      navigator.clipboard.writeText(text).then(()=>{
        const flag = el.querySelector('.copy-flag');
        flag.classList.add('show');
        setTimeout(()=>flag.classList.remove('show'), 1400);
      });
    }
  });
});
