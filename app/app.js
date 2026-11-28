// Statistik Nusantara — router hash dan semua halaman.
// Rute: #/ (Beranda) #/penduduk #/ekonomi #/kerja #/pendidikan #/provinsi #/tren #/sumber

import { POPULATION, GDP, INFLATION, UNEMPLOYMENT, POVERTY, GDP_SECTORS, AGE_GROUPS, EMPLOYMENT_SECTORS, PROVINCES, EDUCATION, KPI, SOURCES } from './data.js';
import { barChart, lineChart, hbarChart } from './charts.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-route]')];

function kpiCard(k) {
  return `<a class="kpi" href="${k.route}"><span class="kpi-label">${k.label}</span><span class="kpi-value">${k.value}</span><span class="kpi-note">${k.note}</span></a>`;
}

function card(title, body, note = '') {
  return `<section class="card"><h2>${title}</h2>${body}${note ? `<p class="source">${note}</p>` : ''}</section>`;
}

function provinceRows(list) {
  return list.map((p) => `<tr><td>${p.name}</td><td>${p.pop.toLocaleString('id-ID')}</td><td>${p.poverty.toLocaleString('id-ID')}%</td><td>${p.unemp.toLocaleString('id-ID')}%</td><td>Rp${p.gdpPerCapita.toLocaleString('id-ID')} jt</td></tr>`).join('');
}

function homeView() {
  return `
  <section class="hero">
    <p class="eyebrow">Statistik resmi Indonesia · diperbarui 2025</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Penduduk, ekonomi, pekerjaan, dan pendidikan dari satu tempat — angka nyata dari Badan Pusat Statistik, lengkap dengan sumber dan tahunnya, bisa dijelajahi lewat grafik dan tabel.</p>
    <div class="hero-actions"><a class="btn" href="#/provinsi">Bandingkan provinsi</a><a class="btn ghost" href="#/tren">Lihat tren 2020–2024</a></div>
  </section>
  <div class="kpi-grid">${KPI.map(kpiCard).join('')}</div>
  <div class="grid-2">
    ${card('Pertumbuhan ekonomi 2020–2024', lineChart({ data: GDP, valueKey: 'growth', labelKey: 'year', unit: '%' }), 'Sumber: BPS, Berita Resmi Statistik pertumbuhan ekonomi.')}
    ${card('Penduduk Indonesia 2020–2024 (juta jiwa)', barChart({ data: POPULATION, valueKey: 'value', labelKey: 'year', unit: 'jt' }), 'Sumber: BPS, Sensus Penduduk 2020 dan proyeksi penduduk.')}
  </div>
  <div class="grid-2">
    ${card('Lima provinsi terpadat', `<table><thead><tr><th>Provinsi</th><th>Penduduk (jt)</th><th>Kemiskinan</th><th>Pengangguran</th><th>PDRB/kapita</th></tr></thead><tbody>${provinceRows(PROVINCES.slice(0, 5))}</tbody></table>`, 'Sumber: BPS 2024. PDRB per kapita dalam juta rupiah per tahun.')}
    ${card('Yang paling dicari', `<ul class="links"><li><a href="#/ekonomi">PDB dan inflasi terbaru →</a></li><li><a href="#/kerja">Tingkat pengangguran menurut tahun →</a></li><li><a href="#/pendidikan">Harapan hidup dan lama sekolah →</a></li><li><a href="#/provinsi">Tabel lengkap 12 provinsi terbesar →</a></li><li><a href="#/sumber">Semua sumber data →</a></li></ul><p>Setiap angka di situs ini mencantumkan sumber dan tahunnya.</p>`)}
  </div>`;
}

