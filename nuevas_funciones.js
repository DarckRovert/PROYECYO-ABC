/* ========================================
   NUEVAS FUNCIONALIDADES - CLASE ABC
   ======================================== */

// LIGHTBOX PARA GALERÍA
function initLightbox() {
    // Crear elemento lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.id = 'lightbox';
    lightbox.innerHTML = `
        <span class="lightbox-close" onclick="closeLightbox()">&times;</span>
        <span class="lightbox-prev" onclick="changeLightboxImage(-1)">&#10094;</span>
        <img src="" alt="" id="lightbox-img">
        <span class="lightbox-next" onclick="changeLightboxImage(1)">&#10095;</span>
    `;
    document.body.appendChild(lightbox);

    // Agregar eventos a las imágenes de la galería
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') changeLightboxImage(-1);
        if (e.key === 'ArrowRight') changeLightboxImage(1);
    });
}

let currentLightboxIndex = 0;
const galleryImages = [];

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    // Guardar todas las imágenes
    galleryImages.length = 0;
    galleryItems.forEach(img => galleryImages.push(img.src));

    currentLightboxIndex = index;
    document.getElementById('lightbox-img').src = galleryImages[index];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function changeLightboxImage(direction) {
    currentLightboxIndex += direction;
    if (currentLightboxIndex < 0) currentLightboxIndex = galleryImages.length - 1;
    if (currentLightboxIndex >= galleryImages.length) currentLightboxIndex = 0;
    document.getElementById('lightbox-img').src = galleryImages[currentLightboxIndex];
}

// CONTADOR ANIMADO
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
}

function initCounters() {
    const counters = document.querySelectorAll('.animated-counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// FILTROS DE HORARIOS
function initScheduleFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const scheduleRows = document.querySelectorAll('.schedule-row');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover active de todos
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            scheduleRows.forEach(row => {
                if (filter === 'all' || row.getAttribute('data-category') === filter) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });
}

// ANIMACIONES AL SCROLL
function initScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in-up');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

// LAZY LOADING DE IMÁGENES
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('loading' in HTMLImageElement.prototype) {
        // El navegador soporta lazy loading nativo
        return;
    }

    // Fallback para navegadores antiguos
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// CHAT TAWK.TO (se inicializa automáticamente con el script)
function initTawkTo() {
    var Tawk_API = Tawk_API || {};
    var Tawk_LoadStart = new Date();
    (function () {
        var s1 = document.createElement("script");
        var s0 = document.getElementsByTagName("script")[0];
        s1.async = true;
        s1.src = 'https://embed.tawk.to/YOUR_TAWK_ID/default';
        s1.charset = 'UTF-8';
        s1.setAttribute('crossorigin', '*');
        s0.parentNode.insertBefore(s1, s0);
    })();
}

// GOOGLE ANALYTICS 4
function initGoogleAnalytics() {
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX'); // Reemplazar con tu ID
}

// FACEBOOK PIXEL
function initFacebookPixel() {
    !function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () {
            n.callMethod ?
                n.callMethod.apply(n, arguments) : n.queue.push(arguments)
        };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
        n.queue = []; t = b.createElement(e); t.async = !0;
        t.src = v; s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s)
    }(window, document, 'script',
        'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', 'YOUR_PIXEL_ID'); // Reemplazar con tu Pixel ID
    fbq('track', 'PageView');
}

// TRACKING DE EVENTOS
function trackEvent(category, action, label) {
    // Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }

    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', action, { category: category, label: label });
    }
}

// Tracking de clics en WhatsApp
function trackWhatsAppClick(program) {
    trackEvent('Contact', 'WhatsApp Click', program);
}

// Tracking de envío de formulario
function trackFormSubmit() {
    trackEvent('Contact', 'Form Submit', 'Contact Form');
}

// INICIALIZAR TODO AL CARGAR LA PÁGINA
document.addEventListener('DOMContentLoaded', function () {
    // Inicializar nuevas funcionalidades
    if (document.querySelector('.gallery-item')) {
        initLightbox();
    }

    if (document.querySelector('.animated-counter')) {
        initCounters();
    }

    if (document.querySelector('.filter-btn')) {
        initScheduleFilters();
    }

    if (document.querySelector('.fade-in-up')) {
        initScrollAnimations();
    }

    initLazyLoading();

    // Tracking de enlaces de WhatsApp
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', function () {
            const text = this.textContent || this.getAttribute('aria-label') || 'Unknown';
            trackWhatsAppClick(text);
        });
    });

    // Tracking de formulario
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function () {
            trackFormSubmit();
        });
    }
});

