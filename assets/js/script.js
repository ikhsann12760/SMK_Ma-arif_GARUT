// Data Jurusan Lengkap dengan Guru dan Alumni
const dataJurusan = {
    geologi: {
        title: "Geologi Pertambangan",
        desc: "Kompetensi keahlian yang mempelajari proses bumi, eksplorasi sumber daya mineral, dan teknik pertambangan berkelanjutan.",
        kurikulum: ["Geologi Dasar", "Mineralogi & Petrologi", "Pemetaan Geologi", "Teknik Eksplorasi", "K3 Tambang"],
        prospek: ["Industri Pertambangan", "Konsultan Geoteknik", "Eksplorasi Migas", "Laboratorium Analisis"],
        mainImg: "https://images.unsplash.com/photo-1578319439584-104c94d37305?w=800",
        praktekImgs: [
            "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400",
            "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=400"
        ],
        teachers: [
            { name: "Ir. Ahmad Fauzi", role: "Ketua Jurusan", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200" },
            { name: "Siti Rahma, S.T.", role: "Guru Produktif", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200" }
        ],
        alumni: [
            { name: "Budi Santoso", company: "PT. Aneka Tambang", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200" },
            { name: "Dewi Lestari", company: "Pertamina Geothermal", img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=200" }
        ]
    },
    tkro: {
        title: "Teknik Kendaraan Ringan Otomotif (TKRO)",
        desc: "Fokus pada penguasaan teknologi otomotif, sistem mesin, kelistrikan, dan manajemen bengkel.",
        kurikulum: ["Dasar Otomotif", "Pemeliharaan Mesin", "Sasis & Pemindah Tenaga", "Kelistrikan Mobil", "Manajemen Bengkel"],
        prospek: ["Mekanik Bengkel Resmi", "Wirausaha Bengkel", "Industri Manufaktur", "Service Advisor"],
        mainImg: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800",
        praktekImgs: [
            "https://images.unsplash.com/photo-1504222490345-c075b6008014?w=400",
            "https://images.unsplash.com/photo-1530046339160-ce3e5b0c7a2f?w=400"
        ],
        teachers: [
            { name: "Dedi Mulyadi, S.Pd.", role: "Ketua Jurusan", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200" },
            { name: "Eko Prasetyo, S.T.", role: "Guru Produktif", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" }
        ],
        alumni: [
            { name: "Rizky Ramadhan", company: "Toyota Astra Motor", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200" },
            { name: "Agus Salim", company: "Wirausaha Bengkel", img: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=200" }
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
            { name: "H. Ridwan, M.Kom.", role: "Ketua Jurusan", img: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=200" },
            { name: "Lani Wijaya, S.Kom.", role: "Guru Produktif", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200" }
        ],
        alumni: [
            { name: "Anisa Fitri", company: "Telkom Indonesia", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200" },
            { name: "Fajar Nugraha", company: "Startup IT Jakarta", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200" }
        ]
    }
};

// Loading Screen
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }, 800);
    }
});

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
