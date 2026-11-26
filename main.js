/* =====================================================
   StelloLabs - Main JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functionality
    initNavigation();
    initSmoothScroll();
    initScrollAnimations();
    initContactForm();
    initCarousel();
    initFloatingStars();
});

/* =====================================================
   Navigation
   ===================================================== */
function initNavigation() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect for header
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', String(navMenu.classList.contains('active')));
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            navToggle.focus();
        }
    });

    // Close mobile menu on resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/* =====================================================
   Smooth Scrolling
   ===================================================== */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Skip if it's just "#"
            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
                });
            }
        });
    });
}

/* =====================================================
   Scroll Animations
   ===================================================== */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.service-card, .about-card, .product-card, .contact-item');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(element);
    });
}

/* =====================================================
   Contact Form
   ===================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        const subject = encodeURIComponent(data.subject || 'Project enquiry — StelloLabs');
        const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`);
        window.location.href = `mailto:stellolabs@gmail.com?subject=${subject}&body=${body}`;
        // Keep the enquiry available if no email application is configured.
    });
}

/* =====================================================
   Notification System
   ===================================================== */
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 0.9375rem;
        font-weight: 500;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;

    // Add animation keyframes
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    // Add to page
    document.body.appendChild(notification);

    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        line-height: 1;
        opacity: 0.8;
    `;
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

/* =====================================================
   Active Navigation Highlighting
   ===================================================== */
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    const headerHeight = document.getElementById('header').offsetHeight;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - headerHeight - 100;
        const sectionHeight = section.offsetHeight;

        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* =====================================================
   About Section Carousel
   ===================================================== */
function initCarousel() {
    const carousel = document.getElementById('about-carousel');
    if (!carousel) return;

    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = carousel.querySelectorAll('.dot');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');

    let currentSlide = 0;
    let autoPlayInterval;
    const autoPlayDelay = 5000; // 5 seconds

    function goToSlide(index) {
        // Handle wrap-around
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        // Update slides
        slides.forEach((slide, i) => {
            slide.classList.remove('active', 'prev');
            if (i === currentSlide) {
                slide.classList.add('prev');
            }
        });

        slides[index].classList.add('active');

        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        currentSlide = index;
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function startAutoPlay() {
        stopAutoPlay();
        autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }

    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            startAutoPlay(); // Reset autoplay
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            startAutoPlay(); // Reset autoplay
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            startAutoPlay(); // Reset autoplay
        });
    });

    // Pause on hover
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);

    // Keyboard navigation
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            startAutoPlay();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            startAutoPlay();
        }
    });

    // Start autoplay
    startAutoPlay();
}

/* =====================================================
   Parallax Background Effects
   ===================================================== */
/* =====================================================
   Advanced Tech Backgrounds (Canvas & Spotlight)
   ===================================================== */

// Global Mouse Tracking (for CSS Masks)
document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;

    // Update CSS variables for masks
    document.body.style.setProperty('--mouse-x', `${x}px`);
    document.body.style.setProperty('--mouse-y', `${y}px`);

    // Move Cursor Torch if exists
    const torch = document.querySelector('.cursor-torch');
    if (torch) {
        torch.style.transform = `translate(${x}px, ${y}px)`;
    }
});

// Canvas Particle Network
function initCanvasNetwork() {
    const canvas = document.getElementById('network-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;

    // Resize handler
    function resize() {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    // Particles
    const particles = [];
    const particleCount = 80; // Minimalist density
    const connectionDistance = 150;
    const mouseDistance = 200;

    let mouse = { x: null, y: null };

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    canvas.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5; // Slow float
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce off edges
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            // Mouse interaction
            if (mouse.x != null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouseDistance) {
                    const forceDirectionX = dx / distance;
                    const forceDirectionY = dy / distance;
                    const force = (mouseDistance - distance) / mouseDistance;

                    // Gentle push/pull
                    this.vx += forceDirectionX * force * 0.05;
                    this.vy += forceDirectionY * force * 0.05;
                }
            }
        }

        draw() {
            ctx.fillStyle = 'rgba(66, 153, 225, 0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Init particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            // Connect particles
            for (let j = i; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(66, 153, 225, ${0.2 * (1 - distance / connectionDistance)})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }

            // Connect to mouse
            if (mouse.x != null) {
                const dx = particles[i].x - mouse.x;
                const dy = particles[i].y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouseDistance) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(66, 153, 225, ${0.4 * (1 - distance / mouseDistance)})`; // Stronger line to mouse
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