function pendudukView() {
  return `
  <h1>Penduduk</h1><p class="lede">281,6 juta jiwa pada 2024 — negara keempat terpadat di dunia. Pertumbuhan melambat, penduduk menua perlahan, dan mayoritas tinggal di Jawa.</p>
  <div class="kpi-grid">${kpiCard(KPI[0])}${kpiCard(KPI[5])}</div>
  <div class="grid-2">
    ${card('Jumlah penduduk 2020–2024 (juta jiwa)', barChart({ data: POPULATION, valueKey: 'value', labelKey: 'year', unit: 'jt' }), 'Sumber: BPS, Sensus Penduduk 2020 dan proyeksi penduduk.')}
    ${card('Struktur umur 2024 (% penduduk)', hbarChart({ data: AGE_GROUPS, valueKey: 'share', labelKey: 'group', unit: '%' }), 'Sumber: BPS, Proyeksi Penduduk 2020–2050. Kelompok usia produktif (15–64) sekitar 69%.')}
  </div>
  ${card('Kemiskinan terus turun', lineChart({ data: POVERTY, valueKey: 'value', labelKey: 'year', unit: '%' }), 'Sumber: BPS, Profil Kemiskinan September 2024: 8,57% penduduk miskin, turun dari 10,19% pada 2020.')}
  <p class="source">Catatan: angka provinsi dibulatkan ke satu desimal; selengkapnya di <a href="#/provinsi">halaman provinsi</a>.</p>`;
}

function ekonomiView() {
  return `
  <h1>Ekonomi</h1><p class="lede">PDB Rp22.139 triliun pada 2024 dengan pertumbuhan 5,03%. Inflasi Desember 2024 hanya 1,57% — terendah dalam lima tahun terakhir.</p>
  <div class="kpi-grid">${kpiCard(KPI[1])}${kpiCard(KPI[2])}${kpiCard(KPI[3])}</div>
  <div class="grid-2">
    ${card('PDB nominal 2020–2024 (Rp triliun)', barChart({ data: GDP, valueKey: 'nominal', labelKey: 'year', unit: 'T' }), 'Sumber: BPS, PDB menurut lapangan usaha 2024.')}
    ${card('Inflasi tahunan 2020–2024 (%)', lineChart({ data: INFLATION, valueKey: 'value', labelKey: 'year', unit: '%' }), 'Sumber: BPS, inflasi Desember (year-on-year). Lonjakan 2022 mengikuti penyesuaian harga BBM.')}
  </div>
  ${card('PDB menurut lapangan usaha 2024 (% dari PDB)', hbarChart({ data: GDP_SECTORS, valueKey: 'share', labelKey: 'name', unit: '%' }), 'Sumber: BPS 2024. Industri pengolahan tetap penyumbang terbesar.')}
  <p class="source">PDB per kapita 2024 sekitar Rp78,6 juta (sekitar US$4.900). Bandingkan antarprovinsi di <a href="#/provinsi">halaman provinsi</a>.</p>`;
}

function kerjaView() {
  return `
  <h1>Ketenagakerjaan</h1><p class="lede">Pengangguran terbuka turun ke 4,86% pada Agustus 2024 — terendah sejak sebelum pandemi. Sekitar 144 juta orang bekerja; pertanian masih menyerap pekerja terbanyak.</p>
  <div class="kpi-grid">${kpiCard(KPI[4])}</div>
  <div class="grid-2">
    ${card('Pengangguran terbuka 2020–2024 (%)', lineChart({ data: UNEMPLOYMENT, valueKey: 'value', labelKey: 'year', unit: '%' }), 'Sumber: BPS, Survei Angkatan Kerja Nasional (Sakernas) Agustus.')}
    ${card('Pekerja menurut lapangan usaha 2024 (%)', hbarChart({ data: EMPLOYMENT_SECTORS, valueKey: 'share', labelKey: 'name', unit: '%' }), 'Sumber: BPS, Sakernas Agustus 2024.')}
  </div>
  ${card('Baca angka ini dengan benar', `<ul class="links"><li><b>4,86%</b> adalah Tingkat Pengangguran Terbuka — pencari kerja aktif dari angkatan kerja, Agustus 2024.</li><li>Pekerja informal masih sekitar 57% dari yang bekerja; formal 43%.</li><li>Pengangguran tertinggi di provinsi padat industri: Banten 7,0% dan Jawa Barat 6,8% (2024).</li></ul>`, 'Sumber: BPS, Sakernas Agustus 2024.')}
  <p class="source">Lihat pengangguran tiap provinsi di <a href="#/provinsi">tabel provinsi</a>.</p>`;
}

