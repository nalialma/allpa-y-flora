// ============================================
// CONFIGURACIÓN INICIAL
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initSplashScreen();
    initNavigation();
    initCustomCursor();
    init3DBackground();
    initScrollAnimations();
    initCardEffects();
    initMap();
    initServiceHover();
    initResponsive();
});

// ============================================
// SPLASH SCREEN
// ============================================
function initSplashScreen() {
    const splash = document.getElementById('splash');
    const logoImage = document.getElementById('logo-image');
    
    // Ocultar splash después de 3 segundos
    setTimeout(() => {
        splash.style.opacity = '0';
        setTimeout(() => {
            splash.style.display = 'none';
        }, 600);
    }, 3000);
}

// ============================================
// NAVEGACIÓN
// ============================================
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle menu móvil
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Animación hamburguesa
            const spans = navToggle.querySelectorAll('span');
            if (navToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(12px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-12px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Cerrar menú al hacer click en un link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Scroll suave
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.nav-brutalist').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Cambiar estilo de nav al hacer scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.nav-brutalist');
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            nav.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
}

// ============================================
// CURSOR PERSONALIZADO
// ============================================
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (!cursor || !follower) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let followerX = 0;
    let followerY = 0;
    
    // Actualizar posición del mouse
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Animar cursor con retraso
    function animate() {
        // Cursor principal
        cursorX += (mouseX - cursorX) * 0.3;
        cursorY += (mouseY - cursorY) * 0.3;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        // Cursor follower
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        
        requestAnimationFrame(animate);
    }
    animate();
    
    // Efectos hover en elementos interactivos
    const interactiveElements = document.querySelectorAll('a, button, .card-3d, .service-item');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            follower.style.transform = 'scale(1.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            follower.style.transform = 'scale(1)';
        });
    });
}

