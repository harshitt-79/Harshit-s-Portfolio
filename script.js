// ============================================
// PREMIUM PORTFOLIO v2.0 - Main JavaScript
// Author: Harshit Kumar Singh
// ============================================

'use strict';

// ============================================
// DOM ELEMENTS
// ============================================
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const loader = document.getElementById('loader');
const backToTop = document.getElementById('backToTop');
const heroParticles = document.getElementById('heroParticles');

// ============================================
// LOADING SCREEN
// ============================================
const loaderProgress = document.getElementById('loaderProgress');
const loaderPercent = document.getElementById('loaderPercent');
let progress = 0;

function animateLoader() {
    const duration = 1800;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        progress = Math.min((elapsed / duration) * 100, 100);
        
        const rounded = Math.floor(progress);
        if (loaderProgress) loaderProgress.style.width = `${progress}%`;
        if (loaderPercent) loaderPercent.textContent = `${rounded}%`;
        
        if (progress < 100) {
            requestAnimationFrame(update);
        } else {
            setTimeout(() => {
                loader.classList.add('hidden');
            }, 300);
        }
    }
    
    requestAnimationFrame(update);
}

window.addEventListener('load', () => {
    animateLoader();
});

// ============================================
// NAVIGATION
// ============================================
// Sticky navbar effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    // Active nav link highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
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

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    
    // Accessibility: focus first menu item when opening
    if (navMenu.classList.contains('active')) {
        const firstLink = navMenu.querySelector('.nav-link');
        if (firstLink) setTimeout(() => firstLink.focus(), 100);
    }
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        closeMobileMenu();
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
        closeMobileMenu();
    }
});

// Close mobile menu on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMobileMenu();
        hamburger.focus();
    }
});

// Close menu on mobile CTA links
document.querySelectorAll('.mobile-contact a').forEach(link => {
    link.addEventListener('click', () => {
        closeMobileMenu();
    });
});

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
}

// Back to top
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// HERO PARTICLES
// ============================================
function initParticles() {
    if (!heroParticles) return;

    const canvas = document.createElement('canvas');
    heroParticles.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let particles = [];
    const particleCount = 40;

    function resizeCanvas() {
        canvas.width = heroParticles.offsetWidth;
        canvas.height = heroParticles.offsetHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.4 + 0.1;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(245, 166, 35, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// ============================================
// FAQ ACCORDION
// ============================================
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        const isActive = faqItem.classList.contains('active');

        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
const revealElements = document.querySelectorAll('.section-header, .service-card, .project-card, .trust-card, .process-step, .premium-split, .contact-card, .pricing-card, .custom-website-card, .pricing-notice, .testimonial-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    revealObserver.observe(el);
});

// ============================================
// PREMIUM SPLIT SECTION ANIMATION
// ============================================
const splitSection = document.querySelector('.premium-split');
const aboutElements = document.querySelectorAll('.about-image-split, .about-content-split, .about-header-split, .about-heading-split, .about-title-split, .about-body-split, .about-description-split, .value-item-split, .about-cta-split');

if (splitSection) {
    splitSection.style.opacity = '0';
    splitSection.style.transform = 'translateY(40px)';
    splitSection.style.transition = 'all 0.8s ease';

    const splitObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                aboutElements.forEach((el, index) => {
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(30px)';
                    el.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.08}s`;
                    
                    setTimeout(() => {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }, 200 + (index * 80));
                });
                
                splitObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    splitObserver.observe(splitSection);
}

// ============================================
// PRICING SECTION ANIMATION
// ============================================
const pricingSection = document.querySelector('.pricing');
const pricingCards = document.querySelectorAll('.pricing-card');

if (pricingSection) {
    const pricingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                pricingCards.forEach((card, index) => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(40px)';
                    card.style.transition = `all 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
                    
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 150 + (index * 100));
                });
                
                pricingObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    pricingObserver.observe(pricingSection);
}

// ============================================
// WHATSAPP FORM HANDLING
// ============================================
const phoneNumber = '7779889498';

document.getElementById('whatsappSubmit')?.addEventListener('click', function () {
    const form = document.getElementById('contactForm');
    const name = form.querySelector('input[aria-label="Your name"]')?.value?.trim() || '';
    const email = form.querySelector('input[aria-label="Email address"]')?.value?.trim() || '';
    const phone = form.querySelector('input[aria-label="Phone number"]')?.value?.trim() || '';
    const company = form.querySelector('input[aria-label="Company name"]')?.value?.trim() || '';
    const budget = form.querySelector('select[aria-label="Project budget range"]')?.value || '';
    const message = form.querySelector('textarea[aria-label="Project details"]')?.value?.trim() || '';

    if (!name || !email || !message) {
        alert('Please fill in your name, email address, and project details before sending.');
        return;
    }

    const text = encodeURIComponent(
        `Hello Harshit,%0A%0A` +
        `I am interested in your web development services.%0A%0A` +
        `Name: ${name}%0A` +
        `Email: ${email}%0A` +
        `Phone: ${phone}%0A` +
        `Company: ${company}%0A` +
        `Budget: ${budget}%0A` +
        `Project Details: ${message}`
    );

    const url = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(url, '_blank');
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Debounce function for resize events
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

// Optimized resize handler
window.addEventListener('resize', debounce(() => {
    // Recalculate any size-dependent values
}, 250));

// ============================================
// INITIALIZATION
// ============================================
console.log('🚀 Portfolio v2.0 initialized successfully');
console.log('💻 Built by Harshit Kumar Singh');
console.log('✨ Ready for business!');