function pendidikanView() {
  return `
  <h1>Pendidikan &amp; Kesehatan</h1><p class="lede">Harapan hidup 74,1 tahun, rata-rata lama sekolah 9,0 tahun, dan melek huruf di atas 96% — tiga ukuran yang bergerak naik setiap tahun.</p>
  <div class="grid-2">
    ${card('Pendidikan 2024', `<dl class="facts"><dt>Melek huruf (15+)</dt><dd>${EDUCATION.literacy.toLocaleString('id-ID')}%</dd><dt>Rata-rata lama sekolah</dt><dd>${EDUCATION.meanSchooling.toLocaleString('id-ID')} tahun</dd><dt>Partisipasi sekolah 7–12 tahun</dt><dd>${EDUCATION.schoolParticipation.toLocaleString('id-ID')}%</dd></dl>`, 'Sumber: BPS, Statistik Pendidikan 2024.')}
    ${card('Kesehatan 2024', `<dl class="facts"><dt>Angka harapan hidup</dt><dd>${EDUCATION.lifeExpectancy.toLocaleString('id-ID')} tahun</dd><dt>Prevalensi stunting balita</dt><dd>${EDUCATION.stunting.toLocaleString('id-ID')}% (2023)</dd><dt>Angka kematian bayi</dt><dd>sekitar 16 per 1.000 kelahiran hidup</dd></dl>`, 'Sumber: BPS dan Survei Status Gizi Indonesia 2023.')}
  </div>
  ${card('Apa artinya?', `<p>Anak yang lahir pada 2024 diperkirakan hidup 74,1 tahun — naik dari sekitar 71 tahun satu dekade lalu. Stunting turun dari 30,8% (2018) menjadi 21,5% (2023), masih di atas target pemerintah 14% pada 2024.</p>`, 'Sumber: BPS; Kementerian Kesehatan, SSGI 2023.')}
  <p class="source">Semua angka pendidikan dan kesehatan: <a href="#/sumber">daftar sumber</a>.</p>`;
}

let provSort = 'pop';
let provQuery = '';
let cmpA = 'Jawa Barat';
let cmpB = 'DKI Jakarta';

function sortedProvinces() {
  const q = provQuery.trim().toLowerCase();
  const list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  return [...list].sort((a, b) => b[provSort] - a[provSort]);
}

