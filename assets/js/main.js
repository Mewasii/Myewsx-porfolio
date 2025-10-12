/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Menu show */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/* Menu hidden */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== SHADOW HEADER ===============*/
const shadowHeader = () =>{
    const header = document.getElementById('header')
    // When the scroll is greater than 50 viewport height, add the shadow-header class
    this.scrollY >= 50 ? header.classList.add('shadow-header') 
                       : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
    const scrollDown = window.scrollY

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

        // Kiểm tra nếu sectionsClass tồn tại
        if (sectionsClass) {
            if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
                sectionsClass.classList.add('active-link')
            } else {
                sectionsClass.classList.remove('active-link')
            }
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*=============== PROJECT CAROUSEL IMPROVED ===============*/
const projectCarousel = () => {
    const track = document.querySelector('.carousel__track');
    const slides = document.querySelectorAll('.carousel__slide');
    const prevBtn = document.querySelector('.carousel__btn--prev');
    const nextBtn = document.querySelector('.carousel__btn--next');
    const indicators = document.querySelectorAll('.carousel__indicator');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let isAnimating = false;

    // Khởi tạo carousel - hiển thị slide đầu tiên
    const initCarousel = () => {
        slides.forEach((slide, index) => {
            if (index === 0) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
        updateIndicators();
    };

    // Update indicators
    const updateIndicators = () => {
        indicators.forEach((indicator, index) => {
            if (index === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    };

    // Update carousel position với animation mượt hơn
    const updateCarousel = (direction = 'next') => {
        if (isAnimating) return;
        isAnimating = true;

        // Remove active class và animation classes từ slide hiện tại
        const currentActive = document.querySelector('.carousel__slide.active');
        if (currentActive) {
            currentActive.classList.remove('active', 'slide-in-right', 'slide-in-left');
        }

        // Thêm animation class dựa trên hướng và hiển thị slide mới
        slides[currentSlide].classList.add('active');
        if (direction === 'next') {
            slides[currentSlide].classList.add('slide-in-right');
        } else {
            slides[currentSlide].classList.add('slide-in-left');
        }

        // Update indicators
        updateIndicators();

        // Reset animation flag sau khi animation hoàn thành
        setTimeout(() => {
            isAnimating = false;
        }, 600);
    };

    // Next slide
    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel('next');
    };

    // Previous slide
    const prevSlide = () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel('prev');
    };

    // Go to specific slide
    const goToSlide = (slideIndex) => {
        if (slideIndex === currentSlide || isAnimating) return;
        
        const direction = slideIndex > currentSlide ? 'next' : 'prev';
        currentSlide = slideIndex;
        updateCarousel(direction);
    };

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // Indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToSlide(index));
    });

    // Auto-advance carousel (optional)
    let autoSlideInterval = setInterval(nextSlide, 5000);

    // Pause auto-slide on hover
    const carousel = document.querySelector('.project__carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', () => {
            clearInterval(autoSlideInterval);
        });

        carousel.addEventListener('mouseleave', () => {
            autoSlideInterval = setInterval(nextSlide, 5000);
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });

    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;
    
    if (carousel) {
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        carousel.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            handleSwipe();
        });
    }
    
    const handleSwipe = () => {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next slide
                nextSlide();
            } else {
                // Swipe right - previous slide
                prevSlide();
            }
        }
    };

    // Khởi tạo carousel
    initCarousel();
};

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', projectCarousel);

/*=============== CONTACT FORM ===============*/
const contactForm = document.getElementById('contact-form');

if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('user_name');
        const email = formData.get('user_email');
        const message = formData.get('user_message');
        
        // Simple validation
        if(name && email && message) {
            // Encode the data for URL
            const subject = encodeURIComponent(`Message from ${name} - Portfolio Contact`);
            const body = encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n---\nThis message was sent from your portfolio website.`
            );
            
            // Create Gmail URL
            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=luongtatthuan@gmail.com&su=${subject}&body=${body}`;
            
            // Open Gmail in new tab
            window.open(gmailUrl, '_blank');
            
            // Optional: Show success message
            alert('Thank you for your message! Opening Gmail...');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

/*=============== FORM LABEL ANIMATION ===============*/
const formInputs = document.querySelectorAll('.form__input, .form__textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        const label = input.nextElementSibling;
        label.style.top = '-0.5rem';
        label.style.left = '0.8rem';
        label.style.fontSize = 'var(--smaller-font-size)';
        label.style.color = 'var(--first-color)';
        label.style.backgroundColor = 'var(--container-color)';
    });
    
    input.addEventListener('blur', () => {
        if (!input.value) {
            const label = input.nextElementSibling;
            label.style.top = '1rem';
            label.style.left = '1rem';
            label.style.fontSize = 'var(--small-font-size)';
            label.style.color = 'var(--text-color-light)';
            label.style.backgroundColor = 'var(--body-color)';
        }
    });
});
// Documentation Modal Functionality
const docsBtn = document.getElementById('docs-btn');
const docsModal = document.getElementById('docs-modal');
const docsClose = document.getElementById('docs-close');

// Open modal
docsBtn.addEventListener('click', () => {
    docsModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
});

// Close modal
docsClose.addEventListener('click', () => {
    docsModal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
});

// Close modal when clicking outside
docsModal.addEventListener('click', (e) => {
    if (e.target === docsModal) {
        docsModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && docsModal.classList.contains('active')) {
        docsModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});
// Enhanced Documentation Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all docs buttons
    const docsBtns = document.querySelectorAll('.docs-btn');
    const docsModals = document.querySelectorAll('.docs-modal');
    const docsCloseBtns = document.querySelectorAll('.docs-modal__close');
    
    // Open modal based on data attribute
    docsBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const docsType = btn.getAttribute('data-docs');
            const modal = document.getElementById(`docs-modal-${docsType}`);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modal
    docsCloseBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const docsType = btn.getAttribute('data-close');
            const modal = document.getElementById(`docs-modal-${docsType}`);
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close modal when clicking outside
    docsModals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            docsModals.forEach(modal => {
                if (modal.classList.contains('active')) {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    });
    
    // Image zoom functionality
    window.openImageModal = function(src) {
        const imageModal = document.createElement('div');
        imageModal.className = 'image-modal active';
        imageModal.innerHTML = `
            <div class="image-modal__content">
                <button class="image-modal__close">
                    <i class="ri-close-line"></i>
                </button>
                <img src="${src}" alt="Zoomed Image" class="image-modal__img">
            </div>
        `;
        document.body.appendChild(imageModal);
        
        // Close image modal
        const closeBtn = imageModal.querySelector('.image-modal__close');
        closeBtn.addEventListener('click', () => {
            imageModal.remove();
        });
        
        imageModal.addEventListener('click', (e) => {
            if (e.target === imageModal) {
                imageModal.remove();
            }
        });
        
        document.addEventListener('keydown', function closeOnEscape(e) {
            if (e.key === 'Escape') {
                imageModal.remove();
                document.removeEventListener('keydown', closeOnEscape);
            }
        });
    };
});

/*=============== REMOVE MENU MOBILE ===============*/


/*=============== SHADOW HEADER ===============*/


/*=============== EMAIL JS ===============*/


/*=============== SHOW SCROLL UP ===============*/ 


/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/


/*=============== DARK LIGHT THEME ===============*/ 


/*=============== SCROLL REVEAL ANIMATION ===============*/
