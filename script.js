document.addEventListener('DOMContentLoaded', () => {
    // 1. Año dinámico en el footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Header sticky al hacer scroll y enlace activo
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        let currentSection = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 140;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. Menú móvil hamburguesa
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 4. Animación de contadores en Hero
    const counters = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    const startCounters = () => {
        counters.forEach((counter) => {
            const target = +counter.getAttribute('data-target');
            const increment = Math.max(1, Math.ceil(target / 60));

            const updateCount = () => {
                const current = +counter.innerText;
                if (current < target) {
                    counter.innerText = Math.min(target, current + increment);
                    setTimeout(updateCount, 25);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // 5. Scroll Reveal con IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    if (!countersStarted && entry.target.classList.contains('hero-stats')) {
                        countersStarted = true;
                        startCounters();
                    }
                }
            });
        },
        { threshold: 0.15 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // 6. Filtros de Galería
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach((item) => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === category) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // 7. Lightbox de Galería
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const triggers = document.querySelectorAll('.lightbox-trigger');

    triggers.forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
            const card = e.target.closest('.gallery-item');
            const img = card.querySelector('img');
            const title = card.querySelector('h4').textContent;

            lightboxImg.src = img.src;
            lightboxCaption.textContent = title;
            lightbox.classList.add('open');
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('open');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('open');
        }
    });

    // 8. Estimador interactivo de cotización
    const calcService = document.getElementById('calc-service');
    const calcArea = document.getElementById('calc-area');
    const areaDisplay = document.getElementById('area-display');
    const estimatedPrice = document.getElementById('estimated-price');

    const updateEstimate = () => {
        const rate = parseFloat(calcService.value);
        const area = parseInt(calcArea.value, 10);
        const total = rate * area;

        areaDisplay.textContent = `${area} m²`;
        estimatedPrice.textContent = total.toLocaleString('es-MX', {
            style: 'currency',
            currency: 'MXN',
            maximumFractionDigits: 0,
        }) + ' MXN';
    };

    if (calcService && calcArea) {
        calcService.addEventListener('change', updateEstimate);
        calcArea.addEventListener('input', updateEstimate);
        updateEstimate();
    }

    // 9. Envío de formulario hacia WhatsApp oficial (333 946 2897)
    const quoteForm = document.getElementById('quote-form');
    const formFeedback = document.getElementById('form-feedback');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const ubicacion = document.getElementById('ubicacion').value;
            const servicio = document.getElementById('servicio-select').value;
            const detalles = document.getElementById('detalles').value.trim();

            const mensaje = `Hola *EAM Arquitectos*, solicito una cotización:%0A%0A` +
                `• *Nombre:* ${encodeURIComponent(nombre)}%0A` +
                `• *Teléfono:* ${encodeURIComponent(telefono)}%0A` +
                `• *Ubicación:* ${encodeURIComponent(ubicacion)}%0A` +
                `• *Servicio:* ${encodeURIComponent(servicio)}%0A` +
                `• *Detalles:* ${encodeURIComponent(detalles)}`;

            const whatsappUrl = `https://wa.me/523339462897?text=${mensaje}`;

            formFeedback.textContent = 'Redirigiendo a WhatsApp de EAM Arquitectos...';
            window.open(whatsappUrl, '_blank', 'noopener');
            quoteForm.reset();
        });
    }
});