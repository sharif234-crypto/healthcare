// ============================================
// MEDICARE HEALTH CENTER - MAIN JAVASCRIPT
// ============================================

// ===== MOBILE MENU TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (navToggle && mainNav) {
        navToggle.addEventListener('click', function() {
            mainNav.classList.toggle('open');
            // Change icon
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }
});

// ===== CLOSE MOBILE MENU ON LINK CLICK =====
document.querySelectorAll('.nav-list a').forEach(function(link) {
    link.addEventListener('click', function() {
        const nav = document.getElementById('mainNav');
        const toggle = document.getElementById('navToggle');
        if (nav) nav.classList.remove('open');
        if (toggle) {
            const icon = toggle.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        }
    });
});

// ============================================
// APPOINTMENT FORM VALIDATION (Contact Page)
// ============================================
function validateAppointmentForm() {
    const form = document.getElementById('appointmentForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const department = document.getElementById('department') ? document.getElementById('department').value : '';
        const date = document.getElementById('prefDate') ? document.getElementById('prefDate').value : '';
        const feedback = document.getElementById('formFeedback');

        // Validation
        let errors = [];

        if (!name || name.length < 2) {
            errors.push('Please enter your full name.');
        }

        if (!email) {
            errors.push('Please enter your email address.');
        } else if (!email.includes('@') || !email.includes('.')) {
            errors.push('Please enter a valid email address.');
        }

        if (!phone) {
            errors.push('Please enter your phone number.');
        } else if (phone.replace(/[^0-9]/g, '').length < 10) {
            errors.push('Please enter a valid phone number (minimum 10 digits).');
        }

        if (department && !department) {
            errors.push('Please select a department.');
        }

        if (date && !date) {
            errors.push('Please select a preferred date.');
        }

        // Show errors or success
        if (errors.length > 0) {
            feedback.className = 'error';
            feedback.innerHTML = '⚠️ ' + errors.join('<br>');
            feedback.style.display = 'block';
            return;
        }

        // Success
        feedback.className = 'success';
        feedback.innerHTML = '✅ Appointment booked successfully! We\'ll contact you shortly.';
        feedback.style.display = 'block';
        form.reset();

        // Auto-hide after 6 seconds
        setTimeout(function() {
            feedback.style.display = 'none';
            feedback.className = '';
            feedback.innerHTML = '';
        }, 6000);
    });
}

// ============================================
// CONTACT FORM VALIDATION
// ============================================
function validateContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject') ? document.getElementById('subject').value : '';
        const message = document.getElementById('message').value.trim();
        const feedback = document.getElementById('formFeedback');

        let errors = [];

        if (!name || name.length < 2) {
            errors.push('Please enter your full name.');
        }

        if (!email) {
            errors.push('Please enter your email address.');
        } else if (!email.includes('@') || !email.includes('.')) {
            errors.push('Please enter a valid email address.');
        }

        if (subject && !subject) {
            errors.push('Please select a subject.');
        }

        if (!message || message.length < 10) {
            errors.push('Please enter a message (minimum 10 characters).');
        }

        if (errors.length > 0) {
            feedback.className = 'error';
            feedback.innerHTML = '⚠️ ' + errors.join('<br>');
            feedback.style.display = 'block';
            return;
        }

        feedback.className = 'success';
        feedback.innerHTML = '✅ Thank you for your message! We\'ll get back to you within 24 hours.';
        feedback.style.display = 'block';
        form.reset();

        setTimeout(function() {
            feedback.style.display = 'none';
            feedback.className = '';
            feedback.innerHTML = '';
        }, 6000);
    });
}

// ============================================
// FAQ TOGGLE (Optional Feature)
// ============================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length === 0) return;

    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function() {
                const answer = item.querySelector('.faq-answer');
                const icon = question.querySelector('i');
                
                // Toggle active class
                item.classList.toggle('active');
                
                // Toggle answer visibility
                if (answer) {
                    if (item.classList.contains('active')) {
                        answer.style.maxHeight = answer.scrollHeight + 'px';
                    } else {
                        answer.style.maxHeight = '0';
                    }
                }
                
                // Toggle icon
                if (icon) {
                    icon.classList.toggle('fa-chevron-down');
                    icon.classList.toggle('fa-chevron-up');
                }
            });
        }
    });
}

// ============================================
// IMAGE SLIDER / CAROUSEL (Optional Feature)
// ============================================
function initImageSlider() {
    const slider = document.querySelector('.slider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.slide');
    const prevBtn = slider.querySelector('.slider-prev');
    const nextBtn = slider.querySelector('.slider-next');
    let currentIndex = 0;
    let autoSlideInterval;

    function showSlide(index) {
        slides.forEach(function(slide, i) {
            slide.style.display = (i === index) ? 'block' : 'none';
            slide.style.opacity = (i === index) ? '1' : '0';
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(currentIndex);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Initialize
    if (slides.length > 0) {
        showSlide(0);
        startAutoSlide();

        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                stopAutoSlide();
                nextSlide();
                startAutoSlide();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                stopAutoSlide();
                prevSlide();
                startAutoSlide();
            });
        }

        // Pause on hover
        slider.addEventListener('mouseenter', stopAutoSlide);
        slider.addEventListener('mouseleave', startAutoSlide);
    }
}

// ============================================
// SMOOTH SCROLL TO TOP (Optional Feature)
// ============================================
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    if (!scrollBtn) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'block';
            scrollBtn.style.opacity = '1';
        } else {
            scrollBtn.style.opacity = '0';
            setTimeout(function() {
                if (window.scrollY <= 300) {
                    scrollBtn.style.display = 'none';
                }
            }, 300);
        }
    });

    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// DYNAMIC YEAR IN FOOTER
// ============================================
function updateFooterYear() {
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = yearElement.textContent.replace(/\d{4}/, currentYear);
    }
}

// ============================================
// IMAGE LAZY LOADING
// ============================================
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(function(img) {
            imageObserver.observe(img);
        });
    }
}

// ============================================
// FORM RESET ON PAGE LOAD
// ============================================
function resetFormsOnLoad() {
    const forms = document.querySelectorAll('form');
    forms.forEach(function(form) {
        form.reset();
    });
}

// ============================================
// INITIALIZE ALL FUNCTIONS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Core functions
    validateAppointmentForm();
    validateContactForm();
    updateFooterYear();
    resetFormsOnLoad();
    
    // Optional features (uncomment if implemented)
    // initFAQ();
    // initImageSlider();
    // initScrollToTop();
    // initLazyLoading();
    
    console.log('✅ MediCare Health Center - JavaScript loaded successfully!');
});

// ============================================
// EXTRA: PHONE NUMBER FORMATTING (Helper)
// ============================================
function formatPhoneNumber(input) {
    if (!input) return;
    
    input.addEventListener('input', function(e) {
        let value = this.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                this.value = value;
            } else if (value.length <= 6) {
                this.value = value.slice(0, 3) + '-' + value.slice(3);
            } else {
                this.value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6, 10);
            }
        }
    });
}

// ============================================
// EXTRA: DATE PICKER MIN DATE (Today)
// ============================================
function setMinDateForPicker() {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    
    dateInputs.forEach(function(input) {
        input.setAttribute('min', today);
    });
}

// Call extra helpers if needed
// setMinDateForPicker();

// ============================================
// EXPORT FOR MODULE USE (Optional)
// ============================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateAppointmentForm,
        validateContactForm,
        initFAQ,
        initImageSlider,
        initScrollToTop,
        updateFooterYear,
        initLazyLoading,
        formatPhoneNumber,
        setMinDateForPicker
    };
}