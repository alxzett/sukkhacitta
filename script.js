
const D = 'documents/';

const documents = [
    {
        id: "news-release",
        title: "News Release",
        category: "Writing",
        group: "writing",
        icon: "✦",
        file: D + "news-release.pdf",
        pages: 2,
        desc: "Siaran pers peluncuran campaign PERTIWI: The Red Thread dalam acara Iftar Soiree di La Moda, Plaza Indonesia.",
        summary: "News release bertanggal Jakarta, 25 Februari 2026 ini mengumumkan campaign PERTIWI: The Red Thread, kelanjutan koleksi PERTIWI yang pertama kali diperkenalkan pada Agustus 2025. Campaign menggambarkan enam fase kehidupan perempuan dan menghubungkannya dengan warisan budaya, keberlanjutan lingkungan, serta kehidupan para perajin lokal.",
        points: [
            "Enam fase: The Origin, The Seeker, The Life-Giver, The Warrior, The Pilgrim, dan The Nurturer",
            "Melibatkan sekitar 450 petani dan perajin di Jawa Tengah, Jawa Timur, Bali, dan NTT melalui program Rumah SukkhaCitta",
            "Rata-rata usia perajin turun dari sekitar 60 tahun (2016) menjadi sekitar 30 tahun",
            "Pewarna alami dari kayu secang dan mahoni, dengan rebusan pelepah pisang sebagai pengunci warna",
            "Kutipan Anastasia Setiobudi (Direktur Kreatif), boilerplate, dan kontak media SukkhaCitta"
        ]
    },

    {
        id: "feature",
        title: "Feature",
        category: "Writing",
        group: "writing",
        icon: "❧",
        file: D + "feature.pdf",
        pages: 3,
        desc: "Tulisan mendalam tentang kapas Nusantara, petani, dan perempuan perajin di balik sehelai kain.",
        summary: "Feature berjudul “Dari Ladang hingga Sehelai Kain: Menghidupkan Kembali Kapas Nusantara dan Perempuan di Baliknya” menelusuri perjalanan sehelai pakaian, mulai dari benih yang ditanam petani hingga tangan perajin yang mengubahnya menjadi kain, serta awal mula Denica Riadini-Flesch mendirikan SukkhaCitta pada 2016.",
        points: [
            "Kapas lokal jenis Kanesia berserat pendek sehingga kurang diminati industri massal, tetapi memiliki tekstur khas",
            "Metode tumpang sari: kapas ditanam bersama jagung, cabai, dan kacang-kacangan",
            "Pewarna alami dari daun indigo (biru) dan kayu secang (merah)",
            "Peran perempuan perajin dalam setiap tahap pengolahan kapas",
            "Tantangan: keterbatasan produksi dan proses pengolahan yang panjang"
        ]
    },

    {
        id: "factsheet",
        title: "Factsheet",
        category: "Writing",
        group: "writing",
        icon: "▤",
        file: D + "factsheet.pdf",
        pages: 1,
        desc: "Lembar fakta berisi profil, capaian, produk, layanan, dan target pasar SukkhaCitta.",
        summary: "Company fact sheet satu halaman yang merangkum profil PT Sukkha Citta Indonesia, brand fashion berkelanjutan dengan konsep farm-to-closet yang berdiri pada 2016.",
        points: [
            "Karyawan internal 11–50 orang, dengan 400+ orang termasuk petani dan perajin",
            "Capaian: sertifikasi B Corp (2022), Best for the World dari B Corp (2022), Rolex Award for Enterprise untuk Denica Riadini-Flesch (2023)",
            "Kepemimpinan: Denica Riadini-Flesch (Founder & CEO) dan Bertram Flesch (Co-Founder & COO)",
            "Produk: kebaya, kemeja, dress, outer, celana, rok, kain tradisional, dan aksesoris",
            "Layanan: Bespoke, Repair & Re-dye, dan Corporate Gifting"
        ]
    },

    {
        id: "infografis",
        title: "Infografis",
        category: "Visual",
        group: "visual",
        icon: "▥",
        file: D + "infografis.pdf",
        pages: 1,
        desc: "Infografis “From Farm to Closet: The Journey of Cotton at Sukkha Citta”.",
        summary: "Infografis ini memvisualkan perjalanan kapas lokal di SukkhaCitta, dari lahan petani hingga menjadi kain, dalam alur yang mudah diikuti.",
        points: [
            "Penanaman kapas lokal dengan metode tumpang sari bersama petani, salah satunya Ibu Kasmini, untuk memulihkan tanah dan menjaga keanekaragaman hayati",
            "Pengolahan khusus agar kapas berserat pendek dan tebal siap dipintal",
            "Perajin lokal mengolah serat menjadi benang dan kain dengan teknik tradisional",
            "Pewarna alami dari tumbuhan dengan teknik batik tradisional untuk mengurangi bahan kimia"
        ]
    },

    {
        id: "perencanaan-konten",
        title: "Content Planning",
        category: "Strategy",
        group: "strategy",
        icon: "▦",
        file: D + "perencanaan-konten.pdf",
        pages: 4,
        desc: "Tabel perencanaan konten media sosial campaign PERTIWI: platform, jadwal, jenis konten, deskripsi, dan caption.",
        summary: "Tabel perencanaan konten SukkhaCitta: PERTIWI untuk Instagram dan TikTok yang disusun per minggu, lengkap dengan jenis konten, deskripsi, dan caption.",
        points: [
            "Rencana konten selama empat minggu (Minggu 1 hingga Minggu 4)",
            "Format Reels Instagram, video TikTok, dan carousel Instagram",
            "Minggu 1 mengangkat pemberdayaan perempuan perajin di balik koleksi PERTIWI",
            "Minggu 2 menampilkan proses pembelian dan aktivitas perajin dalam membuat kain dengan ajakan berkontribusi",
            "Setiap konten dilengkapi caption siap unggah"
        ]
    },

    {
        id: "storyboard",
        title: "Storyboard",
        category: "Visual",
        group: "visual",
        icon: "▧",
        file: D + "storyboard.pdf",
        pages: 2,
        desc: "Storyboard video news release PERTIWI: The Red Thread, lengkap dengan visual dan penjelasan tiap adegan.",
        summary: "Storyboard video news release yang menerjemahkan isi siaran pers menjadi rangkaian adegan visual beserta penjelasannya.",
        points: [
            "Dibuka dari suasana Iftar Soiree di La Moda, Plaza Indonesia",
            "Perempuan dari beragam latar belakang dihubungkan garis merah sebagai simbol benang merah",
            "Aktivitas petani kapas, pengolahan manual kapas lokal, hingga Rumah SukkhaCitta",
            "Menyoroti regenerasi perajin dan sekitar 450 petani dan perajin yang terlibat"
        ]
    },

    {
        id: "analisis-swot",
        title: "Analisis SWOT",
        category: "Strategy",
        group: "strategy",
        icon: "◇",
        file: D + "analisis-swot.pdf",
        pages: 6,
        desc: "Analisis SWOT, tujuan campaign, target audiens, dan key message PERTIWI sebagai dasar strategi komunikasi.",
        summary: "Dokumen ini menganalisis kekuatan, kelemahan, peluang, dan ancaman SukkhaCitta yang berkaitan dengan campaign PERTIWI, lalu dilanjutkan dengan tujuan campaign, target audiens, dan key message.",
        points: [
            "Strength: identitas brand kuat, sertifikasi B Corp sejak April 2022 (skor B Impact 110,6 vs median 50,9), dan cerita pemberdayaan perempuan perajin",
            "Weakness: harga relatif tinggi dan proses produksi panjang (sekitar 60–180 hari)",
            "Target audiens usia 25–45 tahun, menengah atas, perkotaan, terutama Jakarta dan kota besar",
            "Key message: “Made to honour where we come from. Designed for who you dare to become.”"
        ]
    }
];


