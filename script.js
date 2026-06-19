/* ================================================================
   IBRAHIM FARAHAT - PROFESSIONAL PORTFOLIO
   JavaScript - Animations, Interactions & Functionality
   ================================================================ */

// ================================================================
// 1. TYPING ANIMATION
// ================================================================

// Two-phase typing: first type name, then type role - both stay permanently
const heroName = "Ibrahim Farahat";
const heroRole = "Software Engineer";
const typingSpeed = 100;

function typeText(element, text, callback) {
    let i = 0;
    function type() {
        if (i < text.length) {
            element.textContent = text.substring(0, i + 1);
            i++;
            setTimeout(type, typingSpeed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

// Start typing animation when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const nameEl = document.querySelector('.typing-name');
    const nameCursor = document.querySelector('.typing-cursor-name');
    const roleEl = document.querySelector('.typing-role');
    const roleCursor = document.querySelector('.typing-cursor-role');

    if (!nameEl) return;

    // Phase 1: type the name
    typeText(nameEl, heroName, () => {
        // After name is done, hide name cursor, show role cursor and start role
        nameCursor.style.display = 'none';
        roleCursor.style.display = 'inline';
        setTimeout(() => {
            typeText(roleEl, heroRole, () => {
                // Role done - hide role cursor too (both stay visible as text)
                roleCursor.style.display = 'none';
            });
        }, 400);
    });
});

// ================================================================
// 2. SMOOTH SCROLL NAVIGATION
// ================================================================

const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Close hamburger menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Close menu
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Smooth scroll is handled by default with scroll-behavior: smooth
        updateActiveLink();
    });
});

// Toggle hamburger menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ================================================================
// 3. ACTIVE LINK HIGHLIGHTING BASED ON SCROLL
// ================================================================

function updateActiveLink() {
    let current = '';
    
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ================================================================
// 4. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ================================================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = entry.target.style.animation;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.section-title, .about-text, .timeline-item, .skill-category, ' +
        '.project-card, .cert-card, .activity-item, .language-card, ' +
        '.contact-subtitle, .contact-form, .contact-info'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// ================================================================
// 5. CONTACT FORM HANDLING
// ================================================================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[placeholder="Your Name"]').value;
        const email = contactForm.querySelector('input[placeholder="Your Email"]').value;
        const message = contactForm.querySelector('textarea[placeholder="Your Message"]').value;
        
        // Basic validation
        if (!name || !email || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Show success message
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// Notification system
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 25px',
        borderRadius: '8px',
        fontWeight: '500',
        zIndex: '9999',
        animation: 'slideInRight 0.3s ease',
        maxWidth: '300px',
        wordWrap: 'break-word'
    });
    
    if (type === 'success') {
        notification.style.backgroundColor = '#10b981';
        notification.style.color = 'white';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#ef4444';
        notification.style.color = 'white';
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add slide animations to global styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ================================================================
// 6. SMOOTH SCROLL OFFSET FOR FIXED NAVBAR
// ================================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const headerOffset = 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ================================================================
// 7. SKILL TAGS INTERACTIVE HOVER
// ================================================================

const skillTags = document.querySelectorAll('.skill-tag');

skillTags.forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.08)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ================================================================
// 8. PROJECT CARDS ADVANCED HOVER
// ================================================================

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const allCards = document.querySelectorAll('.project-card');
        allCards.forEach(c => {
            if (c !== this) {
                c.style.opacity = '0.7';
                c.style.filter = 'blur(2px)';
            }
        });
    });
    
    card.addEventListener('mouseleave', function() {
        const allCards = document.querySelectorAll('.project-card');
        allCards.forEach(c => {
            c.style.opacity = '1';
            c.style.filter = 'blur(0)';
        });
    });
});

// ================================================================
// 9. PARALLAX EFFECT FOR HERO SECTION
// ================================================================

const heroSection = document.querySelector('.hero');
const heroBackground = document.querySelector('.hero-background');

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const heroHeight = heroSection.offsetHeight;
    
    // Only apply parallax when hero is in view
    if (scrollPosition < heroHeight) {
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
    }
});

