/* ========================================
   COSMOS WEBSITE - OPTIMIZED JAVASCRIPT
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    initLoadingScreen();
    initStarfield();
    initSolarSystem();
    initMobileMenu();
    initScrollProgress();
    initScrollAnimations();
    initCounterAnimation();
    initShootingStars();
    initNavbarScroll();
});

/* ========================================
   LOADING SCREEN
   ======================================== */

function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen) {
        setTimeout(function() {
            loadingScreen.classList.add('hidden');
        }, 500);
    }
}

/* ========================================
   STARFIELD - 200 stars only
   ======================================== */

function initStarfield() {
    const starfield = document.getElementById('starfield');
    if (!starfield) return;

    const fragment = document.createDocumentFragment();
    
    for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        star.style.left = (Math.random() * 100) + '%';
        star.style.top = (Math.random() * 100) + '%';
        const size = Math.random() * 2.5 + 0.5;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.setProperty('--duration', (Math.random() * 4 + 2) + 's');
        star.style.setProperty('--opacity', (Math.random() * 0.5 + 0.3).toString());
        star.style.setProperty('--delay', (Math.random() * 4) + 's');

        fragment.appendChild(star);
    }

    starfield.appendChild(fragment);
}

/* ========================================
   SOLAR SYSTEM
   ======================================== */

function initSolarSystem() {
    const container = document.querySelector('.solar-system');
    if (!container) return;

    const planets = [
        { cls: 'mercury', orbit: 'orbit-mercury' },
        { cls: 'venus', orbit: 'orbit-venus' },
        { cls: 'earth', orbit: 'orbit-earth' },
        { cls: 'mars', orbit: 'orbit-mars' },
        { cls: 'jupiter', orbit: 'orbit-jupiter' },
        { cls: 'saturn', orbit: 'orbit-saturn', ring: true },
        { cls: 'uranus', orbit: 'orbit-uranus' },
        { cls: 'neptune', orbit: 'orbit-neptune' }
    ];

    const fragment = document.createDocumentFragment();

    planets.forEach(function(planet) {
        const orbit = document.createElement('div');
        orbit.className = 'orbit ' + planet.orbit;

        const planetOrbit = document.createElement('div');
        planetOrbit.className = 'planet-orbit';

        const dot = document.createElement('div');
        dot.className = 'planet-dot ' + planet.cls;

        if (planet.ring) {
            const ring = document.createElement('div');
            ring.className = 'saturn-ring';
            dot.appendChild(ring);
        }

        planetOrbit.appendChild(dot);
        orbit.appendChild(planetOrbit);
        fragment.appendChild(orbit);
    });

    container.appendChild(fragment);
}

/* ========================================
   MOBILE MENU
   ======================================== */

function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

/* ========================================
   SCROLL PROGRESS
   ======================================== */

function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (!progressBar) return;

    window.addEventListener('scroll', function() {
        var scrollTop = window.scrollY || document.documentElement.scrollTop;
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var percent = (scrollTop / docHeight) * 100;
        progressBar.style.width = percent + '%';
    }, { passive: true });
}

/* ========================================
   SCROLL ANIMATIONS
   ======================================== */

function initScrollAnimations() {
    var elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in');
    if (elements.length === 0) return;

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(function(el) { observer.observe(el); });
}

/* ========================================
   COUNTER ANIMATION
   ======================================== */

function initCounterAnimation() {
    var counters = document.querySelectorAll('.stat-number[data-target]');
    if (counters.length === 0) return;

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var el = entry.target;
                var target = parseInt(el.getAttribute('data-target'));
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(function(c) { observer.observe(c); });
}

function animateCounter(el, target) {
    var duration = 2000;
    var start = performance.now();

    function update(now) {
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
    }

    requestAnimationFrame(update);
}

/* ========================================
   SHOOTING STARS
   ======================================== */

function initShootingStars() {
    function create() {
        var star = document.createElement('div');
        star.className = 'shooting-star';
        star.style.left = (Math.random() * 50 + 10) + '%';
        star.style.top = (Math.random() * 30) + '%';

        document.body.appendChild(star);

        setTimeout(function() {
            if (star.parentNode) star.remove();
        }, 1000);

        setTimeout(create, Math.random() * 6000 + 3000);
    }

    setTimeout(create, 2000);
}

/* ========================================
   NAVBAR SCROLL
   ======================================== */

function initNavbarScroll() {
    var nav = document.querySelector('nav');
    if (!nav) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }, { passive: true });
}

console.log('🌌 COSMOS Website initialized!');
