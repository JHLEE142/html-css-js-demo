// Portfolio Template JavaScript
// Main application functionality

class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollAnimations();
        this.setupMobileMenu();
        this.setupFormHandling();
        this.setupNavigation();
        this.setupSmoothScrolling();
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Window load event
        window.addEventListener('load', () => {
            this.handlePageLoad();
        });

        // Window scroll event
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });

        // Window resize event
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardNavigation(e);
        });
    }

    // Page Load Handler
    handlePageLoad() {
        // Add loaded class to body
        document.body.classList.add('loaded');
        
        // Initialize animations
        this.initializeAnimations();
        
        // Preload critical images
        this.preloadImages();
        
        console.log('Portfolio website loaded successfully');
    }

    // Scroll Handler
    handleScroll() {
        this.updateNavigationBar();
        this.handleScrollAnimations();
        this.updateScrollProgress();
    }

    // Resize Handler
    handleResize() {
        this.handleMobileMenuResize();
        this.updateLayout();
    }

    // Navigation Bar Updates
    updateNavigationBar() {
        const nav = document.querySelector('nav');
        const scrollY = window.scrollY;

        if (scrollY > 100) {
            nav.classList.add('bg-white');
            nav.classList.remove('bg-white/90');
            nav.classList.add('shadow-lg');
        } else {
            nav.classList.add('bg-white/90');
            nav.classList.remove('bg-white');
            nav.classList.remove('shadow-lg');
        }
    }

    // Scroll Progress Indicator
    updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        // Create progress bar if it doesn't exist
        let progressBar = document.querySelector('.scroll-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'scroll-progress fixed top-0 left-0 w-full h-1 bg-blue-500 z-50';
            progressBar.style.transform = 'scaleX(0)';
            progressBar.style.transformOrigin = 'left';
            progressBar.style.transition = 'transform 0.1s ease';
            document.body.appendChild(progressBar);
        }
        
        progressBar.style.transform = `scaleX(${scrollPercent / 100})`;
    }

    // Scroll Animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Add stagger effect for multiple elements
                    const siblings = entry.target.parentElement.querySelectorAll('.fade-in');
                    siblings.forEach((sibling, index) => {
                        if (sibling === entry.target) {
                            setTimeout(() => {
                                sibling.classList.add('visible');
                            }, index * 100);
                        }
                    });
                }
            });
        }, observerOptions);

        // Observe all fade-in elements
        document.querySelectorAll('.fade-in').forEach(el => {
            this.scrollObserver.observe(el);
        });
    }

    // Initialize Animations
    initializeAnimations() {
        // Animate hero elements on load
        const heroElements = document.querySelectorAll('.hero-bg .fade-in');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('visible');
            }, index * 200);
        });
    }

    // Handle Scroll Animations
    handleScrollAnimations() {
        // Parallax effect for hero section
        const hero = document.querySelector('.hero-bg');
        if (hero) {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            hero.style.transform = `translateY(${parallax}px)`;
        }
    }

    // Mobile Menu Setup
    setupMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const nav = document.querySelector('nav');
        
        // Create mobile menu
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        mobileMenu.style.display = 'none';
        mobileMenu.innerHTML = `
            <a href="#about" class="mobile-menu-link">About</a>
            <a href="#services" class="mobile-menu-link">Services</a>
            <a href="#portfolio" class="mobile-menu-link">Portfolio</a>
            <a href="#contact" class="mobile-menu-link">Contact</a>
        `;
        
        nav.appendChild(mobileMenu);
        
        // Toggle mobile menu
        mobileMenuBtn.addEventListener('click', () => {
            const isVisible = mobileMenu.style.display === 'block';
            mobileMenu.style.display = isVisible ? 'none' : 'block';
            
            // Update button icon
            const icon = mobileMenuBtn.querySelector('i');
            icon.className = isVisible ? 'fas fa-bars text-xl' : 'fas fa-times text-xl';
        });

        // Close mobile menu when clicking on links
        mobileMenu.querySelectorAll('.mobile-menu-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.style.display = 'none';
                const icon = mobileMenuBtn.querySelector('i');
                icon.className = 'fas fa-bars text-xl';
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && mobileMenu.style.display === 'block') {
                mobileMenu.style.display = 'none';
                const icon = mobileMenuBtn.querySelector('i');
                icon.className = 'fas fa-bars text-xl';
            }
        });
    }

    // Handle Mobile Menu Resize
    handleMobileMenuResize() {
        const mobileMenu = document.querySelector('.mobile-menu');
        if (window.innerWidth >= 768 && mobileMenu) {
            mobileMenu.style.display = 'none';
            const icon = document.querySelector('#mobile-menu-btn i');
            icon.className = 'fas fa-bars text-xl';
        }
    }

    // Smooth Scrolling Setup
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                const target = document.querySelector(targetId);
                
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed nav
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Update active nav link
                    this.updateActiveNavLink(anchor);
                }
            });
        });
    }

    // Update Active Navigation Link
    updateActiveNavLink(activeLink) {
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        navLinks.forEach(link => {
            link.classList.remove('text-blue-600', 'font-semibold');
            link.classList.add('text-gray-600');
        });
        
        activeLink.classList.remove('text-gray-600');
        activeLink.classList.add('text-blue-600', 'font-semibold');
    }

    // Navigation Setup
    setupNavigation() {
        // Update active nav link on scroll
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('nav a[href^="#"]');
            
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                if (window.pageYOffset >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('text-blue-600', 'font-semibold');
                link.classList.add('text-gray-600');
                
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.remove('text-gray-600');
                    link.classList.add('text-blue-600', 'font-semibold');
                }
            });
        });
    }

    // Form Handling
    setupFormHandling() {
        const contactForm = document.getElementById('contact-form');
        
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmission(contactForm);
            });
            
            // Form validation
            const inputs = contactForm.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });
                
                input.addEventListener('input', () => {
                    this.clearFieldError(input);
                });
            });
        }
    }

    // Handle Form Submission
    handleFormSubmission(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (this.validateForm(form)) {
            this.showLoadingState(form);
            
            // Simulate form submission
            setTimeout(() => {
                this.hideLoadingState(form);
                this.showSuccessMessage();
                form.reset();
            }, 2000);
        }
    }

    // Form Validation
    validateForm(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    // Validate Individual Field
    validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type;
        let isValid = true;
        let errorMessage = '';
        
        // Required field check
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        
        // Email validation
        if (fieldType === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }
        
        // Show/hide error
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        } else {
            this.clearFieldError(field);
        }
        
        return isValid;
    }

    // Show Field Error
    showFieldError(field, message) {
        this.clearFieldError(field);
        
        field.classList.add('border-red-500');
        field.classList.remove('border-gray-300');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error text-red-500 text-sm mt-1';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
    }

    // Clear Field Error
    clearFieldError(field) {
        field.classList.remove('border-red-500');
        field.classList.add('border-gray-300');
        
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    // Show Loading State
    showLoadingState(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<div class="loading-spinner mx-auto"></div>';
        submitBtn.classList.add('opacity-75');
        
        // Store original text for restoration
        submitBtn.dataset.originalText = originalText;
    }

    // Hide Loading State
    hideLoadingState(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.dataset.originalText;
        
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.classList.remove('opacity-75');
    }

    // Show Success Message
    showSuccessMessage() {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
        messageDiv.innerHTML = '<i class="fas fa-check-circle mr-2"></i>Thank you! Your message has been sent successfully.';
        
        document.body.appendChild(messageDiv);
        
        // Animate in
        setTimeout(() => {
            messageDiv.classList.remove('translate-x-full');
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            messageDiv.classList.add('translate-x-full');
            setTimeout(() => {
                messageDiv.remove();
            }, 300);
        }, 3000);
    }

    // Keyboard Navigation
    handleKeyboardNavigation(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape') {
            const mobileMenu = document.querySelector('.mobile-menu');
            if (mobileMenu && mobileMenu.style.display === 'block') {
                mobileMenu.style.display = 'none';
                const icon = document.querySelector('#mobile-menu-btn i');
                icon.className = 'fas fa-bars text-xl';
            }
        }
        
        // Tab navigation enhancement
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    }

    // Preload Images
    preloadImages() {
        const imageUrls = [
            // Add any critical image URLs here
        ];
        
        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }

    // Update Layout
    updateLayout() {
        // Handle any layout-specific updates on resize
        const hero = document.querySelector('.hero-bg');
        if (hero && window.innerWidth < 768) {
            hero.style.backgroundAttachment = 'scroll';
        } else if (hero) {
            hero.style.backgroundAttachment = 'fixed';
        }
    }

    // Utility Methods
    debounce(func, wait) {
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

    throttle(func, limit) {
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
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});

