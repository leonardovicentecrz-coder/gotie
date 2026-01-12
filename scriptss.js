// Datos de servicios
const services = [
    {
        icon: '🌐',
        title: 'Desarrollo Web',
        description: 'Sitios web corporativos modernos, responsivos y optimizados para SEO que impulsan tu presencia digital.'
    },
    {
        icon: '📱',
        title: 'Aplicaciones Empresariales',
        description: 'Soluciones personalizadas que automatizan procesos y mejoran la eficiencia de tu negocio.'
    },
    {
        icon: '🛒',
        title: 'E-commerce',
        description: 'Tiendas online completas con pasarelas de pago, gestión de inventario y análisis de ventas.'
    },
    {
        icon: '☁️',
        title: 'Soluciones Cloud',
        description: 'Migración y gestión de infraestructura en la nube para mayor escalabilidad y seguridad.'
    },
    {
        icon: '🔒',
        title: 'Ciberseguridad',
        description: 'Protección integral de tus sistemas y datos con las últimas tecnologías de seguridad.'
    },
    {
        icon: '📊',
        title: 'Consultoría IT',
        description: 'Asesoramiento estratégico para optimizar tu infraestructura tecnológica y procesos digitales.'
    }
];

// Datos de portafolio
const portfolioItems = [
    {
        title: 'Portal Bancario Corporativo',
        category: 'web',
        description: 'Plataforma web para gestión de cuentas empresariales',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop'
    },
    {
        title: 'App de Logística',
        category: 'app',
        description: 'Sistema de gestión de flotas y entregas en tiempo real',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop'
    },
    {
        title: 'Tienda Fashion Premium',
        category: 'ecommerce',
        description: 'E-commerce con más de 10,000 productos',
        image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&h=400&fit=crop'
    },
    {
        title: 'CRM Inmobiliario',
        category: 'app',
        description: 'Gestión integral de propiedades y clientes',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop'
    },
    {
        title: 'Marketplace B2B',
        category: 'ecommerce',
        description: 'Plataforma de compra-venta entre empresas',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop'
    },
    {
        title: 'Portal Educativo',
        category: 'web',
        description: 'Plataforma e-learning con más de 5,000 estudiantes',
        image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop'
    }
];

// Datos de testimonios
const testimonials = [
    {
        text: 'LAVA transformó completamente nuestra presencia digital. El sitio web que desarrollaron nos ha traído más de 50 solicitudes de cotización al mes. Hemos cerrado proyectos de construcción por más de $500,000 gracias a la plataforma. La inversión se pagó sola en menos de 2 meses.',
        author: 'Ing. Roberto Pimentel',
        position: 'Director General, Estructuras y Arcotechos Pimentel'
    },
    {
        text: 'El sistema de gestión de flotas desarrollado por LAVA nos ahorró $180,000 en el primer año. Ahora controlamos toda nuestra operación en tiempo real y nuestros clientes están más satisfechos que nunca. No podemos imaginar volver a trabajar sin esta plataforma.',
        author: 'Lic. María Mercado',
        position: 'Directora de Operaciones, Autotransportes Mercop'
    },
    {
        text: 'Nunca pensamos que una tienda online podría superar las ventas de nuestras 3 sucursales físicas combinadas. LAVA no solo nos dio tecnología de primera, sino que nos enseñó a vender en el mundo digital. Hoy facturamos más de $2 millones al año online.',
        author: 'Laura Arteaga',
        position: 'CEO & Fundadora, Lar Fashion Store'
    },
    {
        text: 'Trabajar con LAVA fue la mejor decisión que tomamos. Son profesionales, cumplidos y siempre están disponibles cuando los necesitamos. El portal web aumentó nuestras consultas en 285% y nuestro ROI fue positivo desde el primer mes.',
        author: 'Carlos Ramírez',
        position: 'Director de Marketing, Grupo Constructor del Norte'
    },
    {
        text: 'La aplicación móvil que LAVA desarrolló para nuestra empresa revolucionó la forma en que trabajamos. Nuestros vendedores ahora cierran negocios 3 veces más rápido y tenemos toda la información al alcance de la mano. Excelente servicio y soporte.',
        author: 'Ana Patricia Soto',
        position: 'Gerente General, Distribuidora del Pacífico'
    }
];

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHeroCarousel();
    
    // Renderizar solo si los elementos existen en la página
    if (document.getElementById('servicesGrid')) {
        renderServices();
    }
    
    if (document.getElementById('portfolioGrid')) {
        renderPortfolio();
        initPortfolioFilters();
    }
    
    if (document.getElementById('testimonialsSlider')) {
        renderTestimonials();
        initTestimonialSlider();
    }
    
    if (document.getElementById('contactForm')) {
        initContactForm();
    }
    
    if (document.querySelector('.stats')) {
        initStatsCounter();
    }
    
    initScrollAnimations();
});

// Hero Carousel
function initHeroCarousel() {
    const carousel = document.getElementById('heroCarousel');
    if (!carousel) return;
    
    const slides = carousel.querySelectorAll('.carousel-slide');
    let currentSlide = 0;
    
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    
    // Cambiar slide cada 5 segundos
    setInterval(nextSlide, 5000);
}

