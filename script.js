/* =========================================
   EduIslam - Script JavaScript
   Pendidikan Agama Islam - 2026
   =========================================
   File ini berisi:
   1. Navbar: scroll effect & hamburger menu
   2. Smooth scroll saat klik link menu
   3. Animasi section saat discroll (Intersection Observer)
   4. Penanganan gambar gagal dimuat
   ========================================= */

// === 1. TUNGGU HALAMAN SELESAI DIMUAT ===
document.addEventListener('DOMContentLoaded', function () {

  // =========================================
  // NAVBAR - SCROLL EFFECT
  // =========================================
  // Navbar akan mendapat shadow saat halaman di-scroll ke bawah
  const navbar = document.getElementById('navbar');

  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');    // Tambah class scrolled
      } else {
        navbar.classList.remove('scrolled'); // Hapus class scrolled
      }
    });
  }

  // =========================================
  // HAMBURGER MENU - MOBILE
  // =========================================
  // Tombol hamburger untuk membuka/menutup menu di layar kecil
  const hamburgerBtn = document.getElementById('hamburger');
  const navbarMenu  = document.getElementById('navbarMenu');

  if (hamburgerBtn && navbarMenu) {
    hamburgerBtn.addEventListener('click', function () {
      // Toggle class 'open' pada hamburger dan menu
      hamburgerBtn.classList.toggle('open');
      navbarMenu.classList.toggle('open');
    });

    // Tutup menu saat salah satu link diklik (untuk UX lebih baik)
    navbarMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburgerBtn.classList.remove('open');
        navbarMenu.classList.remove('open');
      });
    });
  }

  // =========================================
  // SMOOTH SCROLL
  // =========================================
  // Saat link anchor (#section) diklik, scroll halaman dengan halus
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const targetEl = document.querySelector(targetId);

      if (targetEl) {
        e.preventDefault(); // Hentikan perilaku default browser

        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        const targetPosition = targetEl.getBoundingClientRect().top
                              + window.pageYOffset
                              - navbarHeight
                              - 16; // Sedikit jarak ekstra

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth' // Animasi scroll halus
        });
      }
    });
  });

  // =========================================
  // ANIMASI SCROLL (Intersection Observer)
  // =========================================
  // Elemen dengan class "animate-on-scroll" akan muncul (fade in)
  // secara otomatis saat terlihat di layar
  const animateElements = document.querySelectorAll('.animate-on-scroll');

  if (animateElements.length > 0 && 'IntersectionObserver' in window) {
    const observerOptions = {
      threshold: 0.12,     // Muncul saat 12% elemen terlihat
      rootMargin: '0px 0px -40px 0px' // Sedikit offset dari bawah
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible'); // Tambah class untuk tampil
          observer.unobserve(entry.target);          // Berhenti mengamati setelah muncul
        }
      });
    }, observerOptions);

    // Amati setiap elemen animasi
    animateElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback jika browser tidak mendukung IntersectionObserver
    animateElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // =========================================
  // PENANGANAN GAMBAR GAGAL DIMUAT
  // =========================================
  // Jika gambar tidak bisa dimuat, tampilkan placeholder sederhana
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      // Buat elemen placeholder pengganti
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      fallback.innerHTML = '<div class="fi-icon">🖼️</div><p>Gambar belum ditambahkan</p>';

      // Salin class dan style dari gambar asli ke placeholder
      if (img.className) {
        fallback.className += ' ' + img.className;
      }
      if (img.style.cssText) {
        fallback.style.cssText = img.style.cssText;
      }

      // Ganti gambar dengan placeholder
      if (img.parentNode) {
        img.parentNode.replaceChild(fallback, img);
      }
    });
  });

  // =========================================
  // ACTIVE MENU HIGHLIGHT (Opsional)
  // =========================================
  // Tandai menu yang sesuai dengan section yang sedang dilihat
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-menu a[href^="#"]');

  if (sections.length > 0 && navLinks.length > 0) {
    window.addEventListener('scroll', function () {
      let currentSection = '';
      const scrollPos = window.scrollY + 100;

      sections.forEach(function (section) {
        if (scrollPos >= section.offsetTop) {
          currentSection = section.getAttribute('id');
        }
      });

      navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
          link.classList.add('active');
        }
      });
    });
  }

}); // akhir DOMContentLoaded


// =========================================
// FUNGSI UNTUK HALAMAN BELAJAR.HTML
// =========================================
// Fungsi-fungsi berikut digunakan di belajar.html
// dan tidak mempengaruhi halaman landing page

/**
 * Fungsi untuk membuka/menutup chapter di sidebar LMS
 * @param {string} chapterId - ID chapter yang akan di-toggle
 */
function toggleChapter(chapterId) {
  const btn        = document.getElementById('btn-' + chapterId);
  const subitems   = document.getElementById('sub-' + chapterId);

  if (!btn || !subitems) return;

  const isOpen = subitems.classList.contains('open');

  // Tutup semua chapter yang terbuka dulu (opsional: buka 1 sekaligus)
  document.querySelectorAll('.sidebar-subitems.open').forEach(function (el) {
    el.classList.remove('open');
  });
  document.querySelectorAll('.sidebar-chapter-btn.open').forEach(function (el) {
    el.classList.remove('open');
  });

  // Jika sebelumnya belum terbuka, buka chapter ini
  if (!isOpen) {
    subitems.classList.add('open');
    btn.classList.add('open');
  }
}

/**
 * Fungsi untuk menampilkan konten subbab tertentu
 * @param {string} subbabId - ID konten subbab yang akan ditampilkan
 * @param {HTMLElement} clickedBtn - Tombol yang diklik
 */
function showSubbab(subbabId, clickedBtn) {
  // Sembunyikan semua konten subbab
  document.querySelectorAll('.subbab-content').forEach(function (el) {
    el.style.display = 'none';
  });

  // Hapus status aktif dari semua tombol subbab
  document.querySelectorAll('.sidebar-subitem-btn').forEach(function (btn) {
    btn.classList.remove('active');
  });

  // Tampilkan konten yang dipilih
  const target = document.getElementById(subbabId);
  if (target) {
    target.style.display = 'block';

    // Scroll ke atas konten
    const contentArea = document.querySelector('.lms-content');
    if (contentArea) {
      contentArea.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Tandai tombol yang diklik sebagai aktif
  if (clickedBtn) {
    clickedBtn.classList.add('active');
  }

  // Update breadcrumb
  const breadcrumb = document.getElementById('contentBreadcrumb');
  if (breadcrumb && clickedBtn) {
    const chapterLabel = clickedBtn.closest('.sidebar-subitems')
                         ?.previousElementSibling
                         ?.querySelector('.chapter-label')
                         ?.textContent || '';
    const subbabLabel  = clickedBtn.querySelector('.subbab-label')?.textContent || '';
    breadcrumb.innerHTML = chapterLabel + ' &rsaquo; <span>' + subbabLabel + '</span>';
  }

  // Di mobile: tutup sidebar setelah memilih subbab
  const sidebarNav = document.querySelector('.sidebar-nav');
  if (sidebarNav && window.innerWidth <= 900) {
    sidebarNav.classList.remove('mobile-open');
  }
}

/**
 * Toggle sidebar di tampilan mobile LMS
 */
function toggleSidebar() {
  const sidebarNav = document.querySelector('.sidebar-nav');
  if (sidebarNav) {
    sidebarNav.classList.toggle('mobile-open');
  }
}