/* =====================================
   MENAMPILKAN KARTU DOKUMEN
===================================== */

const cards = document.getElementById('cards');

function render(filter = 'all') {
    cards.innerHTML = '';

    documents
        .filter(d => filter === 'all' || d.group === filter)
        .forEach(d => {

            const b = document.createElement('button');

            b.className = 'doc-card';

            b.innerHTML = `
                <span class="doc-icon">${d.icon}</span>

                <span class="tag">
                    ${d.category} · Document 0${documents.indexOf(d) + 1}
                </span>

                <h3>${d.title}</h3>

                <p>${d.desc}</p>

                <span class="card-bottom">
                    <span>View details</span>
                    <span>↗</span>
                </span>
            `;

            b.addEventListener('click', () => openDoc(d));

            cards.appendChild(b);
        });
}


/* =====================================
   DETAIL MODAL
===================================== */

function openDoc(d) {

    document.getElementById('modalCategory').textContent =
        d.category + ' / Project document';

    document.getElementById('modalTitle').textContent = d.title;

    const body = document.getElementById('modalBody');

    body.innerHTML = '';

    const p = document.createElement('p');

    p.textContent = d.summary;

    body.appendChild(p);

    const ul = document.createElement('ul');

    ul.className = 'modal-points';

    d.points.forEach(t => {

        const li = document.createElement('li');

        li.textContent = t;

        ul.appendChild(li);

    });

    body.appendChild(ul);

    document.getElementById('modalMeta').textContent =
        `PDF · ${d.pages} halaman`;

    const a = document.getElementById('fileAction');

    a.innerHTML = '';

    // Tombol membaca dokumen
    const read = document.createElement('button');

    read.className = 'btn';

    read.textContent = 'Baca dokumen di sini ↗';

    read.addEventListener('click', () => {

        closeDoc();

        openReader(d);

    });

    a.appendChild(read);

    // Tombol mengunduh PDF
    const dl = document.createElement('a');

    dl.className = 'btn outline';

    dl.href = d.file;

    dl.download = '';

    dl.textContent = 'Unduh PDF ↓';

    a.appendChild(dl);

    document.getElementById('modal').classList.add('show');

    document.body.style.overflow = 'hidden';
}