// ============================================
// BACKGROUND 3D CON THREE.JS
// ============================================
function init3DBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas || typeof THREE === 'undefined') return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.position.z = 5;
    
    // Crear partículas flotantes (plantas)
    const geometry = new THREE.BufferGeometry();
    const particlesCount = 50;
    const posArray = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const material = new THREE.PointsMaterial({
        size: 0.05,
        color: 0x2D5016,
        transparent: true,
        opacity: 0.6
    });
    
    const particlesMesh = new THREE.Points(geometry, material);
    scene.add(particlesMesh);
    
    // Animación
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });
    
    function animate() {
        requestAnimationFrame(animate);
        
        // Rotar partículas
        particlesMesh.rotation.x += 0.0005;
        particlesMesh.rotation.y += 0.0005;
        
        // Mover con el mouse
        particlesMesh.rotation.x += mouseY * 0.0001;
        particlesMesh.rotation.y += mouseX * 0.0001;
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Responsive
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// ============================================
// ANIMACIONES AL SCROLL
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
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
    const animatedElements = document.querySelectorAll(
        '.content-card, .service-item, .contact-card, .section-header'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// EFECTOS 3D EN TARJETAS
// ============================================
function initCardEffects() {
    const cards = document.querySelectorAll('[data-tilt]');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg) 
                scale3d(1.05, 1.05, 1.05)
            `;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
        
        card.style.transition = 'transform 0.3s ease';
    });
}

// ============================================
// MAPA INTERACTIVO
// ============================================
function initMap() {
    if (typeof L === 'undefined') return;
    
    // Coordenadas de Salta, Argentina
    const saltaCoords = [-24.7859, -65.4117];
    
    const map = L.map('map', {
        center: saltaCoords,
        zoom: 12,
        zoomControl: true,
        scrollWheelZoom: false
    });
    
    // Estilo del mapa con tema personalizado
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap contributors © CARTO',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);
    
    // Icono personalizado
    const customIcon = L.divIcon({
        className: 'custom-marker',
        html: '<div style="font-size: 2rem;">🌿</div>',
        iconSize: [40, 40],
        iconAnchor: [20, 40]
    });
    
    // Marcador principal
    const marker = L.marker(saltaCoords, { icon: customIcon }).addTo(map);
    marker.bindPopup(`
        <div style="text-align: center; font-family: 'Space Grotesk', sans-serif;">
            <h3 style="color: #2D5016; margin-bottom: 0.5rem;">Allpa y Flora</h3>
            <p style="margin: 0;">Salta, Argentina</p>
        </div>
    `);
    
    // Agregar ubicaciones adicionales de ejemplo
    const locations = [
        { coords: [-24.7900, -65.4200], name: 'Centro de Sanación Norte' },
        { coords: [-24.7800, -65.4000], name: 'Jardín Medicinal Este' },
        { coords: [-24.7950, -65.4150], name: 'Huerto Ancestral Sur' }
    ];
    
    locations.forEach(location => {
        const locMarker = L.marker(location.coords, { icon: customIcon }).addTo(map);
        locMarker.bindPopup(`
            <div style="text-align: center; font-family: 'Space Grotesk', sans-serif;">
                <p style="margin: 0; font-weight: 600;">${location.name}</p>
            </div>
        `);
    });
    
    // Habilitar scroll al hacer click
    map.once('click', function() {
        map.scrollWheelZoom.enable();
    });
}

// ============================================
// HOVER EN SERVICIOS
// ============================================
function initServiceHover() {
    const serviceItems = document.querySelectorAll('.service-item');
    
    serviceItems.forEach((item, index) => {
        item.addEventListener('mouseenter', () => {
            // Cambiar color de fondo basado en el servicio
            const colors = ['#4A7C2F', '#8B4513', '#2D5016', '#6B4423'];
            const color = colors[index % colors.length];
            
            item.style.borderColor = color;
            
            const tag = item.querySelector('.service-tag');
            if (tag) {
                tag.style.background = color;
                tag.style.color = '#FFFEF7';
            }
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.borderColor = '#0A0A0A';
            
            const tag = item.querySelector('.service-tag');
            if (tag) {
                tag.style.background = '#E8B923';
                tag.style.color = '#0A0A0A';
            }
        });
    });
}

// ============================================
// FUNCIONALIDAD RESPONSIVA
// ============================================
function initResponsive() {
    // Ajustar elementos según el tamaño de pantalla
    function handleResize() {
        const width = window.innerWidth;
        
        // Ajustar tamaño de fuente para móviles
        if (width < 480) {
            document.documentElement.style.fontSize = '14px';
        } else if (width < 768) {
            document.documentElement.style.fontSize = '15px';
        } else {
            document.documentElement.style.fontSize = '16px';
        }
    }
    
    window.addEventListener('resize', handleResize);
    handleResize();
}

// ============================================
// EFECTOS DE PARALLAX
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Parallax en hero
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
    
    // Parallax en decoraciones
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        const speed = 0.2 + (index * 0.1);
        card.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ============================================
// ANIMACIÓN DE NÚMEROS (contador)
// ============================================
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// ============================================
// LAZY LOADING DE IMÁGENES
// ============================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ============================================
// GLITCH TEXT EFFECT
// ============================================
function initGlitchEffect() {
    const glitchElements = document.querySelectorAll('.glitch-title');
    
    glitchElements.forEach(element => {
        const text = element.textContent;
        element.setAttribute('data-text', text);
    });
}

// ============================================
// SMOOTH REVEAL ANIMATIONS
// ============================================
function initRevealAnimations() {
    const reveals = document.querySelectorAll('[data-reveal]');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.15
    });
    
    reveals.forEach(element => {
        revealObserver.observe(element);
    });
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Debounce function para eventos que se disparan mucho
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function para scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// ACCESIBILIDAD
// ============================================
function initAccessibility() {
    // Focus visible solo con teclado
    document.addEventListener('mousedown', () => {
        document.body.classList.add('using-mouse');
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.remove('using-mouse');
        }
    });
    
    // Skip to content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Saltar al contenido principal';
    document.body.prepend(skipLink);
}

// ============================================
// CONSOLE EASTER EGG
// ============================================
console.log('%c🌿 Allpa y Flora 🌿', 'font-size: 2rem; color: #2D5016; font-weight: bold;');
console.log('%cRaíces ancestrales, cura natural', 'font-size: 1rem; color: #8B4513; font-style: italic;');
console.log('%cSitio creado con 💚 por Séptima Pacha Co.', 'font-size: 0.9rem; color: #4A7C2F;');

// ============================================
// ERROR HANDLING
// ============================================
window.addEventListener('error', (e) => {
    console.error('Error detectado:', e.error);
});

// ============================================
// INICIALIZACIÓN FINAL
// ============================================
initGlitchEffect();
initRevealAnimations();
initLazyLoading();
initAccessibility();

console.log('✅ Todos los módulos cargados correctamente');