// Hero Starfield (Minimalist Moving Stars)
function initHeroStars() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;

    function resize() {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    // Star Config
    const stars = [];
    const starCount = 150; // Minimal amount
    let mouse = { x: width / 2, y: height / 2 };

    // Track mouse for parallax
    document.addEventListener('mousemove', (e) => {
        if (window.scrollY < height) { // Only track if hero is visible
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        }
    });

    class Star {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 1.5; // Tiny dots
            this.baseX = this.x;
            this.baseY = this.y;
            this.density = (Math.random() * 20) + 1; // Different speeds
        }

        draw() {
            ctx.fillStyle = 'rgba(66, 153, 225, 0.8)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }

        update() {
            // Parallax Movement: Stars move opposite to mouse
            // Calculate distance from center/mouse
            const dx = (mouse.x - width / 2);
            const dy = (mouse.y - height / 2);

            // Shift position based on mouse offset (Parallax)
            // Divide by density to create depth (some move fast, some slow)
            this.x = this.baseX - (dx / this.density);
            this.y = this.baseY - (dy / this.density);
        }
    }

    for (let i = 0; i < starCount; i++) {
        stars.push(new Star());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < stars.length; i++) {
            stars[i].update();
            stars[i].draw();
        }
        requestAnimationFrame(animate);
    }
    animate();
}

// Init everything
document.addEventListener('DOMContentLoaded', () => {
    initCanvasNetwork();


    // Add Torch Element
    const torch = document.createElement('div');
    torch.className = 'cursor-torch';
    document.body.appendChild(torch);
});

/* =====================================================
   Interactive Stats Section - Background Parallax
   ===================================================== */
function initStatsBackground() {
    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;

    // Create background element
    const bg = document.createElement('div');
    bg.className = 'stats-parallax-bg';
    statsSection.insertBefore(bg, statsSection.firstChild);

    statsSection.addEventListener('mousemove', (e) => {
        const rect = statsSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        // Move background opposite to mouse (parallax)
        const moveX = (x - 0.5) * -40; // Max 40px movement
        const moveY = (y - 0.5) * -40;

        bg.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    statsSection.addEventListener('mouseleave', () => {
        bg.style.transform = 'translate(0, 0)';
    });
}

// Add to init
document.addEventListener('DOMContentLoaded', initStatsBackground);

/* =====================================================
   Dark/Light Mode Toggle
   ===================================================== */
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Set initial theme
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    // Toggle theme on click
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Add a nice animation
        themeToggle.style.transform = 'rotate(360deg) scale(1.1)';
        setTimeout(() => {
            themeToggle.style.transform = '';
        }, 300);
    });

    // Listen for system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        }
    });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', initThemeToggle);

/* =====================================================
   Services Spotlight Effect
   ===================================================== */
function initServicesSpotlight() {
    const section = document.querySelector('.services-immersive');
    const spotlight = document.getElementById('spotlight-glow');

    if (!section || !spotlight) return;

    section.addEventListener('mousemove', (e) => {
        const rect = section.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        spotlight.style.left = x + 'px';
        spotlight.style.top = y + 'px';
    });
}

document.addEventListener('DOMContentLoaded', initServicesSpotlight);

/* =====================================================
   Partners Carousel - Mouse Direction Following
   ===================================================== */
