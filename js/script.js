// ============================================
// KIDDIE FARM JUNIOR SCHOOL - JAVASCRIPT
// ============================================

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
});

// ============================================
// LOADING SCREEN
// ============================================
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);
});

// ============================================
// NAVIGATION BAR
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky navbar on scroll
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger menu toggle
hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active nav link on scroll
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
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

// ============================================
// SCROLL INDICATOR
// ============================================
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            const offsetTop = aboutSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
}

// ============================================
// BACK TO TOP BUTTON
// ============================================
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// GALLERY LIGHTBOX
// ============================================
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.querySelector('.lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');

galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close lightbox
lightboxClose.addEventListener('click', function() {
    closeLightbox();
});

lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ============================================
// INQUIRY FORM VALIDATION & SUBMISSION
// ============================================
const inquiryForm = document.getElementById('inquiry-form');

if (inquiryForm) {
    inquiryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = {
            childName: document.getElementById('child-name').value.trim(),
            childAge: document.getElementById('child-age').value,
            gradeInterest: document.getElementById('grade-interest').value,
            parentName: document.getElementById('parent-name').value.trim(),
            parentEmail: document.getElementById('parent-email').value.trim(),
            parentPhone: document.getElementById('parent-phone').value.trim(),
            message: document.getElementById('message').value.trim()
        };
        
        // Validation
        if (!validateInquiryForm(formData)) {
            return;
        }
        
        // Simulate form submission
        showNotification('Thank you! Your inquiry has been submitted successfully. We will contact you soon!', 'success');
        
        // Reset form
        inquiryForm.reset();
    });
}

function validateInquiryForm(data) {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.parentEmail)) {
        showNotification('Please enter a valid email address.', 'error');
        return false;
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(data.parentPhone)) {
        showNotification('Please enter a valid phone number.', 'error');
        return false;
    }
    
    // Age validation
    if (data.childAge < 2 || data.childAge > 12) {
        showNotification('Child age must be between 2 and 12 years.', 'error');
        return false;
    }
    
    return true;
}

// ============================================
// CONTACT FORM VALIDATION & SUBMISSION
// ============================================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('contact-name').value.trim(),
            email: document.getElementById('contact-email').value.trim(),
            phone: document.getElementById('contact-phone').value.trim(),
            subject: document.getElementById('contact-subject').value.trim(),
            message: document.getElementById('contact-message').value.trim()
        };
        
        if (!validateContactForm(formData)) {
            return;
        }
        
        // Simulate form submission
        showNotification('Thank you for your message! We will get back to you as soon as possible.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

function validateContactForm(data) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address.', 'error');
        return false;
    }
    
    if (data.name.length < 2) {
        showNotification('Please enter your full name.', 'error');
        return false;
    }
    
    if (data.message.length < 10) {
        showNotification('Please enter a message with at least 10 characters.', 'error');
        return false;
    }
    
    return true;
}

// ============================================
// NEWSLETTER FORM
// ============================================
const newsletterForm = document.getElementById('newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        showNotification('Thank you for subscribing to our newsletter!', 'success');
        this.reset();
    });
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles if not already added
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: ${type === 'success' ? '#4ECDC4' : '#FF6B9D'};
                color: white;
                padding: 20px 25px;
                border-radius: 15px;
                box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
                z-index: 10000;
                animation: slideInRight 0.3s ease;
                max-width: 400px;
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 15px;
            }
            .notification-content i {
                font-size: 1.5rem;
            }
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
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ============================================
// COUNTDOWN TIMER
// ============================================
function updateCountdown() {
    const countdownElement = document.querySelector('.countdown[data-date]');
    if (!countdownElement) return;
    
    const targetDate = new Date(countdownElement.getAttribute('data-date')).getTime();
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    if (distance < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
}

// Update countdown every minute
if (document.querySelector('.countdown[data-date]')) {
    updateCountdown();
    setInterval(updateCountdown, 60000);
}

// ============================================
// DOWNLOAD FORM BUTTON
// ============================================
const downloadFormBtn = document.getElementById('download-form');

if (downloadFormBtn) {
    downloadFormBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Application form download will be available soon! For now, please contact us directly.', 'info');
    });
}

// ============================================
// ANIMATED COUNTERS (if needed)
// ============================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = Math.floor(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ============================================
// PARALLAX SCROLLING EFFECT
// ============================================
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-elements');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ============================================
// INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements that need scroll animations
document.querySelectorAll('.program-card, .teacher-card, .gallery-item, .event-card, .news-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// BUTTON PRESS ANIMATION
// ============================================
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ============================================
// FORM INPUT ANIMATIONS
// ============================================
document.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
    
    // Check if input has value on load
    if (input.value) {
        input.parentElement.classList.add('focused');
    }
});

// ============================================
// CARD HOVER EFFECTS ENHANCEMENT
// ============================================
document.querySelectorAll('.program-card, .teacher-card, .event-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ============================================
// DARK MODE TOGGLE
// ============================================
const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
}

darkModeToggle.addEventListener('click', function() {
    body.classList.toggle('dark-mode');
    const theme = body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
});

// ============================================
// TESTIMONIALS SLIDER
// ============================================
let currentTestimonialIndex = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        if (i === index) {
            testimonial.classList.add('active');
        }
    });
    
    testimonialDots.forEach((dot, i) => {
        dot.classList.remove('active');
        if (i === index) {
            dot.classList.add('active');
        }
    });
}