function closeDoc() {

    document.getElementById('modal').classList.remove('show');

    if (!document.getElementById('reader').classList.contains('show')) {

        document.body.style.overflow = '';

    }
}



/* =====================================
   PDF READER - PDF.JS CLEAN VIEWER
===================================== */

const reader = document.getElementById('reader');
const rPages = document.getElementById('rPages');
const rStatus = document.getElementById('rStatus');
const rScroll = document.getElementById('rScroll');

let cur = null;
let zoom = 1;
let pdfDocument = null;
let renderToken = 0;

// Konfigurasi PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';


/* =====================================
   MEMBUKA DOKUMEN
===================================== */

function openReader(d) {

    cur = d;
    zoom = 1;

    const i = documents.indexOf(d);

    document.getElementById('rTag').textContent =
        d.category + ' · Document 0' + (i + 1);

    document.getElementById('rTitle').textContent = d.title;

    document.getElementById('rDownload').href = d.file;
    document.getElementById('rNewTab').href = d.file;

    document.getElementById('rCount').textContent =
        (i + 1) + ' / ' + documents.length;

    document.getElementById('rPrev').disabled = i === 0;
    document.getElementById('rNext').disabled =
        i === documents.length - 1;

    document.getElementById('zoomLbl').textContent = '100%';

    reader.classList.add('show');
    document.body.style.overflow = 'hidden';

    rScroll.scrollTop = 0;

    history.replaceState(null, '', '#baca-' + d.id);

    renderPdf(d);
}


/* =====================================
   MERENDER PDF MENJADI CANVAS
===================================== */

async function renderPdf(d) {

    const token = ++renderToken;

    rPages.innerHTML = '';

    pdfDocument = null;

    rStatus.textContent = 'Memuat dokumen...';

    try {

        const loadingTask = pdfjsLib.getDocument(d.file);

        const pdf = await loadingTask.promise;

        if (token !== renderToken) return;

        pdfDocument = pdf;

        rPages.innerHTML = '';

        for (let pageNumber = 1;
             pageNumber <= pdf.numPages;
             pageNumber++) {

            if (token !== renderToken) return;

            const page = await pdf.getPage(pageNumber);

            const originalViewport = page.getViewport({
                scale: 1
            });

            const availableWidth = Math.max(
                300,
                rScroll.clientWidth - 40
            );

            const fitScale = Math.min(
                1.5,
                availableWidth / originalViewport.width
            );

            const scale = fitScale * zoom;

            const viewport = page.getViewport({
                scale: scale
            });

            const canvas = document.createElement('canvas');

            const context = canvas.getContext('2d');

            const pixelRatio = window.devicePixelRatio || 1;

            canvas.width = Math.floor(
                viewport.width * pixelRatio
            );

            canvas.height = Math.floor(
                viewport.height * pixelRatio
            );

            canvas.style.width = viewport.width + 'px';
            canvas.style.height = viewport.height + 'px';

            const pageContainer = document.createElement('div');

            pageContainer.className = 'pdf-page';

            pageContainer.appendChild(canvas);

            rPages.appendChild(pageContainer);

            await page.render({
                canvasContext: context,
                viewport: viewport,
                transform: [
                    pixelRatio, 0,
                    0, pixelRatio,
                    0, 0
                ]
            }).promise;
        }

        if (token !== renderToken) return;

        rStatus.textContent = '';

    } catch (error) {

        if (token !== renderToken) return;

        console.error('PDF gagal dimuat:', error);

        rPages.innerHTML = `
            <div class="pdf-error">
                <h3>Dokumen tidak dapat ditampilkan</h3>
                <p>Pastikan file PDF tersedia di folder documents.</p>
                <a href="${d.file}" target="_blank">
                    Buka PDF di tab baru
                </a>
            </div>
        `;
    }
}