function provinsiView() {
  const rows = sortedProvinces();
  const a = PROVINCES.find((p) => p.name === cmpA);
  const b = PROVINCES.find((p) => p.name === cmpB);
  const opts = PROVINCES.map((p) => `<option ${p.name === cmpA ? 'selected' : ''}>${p.name}</option>`).join('');
  const optsB = PROVINCES.map((p) => `<option ${p.name === cmpB ? 'selected' : ''}>${p.name}</option>`).join('');
  return `
  <h1>Provinsi</h1><p class="lede">Bandingkan 12 provinsi terbesar menurut penduduk, kemiskinan, pengangguran, dan PDRB per kapita. Gunakan kotak cari dan menu urutkan di bawah, lalu bandingkan dua provinsi di bagian bawah halaman.</p>
  <div class="toolbar">
    <label>Cari provinsi <input id="prov-search" type="search" value="${provQuery}" placeholder="mis. Jawa" aria-label="Cari provinsi"></label>
    <label>Urutkan <select id="prov-sort" aria-label="Urutkan provinsi"><option value="pop" ${provSort === 'pop' ? 'selected' : ''}>Penduduk terbanyak</option><option value="poverty" ${provSort === 'poverty' ? 'selected' : ''}>Kemiskinan tertinggi</option><option value="unemp" ${provSort === 'unemp' ? 'selected' : ''}>Pengangguran tertinggi</option><option value="gdpPerCapita" ${provSort === 'gdpPerCapita' ? 'selected' : ''}>PDRB/kapita tertinggi</option></select></label>
  </div>
  ${card(`Tabel provinsi (${rows.length} dari 12)`, `<div class="table-wrap"><table><thead><tr><th>Provinsi</th><th>Penduduk (jt)</th><th>Kemiskinan</th><th>Pengangguran</th><th>PDRB/kapita</th></tr></thead><tbody>${provinceRows(rows) || '<tr><td colspan="5">Tidak ada provinsi yang cocok.</td></tr>'}</tbody></table></div>`, 'Sumber: BPS 2024. Angka dibulatkan; PDRB per kapita dalam juta rupiah per tahun.')}
  ${card('Bandingkan dua provinsi', `
    <div class="toolbar"><label>Provinsi A <select id="cmp-a">${opts}</select></label><label>Provinsi B <select id="cmp-b">${optsB}</select></label></div>
    <dl class="facts"><dt>Penduduk</dt><dd>${a.name}: ${a.pop.toLocaleString('id-ID')} jt · ${b.name}: ${b.pop.toLocaleString('id-ID')} jt</dd><dt>Kemiskinan</dt><dd>${a.name}: ${a.poverty.toLocaleString('id-ID')}% · ${b.name}: ${b.poverty.toLocaleString('id-ID')}%</dd><dt>Pengangguran</dt><dd>${a.name}: ${a.unemp.toLocaleString('id-ID')}% · ${b.name}: ${b.unemp.toLocaleString('id-ID')}%</dd><dt>PDRB per kapita</dt><dd>${a.name}: Rp${a.gdpPerCapita.toLocaleString('id-ID')} jt · ${b.name}: Rp${b.gdpPerCapita.toLocaleString('id-ID')} jt</dd></dl>
    ${hbarChart({ data: [{ name: a.name + ' (PDRB/kapita)', share: a.gdpPerCapita }, { name: b.name + ' (PDRB/kapita)', share: b.gdpPerCapita }], valueKey: 'share', labelKey: 'name', unit: 'jt Rp' })}`, 'Sumber: BPS 2024.')}
  <p class="source">Indonesia punya 38 provinsi; tabel ini menampilkan 12 terbesar menurut penduduk.</p>`;
}

let trendMetric = 'gdp';

function trenView() {
  const sets = {
    gdp: { title: 'Pertumbuhan ekonomi (% per tahun)', data: GDP, key: 'growth', unit: '%' },
    pop: { title: 'Penduduk (juta jiwa)', data: POPULATION, key: 'value', unit: 'jt' },
    inf: { title: 'Inflasi tahunan (%)', data: INFLATION, key: 'value', unit: '%' },
    unemp: { title: 'Pengangguran terbuka (%)', data: UNEMPLOYMENT, key: 'value', unit: '%' },
    pov: { title: 'Kemiskinan (%)', data: POVERTY, key: 'value', unit: '%' },
  };
  const s = sets[trendMetric];
  const rows = YEARS.map((y) => {
    const get = (arr, k) => (arr.find((d) => d.year === y) || {})[k];
    return `<tr><td>${y}</td><td>${get(POPULATION, 'value') ?? '—'}</td><td>${get(GDP, 'growth') ?? '—'}%</td><td>${get(INFLATION, 'value') ?? '—'}%</td><td>${get(UNEMPLOYMENT, 'value') ?? '—'}%</td><td>${get(POVERTY, 'value') ?? '—'}%</td></tr>`;
  }).join('');
  return `
  <h1>Tren tahunan 2020–2024</h1><p class="lede">Lima tahun dalam satu tabel. Pilih satu ukuran untuk melihat grafiknya, atau baca semuanya sekaligus di tabel bawah.</p>
  <div class="toolbar"><label>Ukuran <select id="trend-select" aria-label="Pilih ukuran tren">
    <option value="gdp" ${trendMetric === 'gdp' ? 'selected' : ''}>Pertumbuhan ekonomi</option>
    <option value="pop" ${trendMetric === 'pop' ? 'selected' : ''}>Penduduk</option>
    <option value="inf" ${trendMetric === 'inf' ? 'selected' : ''}>Inflasi</option>
    <option value="unemp" ${trendMetric === 'unemp' ? 'selected' : ''}>Pengangguran</option>
    <option value="pov" ${trendMetric === 'pov' ? 'selected' : ''}>Kemiskinan</option></select></label></div>
  ${card(s.title, lineChart({ data: s.data, valueKey: s.key, labelKey: 'year', unit: s.unit }), 'Sumber: BPS 2020–2024.')}
  ${card('Semua ukuran, 2020–2024', `<div class="table-wrap"><table><thead><tr><th>Tahun</th><th>Penduduk (jt)</th><th>Pertumbuhan</th><th>Inflasi</th><th>Pengangguran</th><th>Kemiskinan</th></tr></thead><tbody>${rows}</tbody></table></div>`, 'Sumber: BPS. Kemiskinan 2020 memakai September 2020; 2024 memakai September 2024.')}
  <p class="source">Unduh data? Semua angka di halaman ini ada di <a href="#/sumber">daftar sumber</a> beserta publikasinya.</p>`;
}

