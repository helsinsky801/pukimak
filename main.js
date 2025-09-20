// Global object to store all page content
window.pageContent = {};

// Function to load content from external files
async function loadContent(file, name) {
    try {
        const response = await fetch(file);
        const module = await import(file);
        window.pageContent[name] = module[name + 'Content'];
    } catch (error) {
        console.error(`Error loading ${file}:`, error);
        // Fallback content if file fails to load
        window.pageContent[name] = `<div class="page-content"><h2>Error Loading Content</h2><p>Unable to load content for ${name}. Please refresh the page.</p></div>`;
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    const content = document.getElementById('content');
    const navLinks = document.querySelectorAll('.nav-link, .nav-logo');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Load all content files
    try {
        await Promise.all([
            loadContent('./home.js', 'home'),
            loadContent('./about.js', 'about'),
            loadContent('./services.js', 'services'),
            loadContent('./team.js', 'team'),
            loadContent('./contact.js', 'contact'),
            loadContent('./learn1.js', 'learn1'),
            loadContent('./learn2.js', 'learn2'),
            loadContent('./learn3.js', 'learn3'),
            loadContent('./learn4.js', 'learn4'),
            loadContent('./learn5.js', 'learn5'),
            loadContent('./learn6.js', 'learn6'),
            loadContent('./learn7.js', 'learn7'),
            loadContent('./learn8.js', 'learn8'),
            loadContent('./learn9.js', 'learn9'),
            loadContent('./learn10.js', 'learn10'),
            loadContent('./learn11.js', 'learn11'),
            loadContent('./learn12.js', 'learn12')
        ]);
    } catch (error) {
        console.error('Error loading content files:', error);
    }

    // Objek untuk menyimpan konten halaman
    const pages = window.pageContent;

    // Fungsi untuk memuat konten halaman
    function loadPage(page) {
        // Hapus kelas 'active' dari semua link
        navLinks.forEach(link => link.classList.remove('active'));

        // Tambahkan kelas 'active' ke link yang diklik
        const activeLink = document.querySelector(`.nav-link[data-page="${page}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Muat konten dari objek 'pages'
        if (pages[page]) {
            content.innerHTML = pages[page];
        }

        // Tutup menu hamburger setelah link diklik (untuk mobile)
        if (navMenu && hamburger) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }

    // Tambahkan event listener ke semua link navigasi
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Mencegah link berpindah halaman secara default
            const page = e.target.getAttribute('data-page');
            if (page) {
                loadPage(page);
            }
        });
    });

    // Handle dropdown menu clicks
    const dropdownLinks = document.querySelectorAll('.dropdown-link');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.getAttribute('data-page');
            if (page) {
                loadPage(page);
                // Close dropdown menu
                const dropdownMenu = e.target.closest('.dropdown-menu');
                if (dropdownMenu) {
                    dropdownMenu.style.display = 'none';
                }
            }
        });
    });

    // Handle dropdown toggle
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const dropdownMenu = toggle.nextElementSibling;
            if (dropdownMenu) {
                dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
            }
        });
    });

    // Logika untuk menu hamburger (mobile) - dengan null check
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Muat halaman beranda saat pertama kali dibuka
    loadPage('home');
});
