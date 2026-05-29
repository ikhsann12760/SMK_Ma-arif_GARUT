// Data Jurusan Lengkap dengan Guru dan Alumni
const dataJurusan = {
    geologi: {
        title: "Geologi Pertambangan",
        desc: "Kompetensi keahlian yang mempelajari proses bumi, eksplorasi sumber daya mineral, dan teknik pertambangan berkelanjutan.",
        kurikulum: ["Geologi Dasar", "Mineralogi & Petrologi", "Pemetaan Geologi", "Teknik Eksplorasi", "K3 Tambang"],
        prospek: ["Industri Pertambangan", "Konsultan Geoteknik", "Eksplorasi Migas", "Laboratorium Analisis"],
        mainImg: "assets/img/Geologi.jpg",
        praktekImgs: [
            "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400",
            "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=400"
        ],
        teachers: [
            { name: "Nama Guru 1, S.T.", role: "Ketua Kompetensi Keahlian", img: "assets/img/guru_geologi_1.jpg" },
            { name: "Nama Guru 2, S.Pd.", role: "Guru Produktif", img: "assets/img/guru_geologi_2.jpg" }
        ],
        alumni: [
            { name: "Nama Lulusan Terbaik 1", company: "Nama Perusahaan / Universitas", img: "assets/img/alumni_geologi_1.jpg" },
            { name: "Nama Lulusan Terbaik 2", company: "Nama Perusahaan / Universitas", img: "assets/img/alumni_geologi_2.jpg" }
        ]
    },
    tkro: {
        title: "Teknik Kendaraan Ringan Otomotif (TKRO)",
        desc: "Fokus pada penguasaan teknologi otomotif, sistem mesin, kelistrikan, dan manajemen bengkel.",
        kurikulum: ["Dasar Otomotif", "Pemeliharaan Mesin", "Sasis & Pemindah Tenaga", "Kelistrikan Mobil", "Manajemen Bengkel"],
        prospek: ["Mekanik Bengkel Resmi", "Wirausaha Bengkel", "Industri Manufaktur", "Service Advisor"],
        mainImg: "assets/img/TKRO.jpg",
        praktekImgs: [
            "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=400",
            "https://images.unsplash.com/photo-1530046339160-ce3e5b0c7a2f?w=400"
        ],
        teachers: [
            { name: "Nama Guru 1, S.T.", role: "Ketua Kompetensi Keahlian", img: "assets/img/guru_tkro_1.jpg" },
            { name: "Nama Guru 2, S.Pd.", role: "Guru Produktif", img: "assets/img/guru_tkro_2.jpg" }
        ],
        alumni: [
            { name: "Nama Lulusan Terbaik 1", company: "Nama Perusahaan / Universitas", img: "assets/img/alumni_tkro_1.jpg" },
            { name: "Nama Lulusan Terbaik 2", company: "Nama Perusahaan / Universitas", img: "assets/img/alumni_tkro_2.jpg" }
        ]
    },
    tkj: {
        title: "Teknik Komputer dan Jaringan (TKJ)",
        desc: "Mempelajari infrastruktur jaringan komputer, administrasi server, keamanan siber, dan IT support.",
        kurikulum: ["Infrastruktur Jaringan", "Administrasi Server", "Cyber Security", "Teknologi Cloud", "Troubleshooting IT"],
        prospek: ["Network Engineer", "System Administrator", "IT Support", "Web Developer"],
        mainImg: "assets/img/TKJ.jpg",
        praktekImgs: [
            "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?w=400",
            "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400"
        ],
        teachers: [
            { name: "Iwan Kurniawan S.pd.I", role: "Kepala Jurusan TKJ", img: "assets/img/Kepaala Jurusan.png" },
            { name: "Nama Guru 2, S.Pd.", role: "Guru Produktif", img: "assets/img/guru_tkj_2.jpg" }
        ],
        alumni: [
            { name: "Agus Ikhsan Nurrohman", company: "PT ANAHEIM NIMBUS UNIVERSAL", img: "assets/img/Alumni_TKJ_2023.jpeg" },
            { name: "Nama Lulusan Terbaik 2", company: "Nama Perusahaan / Universitas", img: "assets/img/alumni_tkj_2.jpg" }
        ]
    }
};

// Data Semua Guru (Daftar Guru Umum)
const daftarGuru = [
    { name: "Entep Zaky Hidayat, MT", role: "Kepala Sekolah", img: "assets/img/image.png" },
    { name: "Iwan Kurniawan, S.pd,I", role: "Kepala Jurusan TKJ", img: "assets/img/Kepaala Jurusan.png" },
    { name: "Nurhayati, ST", role: "Guru Produktif TKJ", img: "assets/img/Ibu nurhayati.png" },
    { name: "Yuliani, S. PD", role: "Matematika", img: "assets/img/Ibu Yuliani.jpeg" },
    { name: "Eva Puspita, SE", role: "KWU", img: "assets/img/image.png" },
    { name: "Irvana ", role: "Mata Pelajaran", img: "assets/img/image.png" },
    { name: "Imas Rohilah", role: "SI & PI", img: "assets/img/image.png" },
    { name: "Abdul Ropi, S.pd,I", role: "Mata Pelajaran", img: "assets/img/image.png" },
    { name: "Azkia", role: "Mata Pelajaran", img: "assets/img/image.png" },
    { name: "Tami TamalaSari, S.pd,I", role: "PPKN & B.Inggris", img: "assets/img/image.png" },
    { name: "H. Jenal Mutakin, S.ag", role: "PAI(Pembelajaran Agama Islam)", img: ""},
    { name: "Sabila Arafah", role: "B.indonesia & Public Relation", img:""}
];