// Navegación
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function scrollToSection(sectionId) {
    window.location.href = `index.html#${sectionId}`;
}

// Hacer scrollToSection global
window.scrollToSection = scrollToSection;

// Renderizar servicios
function renderServices() {
    const servicesGrid = document.getElementById('servicesGrid');
    
    services.forEach((service, index) => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.style.animationDelay = `${index * 0.1}s`;
        
        serviceCard.innerHTML = `
            <div class="service-icon">${service.icon}</div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        
        servicesGrid.appendChild(serviceCard);
    });
}

// Renderizar portafolio
function renderPortfolio() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    if (!portfolioGrid) return;
    
    // Usar datos extendidos si estamos en la página de portafolio
    const itemsToRender = window.location.pathname.includes('portafolio') ? portfolioItemsExtended : portfolioItems;
    
    itemsToRender.forEach((item, index) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = `portfolio-item ${item.category}`;
        portfolioItem.setAttribute('data-category', item.category);
        
        portfolioItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="portfolio-image">
            <div class="portfolio-overlay">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        `;
        
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Filtros de portafolio
function initPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Actualizar botón activo
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filtrar items
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeIn 0.5s ease-in';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
}

// Testimonios
function renderTestimonials() {
    const slider = document.getElementById('testimonialsSlider');
    const dots = document.getElementById('sliderDots');
    
    testimonials.forEach((testimonial, index) => {
        // Crear tarjeta
        const card = document.createElement('div');
        card.className = `testimonial-card ${index === 0 ? 'active' : ''}`;
        card.innerHTML = `
            <p class="testimonial-text">"${testimonial.text}"</p>
            <p class="testimonial-author">${testimonial.author}</p>
            <p class="testimonial-position">${testimonial.position}</p>
        `;
        slider.appendChild(card);
        
        // Crear dot
        const dot = document.createElement('span');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => showTestimonial(index));
        dots.appendChild(dot);
    });
}

let currentTestimonial = 0;

function initTestimonialSlider() {
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }, 5000);
}

function showTestimonial(index) {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    
    cards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    currentTestimonial = index;
}

// Formulario de contacto
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            company: document.getElementById('company').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };
        
        // Simular envío
        console.log('Formulario enviado:', formData);
        
        // Mostrar mensaje de éxito
        alert('¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.');
        form.reset();
    });
}

// Contador de estadísticas
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;
    
    const animateStats = () => {
        if (animated) return;
        
        const statsSection = document.querySelector('.stats');
        const rect = statsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (isVisible) {
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const increment = target / 100;
                let current = 0;
                
                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        stat.textContent = Math.ceil(current);
                        setTimeout(updateCounter, 20);
                    } else {
                        stat.textContent = target;
                    }
                };
                
                updateCounter();
            });
            animated = true;
        }
    };
    
    window.addEventListener('scroll', animateStats);
}

// Animaciones al scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos
    const elementsToAnimate = document.querySelectorAll('.service-card, .portfolio-item, .stat-item');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Hacer scrollToSection global para el botón del hero
window.scrollToSection = scrollToSection;

// Datos adicionales para expandir portafolio
const portfolioItemsExtended = [
    {
        title: 'Sistema ERP Industrial',
        category: 'app',
        description: 'Plataforma integral de gestión para manufactura con control de producción, inventarios y finanzas',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop'
    },
    {
        title: 'Portal Inmobiliario Premium',
        category: 'web',
        description: 'Sitio web para desarrolladora inmobiliaria con tours virtuales 360° y cotizador en línea',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop'
    },
    {
        title: 'Marketplace Agrícola B2B',
        category: 'ecommerce',
        description: 'Plataforma de compra-venta de productos agrícolas entre productores y distribuidores',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop'
    },
    {
        title: 'App Restaurante Multi-sucursal',
        category: 'app',
        description: 'Sistema de pedidos, inventarios y gestión de sucursales para cadena de restaurantes',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop'
    },
    {
        title: 'Tienda de Electrónica Online',
        category: 'ecommerce',
        description: 'E-commerce especializado con comparador de productos y financiamiento integrado',
        image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=600&h=400&fit=crop'
    },
    {
        title: 'Portal Médico Privado',
        category: 'web',
        description: 'Plataforma web para clínica con sistema de citas, telemedicina y expedientes digitales',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop'
    },
    {
        title: 'App Fitness & Wellness',
        category: 'app',
        description: 'Aplicación móvil para gimnasios con planes personalizados y seguimiento nutricional',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop'
    },
    {
        title: 'E-commerce de Joyería',
        category: 'ecommerce',
        description: 'Tienda online premium con visualizador 3D de joyas y certificados de autenticidad',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop'
    },
    {
        title: 'Portal Educativo Empresarial',
        category: 'web',
        description: 'Plataforma de capacitación corporativa con cursos, certificaciones y reportes',
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop'
    }
];