// ================================================================
// 10. COUNTER ANIMATION FOR STATISTICS
// ================================================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// ================================================================
// 11. DYNAMIC CERT CARD STAGGER
// ================================================================

const certCards = document.querySelectorAll('.cert-card');
certCards.forEach((card, index) => {
    card.style.setProperty('--index', index);
});

// ================================================================
// 12. LANGUAGE PROGRESS ANIMATION
// ================================================================

const languageProgressBars = document.querySelectorAll('.language-progress');

const languageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.style.width;
            entry.target.style.width = '0';
            setTimeout(() => {
                entry.target.style.width = width;
            }, 100);
            languageObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

languageProgressBars.forEach(bar => {
    languageObserver.observe(bar);
});

// ================================================================
// 13. MOBILE MENU CLOSE ON ORIENTATION CHANGE
// ================================================================

window.addEventListener('orientationchange', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
});

// ================================================================
// 14. PREVENT ZOOM ON DOUBLE TAP (Mobile UX)
// ================================================================

let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// ================================================================
// 15. ENHANCE ACCESSIBILITY - FOCUS MANAGEMENT
// ================================================================

// Add focus visible styles dynamically
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .nav-link:focus-visible,
    .btn:focus-visible,
    .project-link:focus-visible,
    .skill-tag:focus-visible {
        outline: 2px solid #a855f7;
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyle);

// ================================================================
// 16. SCROLL TO TOP BUTTON
// ================================================================

function createScrollTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    button.setAttribute('aria-label', 'Scroll to top');
    
    Object.assign(button.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #a855f7, #7e22ce)',
        border: 'none',
        color: 'white',
        cursor: 'pointer',
        display: 'none',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: '999',
        fontSize: '20px',
        transition: 'all 0.3s ease',
        boxShadow: '0 5px 20px rgba(168, 85, 247, 0.4)'
    });
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'flex';
        } else {
            button.style.display = 'none';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-5px)';
        button.style.boxShadow = '0 10px 30px rgba(168, 85, 247, 0.6)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
        button.style.boxShadow = '0 5px 20px rgba(168, 85, 247, 0.4)';
    });
}

document.addEventListener('DOMContentLoaded', createScrollTopButton);

// ================================================================
// 17. PERFORMANCE OPTIMIZATION - LAZY LOADING
// ================================================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ================================================================
// 18. KEYBOARD NAVIGATION ENHANCEMENT
// ================================================================

document.addEventListener('keydown', (e) => {
    // Close menu on Escape
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ================================================================
// 19. PERFORMANCE METRICS
// ================================================================

if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime + 'ms');
    });
}

// ================================================================
// 20. PREFERS REDUCED MOTION SUPPORT
// ================================================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
    document.documentElement.style.scrollBehavior = 'auto';
    const animations = document.createElement('style');
    animations.textContent = `
        * {
            animation: none !important;
            transition: none !important;
        }
    `;
    document.head.appendChild(animations);
}

// ================================================================
// 21. PRINT FRIENDLY STYLES
// ================================================================

const printStyles = document.createElement('style');
printStyles.media = 'print';
printStyles.textContent = `
    .navbar,
    .scroll-to-top,
    .scroll-indicator,
    .contact-form {
        display: none !important;
    }
    
    body {
        background: white;
        color: black;
    }
    
    a {
        text-decoration: underline;
    }
`;
document.head.appendChild(printStyles);

// ================================================================
// 22. CONSOLE WELCOME MESSAGE
// ================================================================

console.log(
    '%cWelcome to Ibrahim Farahat\'s Portfolio! 👨‍💻',
    'color: #a855f7; font-size: 16px; font-weight: bold;'
);
console.log(
    '%cFeel free to explore my projects and get in touch!',
    'color: #cbd5e1; font-size: 12px;'
);
console.log(
    '%cEmail: ibrahimfarahat01@gmail.com',
    'color: #a855f7; font-size: 12px;'
);
