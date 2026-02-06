// ==========================================
// Peaceful Dream Project - Main JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize
    initLanguageSwitcher();
    initSmoothScroll();
    initNavbar();
    initMobileMenu();
    initAnimations();

    // Load saved language or default to Japanese
    const savedLanguage = localStorage.getItem('pdp_language') || 'ja';
    changeLanguage(savedLanguage);
});

// ==========================================
// Language Switcher
// ==========================================

function initLanguageSwitcher() {
    const languageBtn = document.getElementById('languageBtn');
    const languageDropdown = document.getElementById('languageDropdown');
    const languageButtons = languageDropdown.querySelectorAll('button[data-lang]');

    // Toggle dropdown
    languageBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        languageDropdown.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        languageDropdown.classList.remove('active');
    });

    // Language selection
    languageButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const lang = button.getAttribute('data-lang');
            changeLanguage(lang);
            languageDropdown.classList.remove('active');
        });
    });
}

function changeLanguage(lang) {
    // Save to localStorage
    localStorage.setItem('pdp_language', lang);

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Update current language display
    const languageNames = {
        'ja': '日本語',
        'en': 'English',
        'zh-CN': '简体中文',
        'zh-TW': '繁體中文',
        'ko': '한국어',
        'ru': 'Русский'
    };
    document.getElementById('currentLanguage').textContent = languageNames[lang];

    // Apply translations
    applyTranslations(lang);
}

function applyTranslations(lang) {
    const translation = translations[lang];
    if (!translation) {
        console.error(`Translation not found for language: ${lang}`);
        return;
    }

    // Translate all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translatedText = translation[key];

        if (translatedText) {
            // Handle arrays (for features list)
            if (Array.isArray(translatedText)) {
                // This is for dynamic list items
                // Not used in current implementation, but kept for future use
            } else {
                element.textContent = translatedText;
            }
        }
    });

    // Translate app features lists (special handling)
    translateAppFeatures(lang);
}

function translateAppFeatures(lang) {
    const translation = translations[lang];

    // Pixiv app features
    const pixivFeatures = document.querySelectorAll('.app-card:nth-of-type(1) .app-features li span');
    if (translation.app_pixiv_features && pixivFeatures.length === translation.app_pixiv_features.length) {
        pixivFeatures.forEach((span, index) => {
            span.textContent = translation.app_pixiv_features[index];
        });
    }

    // Twitter app features
    const twitterFeatures = document.querySelectorAll('.app-card:nth-of-type(2) .app-features li span');
    if (translation.app_twitter_features && twitterFeatures.length === translation.app_twitter_features.length) {
        twitterFeatures.forEach((span, index) => {
            span.textContent = translation.app_twitter_features[index];
        });
    }
}

// ==========================================
// Smooth Scroll
// ==========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// Navbar Scroll Effect
// ==========================================

function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add shadow when scrolled
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 16px rgba(167, 139, 250, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(167, 139, 250, 0.1)';
        }

        lastScroll = currentScroll;
    });
}

// ==========================================
// Mobile Menu
// ==========================================

function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');

    if (!mobileMenuToggle) return;

    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');

        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'white';
            navMenu.style.padding = '1rem';
            navMenu.style.boxShadow = '0 4px 16px rgba(167, 139, 250, 0.15)';
            navMenu.style.borderRadius = '0 0 1rem 1rem';
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            navMenu.style.display = '';
            navMenu.style.flexDirection = '';
            navMenu.style.position = '';
            navMenu.style.top = '';
            navMenu.style.left = '';
            navMenu.style.right = '';
            navMenu.style.background = '';
            navMenu.style.padding = '';
            navMenu.style.boxShadow = '';
            navMenu.style.borderRadius = '';
        }
    });

    // Close mobile menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                navMenu.style.display = '';
            }
        });
    });
}

// ==========================================
// Scroll Animations
// ==========================================

function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const animatedElements = document.querySelectorAll(
        '.feature-card, .app-card, .pricing-card, .download-card, .faq-item, .chrome-extension-banner'
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ==========================================
// Download Button Handlers
// ==========================================

// Add event listeners for download buttons (for future implementation)
document.addEventListener('DOMContentLoaded', () => {
    const downloadButtons = document.querySelectorAll('.btn[href="#"]');

    downloadButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Check if it's not the Chrome store link
            if (!button.getAttribute('target')) {
                e.preventDefault();
                showDownloadModal();
            }
        });
    });
});

function showDownloadModal() {
    // Placeholder for future download modal
    alert('Coming Soon! Desktop versions will be available for download soon. 近日公開！デスクトップ版はもうすぐダウンロード可能になります。');
}

// ==========================================
// Utility Functions
// ==========================================

// Debounce function for scroll events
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

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ==========================================
// Analytics (Placeholder for future implementation)
// ==========================================

function trackEvent(category, action, label) {
    // Placeholder for Google Analytics or other tracking
    console.log('Track Event:', { category, action, label });

    // Example for future Google Analytics implementation:
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', action, {
    //         'event_category': category,
    //         'event_label': label
    //     });
    // }
}

// Track download button clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = button.textContent.trim();
        const buttonHref = button.getAttribute('href');

        if (buttonHref && buttonHref !== '#') {
            trackEvent('Button Click', 'Download', buttonText);
        }
    });
});

// ==========================================
// Console Easter Egg
// ==========================================

console.log('%c🌸 Peaceful Dream Project 🌸', 'color: #a78bfa; font-size: 24px; font-weight: bold;');
console.log('%cあなたの大切な思い出を、永遠に。', 'color: #f472b6; font-size: 16px;');
console.log('%cPreserve Your Precious Memories, Forever.', 'color: #60a5fa; font-size: 14px;');
console.log('%c\nMade with 💝 by Claude & Producer Shinichiro', 'color: #4ade80; font-size: 12px;');
