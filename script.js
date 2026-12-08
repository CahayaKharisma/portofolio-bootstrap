/* ==========================================================================
   1. KAMUS TERJEMAHAN BILINGUAL (BAHASA INDONESIA & INGGRIS)
   Setiap kunci (key) cocok dengan atribut data-i18n="..." di index.html
   ========================================================================== */
const translations = {
    id: {
        nav_about: "Tentang Saya",
        nav_projects: "Proyek",
        nav_skills: "Keahlian",
        nav_cert: "Sertifikat",
        nav_contact: "Kontak",
        hero_badge: "Selamat Datang",
        hero_subtitle: "Siswi SMKN 1 Blitar",
        hero_desc: "Selamat datang di ruang portofolio digital saya. Saya mendalami pengembangan web, pembuatan sistem aplikasi kasir, dan perancangan struktur database yang rapi serta terorganisir.",
        hero_btn_projects: "Lihat Proyek",
        hero_btn_contact: "Hubungi Saya",
        about_kicker: "Perkenalan",
        about_title: "Tentang Saya",
        about_school_badge: "Siswi SMKN 1 Blitar",
        about_p1: "Halo! Nama saya Cahaya Kharisma Aulia, saya adalah siswi SMKN 1 Blitar yang memiliki ketertarikan kuat di bidang pengembangan perangkat lunak, teknologi web, sistem kasir (Point of Sale), manajemen basis data relasional, serta konfigurasi jaringan komputer.",
        about_p2: "Selama menempuh pendidikan di SMKN 1 Blitar, saya aktif melatih kemampuan logika pemrograman dan jaringan melalui studi kasus nyata seperti merancang aplikasi kasir yang praktis, membangun struktur database yang terintegrasi, serta mengelola perangkat jaringan menggunakan Winbox.",
        projects_kicker: "Hasil Karya",
        projects_title: "Proyek Saya",
        projects_subtitle: "Beberapa proyek aplikasi dan perancangan sistem yang telah saya kerjakan.",
        proj1_title: "Aplikasi Kasir (Point of Sale)",
        proj1_desc: "Sistem aplikasi kasir untuk mencatat transaksi penjualan harian, menghitung total belanja serta kembalian secara otomatis, mengelola daftar produk, dan menampilkan ringkasan struk pembayaran dengan antarmuka yang mudah dipahami.",
        proj2_title: "Sistem Manajemen Database",
        proj2_desc: "Perancangan basis data relasional yang mencakup pemodelan Entity Relationship Diagram (ERD), pembuatan tabel terstruktur, normalisasi data, serta implementasi operasi CRUD (Create, Read, Update, Delete) untuk menjaga integritas data.",
        skills_kicker: "Kompetensi",
        skills_title: "Keahlian",
        skills_subtitle: "Daftar keterampilan teknis dan pendukung yang saya kuasai dalam pengembangan aplikasi dan pengolahan data.",
        skill_cat1: "Pengembangan Web",
        skill_js: "JavaScript Dasar",
        skill_ui: "Desain Antarmuka Responsif",
        skill_cat2: "Database & Sistem",
        skill_erd: "Perancangan ERD & Relasi Tabel",
        skill_crud: "Manajemen Data CRUD",
        skill_pos: "Alur Logika Sistem Kasir",
        skill_cat3: "Jaringan & Tools",
        skill_winbox: "Winbox — Konfigurasi & Manajemen Jaringan MikroTik",
        skill_ps: "Problem Solving & Analisis",
        skill_team: "Kerja Tim & Komunikasi",
        cert_kicker: "Pencapaian",
        cert_title: "Sertifikat",
        cert_card_title: "Sertifikat Kompetensi & Pelatihan",
        cert_card_desc: "Dokumentasi sertifikat sebagai bukti partisipasi dan pencapaian kompetensi selama mengikuti kegiatan pembelajaran maupun pelatihan keahlian di SMKN 1 Blitar.",
        cert_btn_view: "Lihat Penuh",
        cert_modal_title: "Sertifikat — Cahaya Kharisma Aulia",
        modal_close: "Tutup",
        contact_kicker: "Mari Terhubung",
        contact_title: "Kontak Saya",
        contact_subtitle: "Jangan ragu untuk menghubungi saya melalui email maupun Instagram pribadi untuk pertanyaan, diskusi proyek, atau kolaborasi.",
        contact_send_email: "Kirim Email",
        contact_copy_email: "Salin Email",
        contact_copied: "Tersalin!",
        contact_open_ig: "Buka Instagram",
        footer_copyright: "© 2026 Cahaya Kharisma Aulia. Seluruh hak cipta dilindungi.",
        footer_tagline: "Siswi SMKN 1 Blitar • Portofolio Pribadi"
    },
    en: {
        nav_about: "About",
        nav_projects: "Projects",
        nav_skills: "Skills",
        nav_cert: "Certificate",
        nav_contact: "Contact",
        hero_badge: "Welcome",
        hero_subtitle: "Student at SMKN 1 Blitar",
        hero_desc: "Welcome to my personal digital portfolio. I am passionate about web development, building point-of-sale cashier systems, and designing clean, well-structured relational databases.",
        hero_btn_projects: "View Projects",
        hero_btn_contact: "Contact Me",
        about_kicker: "Introduction",
        about_title: "About Me",
        about_school_badge: "Student at SMKN 1 Blitar",
        about_p1: "Hello! My name is Cahaya Kharisma Aulia, and I am a student at SMKN 1 Blitar with a strong interest in software development, web technologies, point-of-sale (cashier) systems, relational database design, and computer networking.",
        about_p2: "Throughout my studies at SMKN 1 Blitar, I have actively practiced programming logic and networking through real-world case studies—such as building practical cashier applications, structuring integrated databases, and managing network devices using Winbox.",
        projects_kicker: "Selected Works",
        projects_title: "My Projects",
        projects_subtitle: "Application and database system projects I have built and structured.",
        proj1_title: "Cashier Application (Point of Sale)",
        proj1_desc: "A point-of-sale cashier system designed to record daily sales transactions, automatically calculate totals and change, manage product lists, and display clean payment receipt summaries.",
        proj2_title: "Database Management System",
        proj2_desc: "Relational database design covering Entity Relationship Diagram (ERD) modeling, structured table creation, data normalization, and CRUD (Create, Read, Update, Delete) operations to maintain data integrity.",
        skills_kicker: "Capabilities",
        skills_title: "Skills",
        skills_subtitle: "A structured list of technical and supporting competencies I apply in web and database development.",
        skill_cat1: "Web Development",
        skill_js: "Basic JavaScript",
        skill_ui: "Responsive Interface Design",
        skill_cat2: "Database & Systems",
        skill_erd: "ERD Design & Table Relations",
        skill_crud: "CRUD Data Management",
        skill_pos: "Cashier System Workflow Logic",
        skill_cat3: "Networking & Tools",
        skill_winbox: "Winbox — MikroTik Network Configuration & Management",
        skill_ps: "Problem Solving & Analysis",
        skill_team: "Teamwork & Communication",
        cert_kicker: "Achievements",
        cert_title: "Certificate",
        cert_card_title: "Competency & Training Certificate",
        cert_card_desc: "Official certificate documenting active participation and technical skill achievement during my studies and training at SMKN 1 Blitar.",
        cert_btn_view: "View Full",
        cert_modal_title: "Certificate — Cahaya Kharisma Aulia",
        modal_close: "Close",
        contact_kicker: "Get In Touch",
        contact_title: "Contact Me",
        contact_subtitle: "Feel free to reach out via email or my personal Instagram for inquiries, project discussions, or collaborations.",
        contact_send_email: "Send Email",
        contact_copy_email: "Copy Email",
        contact_copied: "Copied!",
        contact_open_ig: "Open Instagram",
        footer_copyright: "© 2026 Cahaya Kharisma Aulia. All rights reserved.",
        footer_tagline: "Student at SMKN 1 Blitar • Personal Portfolio"
    }
};