/* =====================================
   ZOOM
===================================== */

function setZoom(value) {

    zoom = Math.max(0.5, Math.min(2.5, value));

    document.getElementById('zoomLbl').textContent =
        Math.round(zoom * 100) + '%';

    if (cur) {
        renderPdf(cur);
    }
}


/* =====================================
   TUTUP PEMBACA
===================================== */

function closeReader() {

    renderToken++;

    reader.classList.remove('show');

    rPages.innerHTML = '';

    pdfDocument = null;
    cur = null;

    document.body.style.overflow = '';

    history.replaceState(
        null,
        '',
        location.pathname + location.search + '#archive'
    );
}


/* =====================================
   NAVIGASI DOKUMEN
===================================== */

function step(dir) {

    const i = documents.indexOf(cur) + dir;

    if (i >= 0 && i < documents.length) {

        openReader(documents[i]);

    }
}


/* =====================================
   EVENT LISTENERS PDF READER
===================================== */

document.getElementById('rClose').addEventListener(
    'click',
    closeReader
);

document.getElementById('zoomIn').addEventListener(
    'click',
    () => setZoom(zoom + 0.25)
);

document.getElementById('zoomOut').addEventListener(
    'click',
    () => setZoom(zoom - 0.25)
);

document.getElementById('rPrev').addEventListener(
    'click',
    () => step(-1)
);

document.getElementById('rNext').addEventListener(
    'click',
    () => step(1)
);


/* =====================================
   RESPONSIVE PDF
===================================== */

let resizeTimeout;

window.addEventListener('resize', () => {

    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(() => {

        if (reader.classList.contains('show') && cur) {

            renderPdf(cur);

        }

    }, 300);

});



/* =====================================
   EVENT LISTENERS MODAL
===================================== */

document.getElementById('closeModal').addEventListener(
    'click',
    closeDoc
);

document.getElementById('modal').addEventListener('click', e => {

    if (e.target.id === 'modal') {

        closeDoc();

    }

});


/* =====================================
   KEYBOARD NAVIGATION
===================================== */

document.addEventListener('keydown', e => {

    if (e.key === 'Escape') {

        if (reader.classList.contains('show')) {

            closeReader();

        } else {

            closeDoc();

        }

    }

    if (reader.classList.contains('show')) {

        if (e.key === 'ArrowRight') {

            step(1);

        }

        if (e.key === 'ArrowLeft') {

            step(-1);

        }

    }

});


/* =====================================
   FILTER DOKUMEN
===================================== */

document.querySelectorAll('.filter').forEach(btn => {

    btn.addEventListener('click', () => {

        document.querySelectorAll('.filter').forEach(x => {

            x.classList.remove('active');

        });

        btn.classList.add('active');

        render(btn.dataset.filter);

    });

});


/* =====================================
   RESPONSIVE NAVIGATION
===================================== */

document.getElementById('menuBtn').addEventListener('click', () => {

    document.getElementById('navlinks').classList.toggle('open');

});


document.querySelectorAll('.navlinks a').forEach(a => {

    a.addEventListener('click', () => {

        document.getElementById('navlinks').classList.remove('open');

    });

});


/* =====================================
   INISIALISASI WEBSITE
===================================== */

render();


/* =====================================
   AKSES LANGSUNG KE DOKUMEN
   Contoh: index.html#baca-factsheet
===================================== */

const m = location.hash.match(/^#baca-(.+)$/);

if (m) {

    const d = documents.find(x => x.id === m[1]);

    if (d) {

        openReader(d);

    }

}