// Additional utility functions
const Utils = {
    // Get element by ID
    getById: (id) => document.getElementById(id),
    
    // Get elements by class
    getByClass: (className) => document.getElementsByClassName(className),
    
    // Get elements by selector
    querySelector: (selector) => document.querySelector(selector),
    
    // Get all elements by selector
    querySelectorAll: (selector) => document.querySelectorAll(selector),
    
    // Add event listener
    addEvent: (element, event, handler) => {
        if (element) {
            element.addEventListener(event, handler);
        }
    },
    
    // Remove event listener
    removeEvent: (element, event, handler) => {
        if (element) {
            element.removeEventListener(event, handler);
        }
    },
    
    // Check if element is in viewport
    isInViewport: (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },
    
    // Smooth scroll to element
    scrollToElement: (element, offset = 0) => {
        const elementPosition = element.offsetTop - offset;
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    },
    
    // Format phone number
    formatPhoneNumber: (phoneNumber) => {
        const cleaned = phoneNumber.replace(/\D/g, '');
        const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return '(' + match[1] + ') ' + match[2] + '-' + match[3];
        }
        return phoneNumber;
    },
    
    // Validate email
    isValidEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },
    
    // Generate random ID
    generateId: () => {
        return Math.random().toString(36).substr(2, 9);
    }
};

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PortfolioApp, Utils };
}