function sumberView() {
  return `
  <h1>Sumber data</h1><p class="lede">Setiap angka di situs ini berasal dari publikasi Badan Pusat Statistik. Angka dibulatkan untuk dibaca di layar; publikasi aslinya memuat angka lengkap beserta metodologinya.</p>
  ${card('Publikasi yang dipakai', `<ol class="links">${SOURCES.map((s) => `<li>${s}</li>`).join('')}</ol><p>Angka provinsi (penduduk, kemiskinan, pengangguran, PDRB per kapita) adalah angka BPS 2024 yang dibulatkan ke satu desimal.</p>`)}
  ${card('Tentang situs ini', `<p><b>Statistik Nusantara</b> adalah situs statistik independen — bukan situs resmi BPS. Desain, teks, dan grafiknya original, dibuat untuk bounty make.fun. Angka-angka di sini dikutip dari publikasi BPS yang tercantum di atas; bila ada selisih pembulatan, angka publikasi BPS yang berlaku.</p>`)}
  <p class="source"><a href="#/">← Kembali ke Beranda</a></p>`;
}

const ROUTES = {
  '/': homeView,
  '/penduduk': pendudukView,
  '/ekonomi': ekonomiView,
  '/kerja': kerjaView,
  '/pendidikan': pendidikanView,
  '/provinsi': provinsiView,
  '/tren': trenView,
  '/sumber': sumberView,
};

function render() {
  const path = (location.hash.replace(/^#/, '') || '/').split('?')[0];
  const view = ROUTES[path] || homeView;
  app.innerHTML = view();
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.route === path));
  document.title = `Statistik Nusantara — ${path === '/' ? 'Indonesia dalam angka' : path.slice(1)}`;
  window.scrollTo(0, 0);
  bindControls();
}

function bindControls() {
  const search = document.getElementById('prov-search');
  if (search) search.addEventListener('input', (e) => { provQuery = e.target.value; render(); const s = document.getElementById('prov-search'); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } });
  const sort = document.getElementById('prov-sort');
  if (sort) sort.addEventListener('change', (e) => { provSort = e.target.value; render(); });
  const ca = document.getElementById('cmp-a');
  if (ca) ca.addEventListener('change', (e) => { cmpA = e.target.value; render(); });
  const cb = document.getElementById('cmp-b');
  if (cb) cb.addEventListener('change', (e) => { cmpB = e.target.value; render(); });
  const ts = document.getElementById('trend-select');
  if (ts) ts.addEventListener('change', (e) => { trendMetric = e.target.value; render(); });
}

window.addEventListener('hashchange', render);
render();