// Menyimpan bahasa yang sedang aktif (default: Bahasa Indonesia)
let currentLang = 'id';

/* ==========================================================================
   2. FUNGSI MENGGANTI BAHASA HALAMAN (ID <-> EN)
   ========================================================================== */
function switchLanguage(lang) {
    // Jika bahasa yang dipilih sudah aktif, hentikan fungsi
    if (lang === currentLang) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    // Mengatur tampilan tombol aktif pada navbar
    const btnId = document.getElementById('btn-id');
    const btnEn = document.getElementById('btn-en');

    if (lang === 'id') {
        btnId.classList.add('active');
        btnEn.classList.remove('active');
    } else {
        btnEn.classList.add('active');
        btnId.classList.remove('active');
    }

    // Memberikan efek transisi pudar halus sebelum teks diganti
    const fadeTargets = document.querySelectorAll('.i18n-fade');
    fadeTargets.forEach(el => el.classList.add('i18n-updating'));

    setTimeout(() => {
        // Mengganti semua teks yang memiliki atribut data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
        fadeTargets.forEach(el => el.classList.remove('i18n-updating'));
    }, 130);
}

/* ==========================================================================
   3. FUNGSI MENYALIN ALAMAT EMAIL KE CLIPBOARD
   ========================================================================== */
function copyEmailAddress() {
    const email = "c.cahayakharisma11@gmail.com";
    const textArea = document.createElement("textarea");
    textArea.value = email;
    document.body.appendChild(textArea);
    textArea.select();

    try {
        document.execCommand('copy');
    } catch (err) {
        // Abaikan jika browser membatasi execCommand
    }
    document.body.removeChild(textArea);

    // Mengubah teks tombol sementara menjadi "Tersalin!" / "Copied!"
    const copyBtnText = document.getElementById('copyBtnText');
    const copyBtnIcon = document.querySelector('#copyEmailBtn i');
    copyBtnText.textContent = translations[currentLang].contact_copied;
    copyBtnIcon.className = "bi bi-check2-all me-1";

    // Mengembalikan teks tombol ke semula setelah 2,2 detik
    setTimeout(() => {
        copyBtnText.textContent = translations[currentLang].contact_copy_email;
        copyBtnIcon.className = "bi bi-clipboard me-1";
    }, 2200);
}

/* ==========================================================================
   4. MENUTUP MENU NAVBAR OTOMATIS DI LAYAR MOBILE SAAT LINK DIKLIK
   ========================================================================== */
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const navbarCollapse = document.getElementById('navbarNav');
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
        }
    });
});