function initPartnersCarousel() {
    const marquee = document.querySelector('.partners-marquee');
    const track = document.querySelector('.partners-track');

    if (!marquee || !track) return;

    let currentDirection = 'left'; // Default scroll direction
    let scrollPosition = 0;
    let animationId;
    const scrollSpeed = 1; // pixels per frame

    // Calculate the width of half the track (for seamless loop)
    const getHalfWidth = () => track.scrollWidth / 2;

    function animate() {
        if (currentDirection === 'left') {
            scrollPosition -= scrollSpeed;
            // Reset when we've scrolled half the width (seamless loop)
            if (Math.abs(scrollPosition) >= getHalfWidth()) {
                scrollPosition = 0;
            }
        } else {
            scrollPosition += scrollSpeed;
            // Reset when scrolling right
            if (scrollPosition >= 0) {
                scrollPosition = -getHalfWidth();
            }
        }

        track.style.transform = `translateX(${scrollPosition}px)`;
        animationId = requestAnimationFrame(animate);
    }

    // Start animation
    animate();

    // Change direction based on mouse position
    marquee.addEventListener('mousemove', (e) => {
        const rect = marquee.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const centerX = rect.width / 2;

        // If mouse is on left side, scroll left; if on right, scroll right
        currentDirection = mouseX < centerX ? 'left' : 'right';
    });

    // Pause on hover for better UX (optional - can remove for always-moving)
    marquee.addEventListener('mouseenter', () => {
        // Keep animating but at reduced speed could be added here
    });

    marquee.addEventListener('mouseleave', () => {
        // Reset to default direction when mouse leaves
        currentDirection = 'left';
    });
}

document.addEventListener('DOMContentLoaded', initPartnersCarousel);

/* =====================================================
   Floating Stars Background Effect
   ===================================================== */
function initFloatingStars() {
    const container = document.getElementById('floating-stars');
    if (!container) return;

    // Star configuration
    const starCount = 18;
    const colors = [
        { color: '#4299e1', shadow: 'rgba(66, 153, 225, 0.6)' },    // accent-blue
        { color: '#63b3ed', shadow: 'rgba(99, 179, 237, 0.6)' },    // accent-light
        { color: '#0ea5e9', shadow: 'rgba(14, 165, 233, 0.6)' },    // accent-cyan
        { color: '#2c5282', shadow: 'rgba(44, 82, 130, 0.5)' },     // primary-light
        { color: '#1a3a5c', shadow: 'rgba(26, 58, 92, 0.4)' }       // primary-blue
    ];

    // Create 4-pointed star SVG
    function createStarSVG(color) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 50 50');
        svg.setAttribute('fill', 'none');

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        // 4-pointed star path (matches Stello logo stars)
        path.setAttribute('d', 'M25 0 L28 20 L50 25 L28 30 L25 50 L22 30 L0 25 L22 20 Z');
        path.setAttribute('fill', color);

        svg.appendChild(path);
        return svg;
    }

    // Generate random value within range
    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    // Create stars
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'floating-star';

        // Random properties
        const size = random(12, 45);
        const colorSet = colors[Math.floor(Math.random() * colors.length)];
        const left = random(0, 100);
        const top = random(0, 100);
        const delay = random(0, 8);
        const floatDuration = random(15, 30);
        const twinkleDuration = random(2, 5);
        const rotation = random(0, 360);
        const driftX = random(-60, 60);
        const driftY = random(-80, 80);
        const minOpacity = random(0.15, 0.35);
        const maxOpacity = random(0.5, 0.85);

        // Apply styles
        star.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            top: ${top}%;
            --delay: ${delay}s;
            --float-duration: ${floatDuration}s;
            --twinkle-duration: ${twinkleDuration}s;
            --rotation: ${rotation}deg;
            --drift-x: ${driftX}px;
            --drift-y: ${driftY}px;
            --min-opacity: ${minOpacity};
            --max-opacity: ${maxOpacity};
            --star-color: ${colorSet.shadow};
        `;

        // Add SVG star
        star.appendChild(createStarSVG(colorSet.color));
        container.appendChild(star);
    }
}