function changeTestimonial(direction) {
    currentTestimonialIndex += direction;
    
    if (currentTestimonialIndex < 0) {
        currentTestimonialIndex = testimonials.length - 1;
    } else if (currentTestimonialIndex >= testimonials.length) {
        currentTestimonialIndex = 0;
    }
    
    showTestimonial(currentTestimonialIndex);
}

function currentTestimonial(index) {
    currentTestimonialIndex = index - 1;
    showTestimonial(currentTestimonialIndex);
}

// Auto-rotate testimonials
setInterval(() => {
    changeTestimonial(1);
}, 5000);

// ============================================
// CLASSROOM SLIDER
// ============================================
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.classroom-slide');
const slideIndicators = document.querySelectorAll('.slide-indicators .indicator');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
    
    slideIndicators.forEach((indicator, i) => {
        indicator.classList.remove('active');
        if (i === index) {
            indicator.classList.add('active');
        }
    });
}

function changeSlide(direction) {
    currentSlideIndex += direction;
    
    if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    } else if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    }
    
    showSlide(currentSlideIndex);
}

function currentSlide(index) {
    currentSlideIndex = index - 1;
    showSlide(currentSlideIndex);
}

// Auto-rotate slides
setInterval(() => {
    changeSlide(1);
}, 4000);

// ============================================
// VIDEO PLACEHOLDER CLICK
// ============================================
const videoPlaceholder = document.querySelector('.video-placeholder');
if (videoPlaceholder) {
    videoPlaceholder.addEventListener('click', function() {
        // Replace with actual video embed or modal
        showNotification('Video tour coming soon! Contact us for a physical tour.', 'info');
    });
}

// ============================================
// PWA SERVICE WORKER REGISTRATION
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed:', err);
            });
    });
}

// ============================================
// PUSH NOTIFICATIONS (Optional)
// ============================================
function requestNotificationPermission() {
    if ('Notification' in window && 'serviceWorker' in navigator) {
        Notification.requestPermission().then(function(permission) {
            if (permission === 'granted') {
                showNotification('Notifications enabled! You\'ll receive updates about school events.', 'success');
            }
        });
    }
}

// Show notification permission request after user interacts with site
let notificationRequested = false;
document.addEventListener('click', function() {
    if (!notificationRequested && 'Notification' in window) {
        setTimeout(() => {
            // Uncomment to enable notification requests
            // requestNotificationPermission();
            notificationRequested = true;
        }, 5000);
    }
}, { once: true });

// ============================================
// INSTAGRAM FEED INTEGRATION
// ============================================
// Note: To use Instagram API, you'll need:
// 1. Instagram Business Account
// 2. Facebook App with Instagram Basic Display API
// 3. Access Token

// Function to fetch Instagram posts (requires API setup)
async function fetchInstagramFeed() {
    // Replace with your Instagram API endpoint
    const INSTAGRAM_API_URL = 'YOUR_INSTAGRAM_API_ENDPOINT';
    const ACCESS_TOKEN = 'YOUR_ACCESS_TOKEN';
    
    try {
        // Uncomment when API is set up:
        /*
        const response = await fetch(`${INSTAGRAM_API_URL}?access_token=${ACCESS_TOKEN}`);
        const data = await response.json();
        
        const instagramGrid = document.getElementById('instagram-grid');
        if (instagramGrid && data.data) {
            instagramGrid.innerHTML = '';
            data.data.slice(0, 6).forEach(post => {
                const postElement = document.createElement('div');
                postElement.className = 'instagram-post';
                postElement.innerHTML = `
                    <img src="${post.media_url}" alt="${post.caption || 'Instagram Post'}">
                    <div class="instagram-overlay">
                        <i class="fab fa-instagram"></i>
                        <span>View on Instagram</span>
                    </div>
                `;
                postElement.addEventListener('click', () => {
                    window.open(post.permalink, '_blank');
                });
                instagramGrid.appendChild(postElement);
            });
        }
        */
    } catch (error) {
        console.log('Instagram feed: Using placeholder images. Set up Instagram API for live feed.');
    }
}

// Initialize Instagram feed on load
// fetchInstagramFeed();

// Make Instagram posts clickable (opens Instagram profile)
document.querySelectorAll('.instagram-post').forEach(post => {
    post.addEventListener('click', function() {
        window.open('https://www.instagram.com/kiddiefarm', '_blank', 'noopener,noreferrer');
    });
});

// ============================================
// SEO ENHANCEMENTS
// ============================================
// Add structured data validation helper
function validateStructuredData() {
    const scripts = document.querySelectorAll('script[type="application/ld+json"]');
    scripts.forEach(script => {
        try {
            JSON.parse(script.textContent);
            console.log('✅ Valid structured data found');
        } catch (e) {
            console.warn('⚠️ Invalid structured data:', e);
        }
    });
}

// Run validation on load
window.addEventListener('load', validateStructuredData);

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c🌱 Welcome to Kiddie Farm Junior School! 🌱', 'color: #FF6B9D; font-size: 20px; font-weight: bold;');
console.log('%cGrowing Bright Minds!', 'color: #4ECDC4; font-size: 14px;');
console.log('%c📱 SEO Optimized | 📊 Schema Markup | 📸 Instagram Ready', 'color: #95E1D3; font-size: 12px;');