// Loading Screen
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }, 800);
    }
    
    // Render Daftar Guru
    renderGuru();
});

// Render Guru Function
function renderGuru() {
    const guruTrack = document.getElementById('guru-track');
    if (!guruTrack) return;

    // Create the cards HTML
    const guruCardsHTML = daftarGuru.map(guru => `
        <div class="guru-card">
            <div class="guru-img-box">
                <img src="${guru.img}" alt="${guru.name}">
            </div>
            <h3>${guru.name}</h3>
            <p>${guru.role}</p>
        </div>
    `).join('');

    // Inject twice for seamless infinite loop
    guruTrack.innerHTML = guruCardsHTML + guruCardsHTML;
}

// Sticky Navbar & Back to Top
const navbar = document.getElementById('navbar');
const backTop = document.getElementById('backTop');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    // Sticky Navbar
    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }

    // Back to Top visibility
    if (window.scrollY > 500) {
        backTop.classList.add('show');
    } else {
        backTop.classList.remove('show');
    }

    // Scrollspy
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Back to Top Click
backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile Menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});

// Dynamic Jurusan Detail Functionality (Tab System)
const mainPage = document.getElementById('main-page');
const jurusanPage = document.getElementById('jurusan-page');
const detailContainer = document.getElementById('detail-content');

function showJurusanDetail(jurusanKey) {
    const data = dataJurusan[jurusanKey];
    if (!data) return;

    // Switch "Page"
    mainPage.style.display = 'none';
    jurusanPage.style.display = 'block';
    
    // Hide Floating Buttons on detail page
    const floatingContainer = document.querySelector('.floating-container');
    if (floatingContainer) floatingContainer.style.display = 'none';

    detailContainer.innerHTML = `
        <div class="detail-header">
            <div class="detail-title-box">
                <h2>${data.title}</h2>
                <p class="lead-text">${data.desc}</p>
            </div>
            <div class="detail-main-img" style="background-image: url('${data.mainImg}')"></div>
        </div>
        
        <div class="detail-body-grid">
            <div class="detail-info-card">
                <h3><i class="fas fa-graduation-cap"></i> Kurikulum & Karir</h3>
                <div class="info-sub-grid">
                    <div>
                        <h4>Kompetensi Utama:</h4>
                        <ul class="detail-list">
                            ${data.kurikulum.map(item => `<li><i class="fas fa-check"></i> ${item}</li>`).join('')}
                        </ul>
                    </div>
                    <div>
                        <h4>Prospek Kerja:</h4>
                        <ul class="detail-list">
                            ${data.prospek.map(item => `<li><i class="fas fa-briefcase"></i> ${item}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>

            <div class="detail-info-card">
                <h3><i class="fas fa-tools"></i> Galeri Praktek</h3>
                <div class="gallery-grid">
                    ${data.praktekImgs.map(img => `<div class="gallery-item" style="background-image: url('${img}')"></div>`).join('')}
                </div>
            </div>
        </div>

        <div class="detail-body-grid">
            <div class="detail-info-card">
                <h3><i class="fas fa-user-tie"></i> Tenaga Pendidik</h3>
                <div class="people-grid">
                    ${data.teachers.map(t => `
                        <div class="person-card">
                            <img src="${t.img}" alt="${t.name}">
                            <div class="person-info">
                                <strong>${t.name}</strong>
                                <span>${t.role}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="detail-info-card">
                <h3><i class="fas fa-award"></i> Lulusan Terbaik</h3>
                <div class="people-grid">
                    ${data.alumni.map(a => `
                        <div class="person-card">
                            <img src="${a.img}" alt="${a.name}">
                            <div class="person-info">
                                <strong>${a.name}</strong>
                                <span>Di ${a.company}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>

        <div class="detail-footer">
            <a href="#main-page" onclick="hideJurusanDetail(); setTimeout(() => document.getElementById('ppdb').scrollIntoView(), 100)" class="btn btn-primary">Daftar di Jurusan Ini</a>
            <button onclick="hideJurusanDetail()" class="btn btn-outline">Kembali ke Beranda</button>
        </div>
    `;

    // Scroll to top of new page
    window.scrollTo(0, 0);
}

function hideJurusanDetail() {
    jurusanPage.style.display = 'none';
    mainPage.style.display = 'block';
    
    // Show Floating Buttons back
    const floatingContainer = document.querySelector('.floating-container');
    if (floatingContainer) floatingContainer.style.display = 'flex';

    // Scroll back to jurusan section on main page
    document.getElementById('jurusan').scrollIntoView();
}

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Terima kasih! Pesan Anda telah terkirim (simulasi). Kami akan segera menghubungi Anda.');
        e.target.reset();
    });
}
