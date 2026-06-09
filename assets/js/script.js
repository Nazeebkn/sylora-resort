/**
 * SYLORA LUXURY RESORT & SANCTUARY - CLIENT SIDE LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialise Component Loading
    initComponentLoading();

    // 2. Initialise Global Animations & Scroll Listeners
    initGlobalScrollEffects();
});

/* ========================================================================
   1. COMPONENT LOADING ENGINE (Navbar, Footer, WhatsApp)
   ======================================================================== */
function initComponentLoading() {
    const promises = [
        loadComponent('navbar-placeholder', 'components/navbar.html'),
        loadComponent('footer-placeholder', 'components/footer.html'),
        loadComponent('whatsapp-placeholder', 'components/whatsapp-button.html')
    ];

    Promise.all(promises).then(() => {
        // Highlight active link in navigation
        highlightActiveNavLink();

        // Initialize component specific events
        initNavbarEvents();
        initWhatsAppEvents();
        initPageSpecificScripts();
    });
}

function loadComponent(placeholderId, filePath) {
    const placeholder = document.getElementById(placeholderId);
    if (!placeholder) return Promise.resolve();

    return fetch(filePath)
        .then(response => {
            if (!response.ok) throw new Error(`Failed to load ${filePath}`);
            return response.text();
        })
        .then(html => {
            placeholder.outerHTML = html;
        })
        .catch(error => {
            console.error('Error importing component:', error);
        });
}

function highlightActiveNavLink() {
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1).replace('.html', '');
    
    // Default to home if empty
    const activeKey = pageName === 'index' || pageName === '' ? 'home' : pageName;

    const navLinks = document.querySelectorAll(`[data-page="${activeKey}"]`);
    navLinks.forEach(link => link.classList.add('active'));
}

/* ========================================================================
   2. NAVBAR INTERACTION (Scroll & Mobile Toggle)
   ======================================================================== */
function initNavbarEvents() {
    const header = document.getElementById('navbar-header');
    const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

    if (header) {
        // Sticky transition on scroll
        const checkScroll = () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', checkScroll);
        checkScroll(); // Initial check
    }

    if (mobileToggleBtn && mobileNavDrawer) {
        // Open/Close Mobile Nav
        mobileToggleBtn.addEventListener('click', () => {
            mobileToggleBtn.classList.toggle('open');
            mobileNavDrawer.classList.toggle('open');
            
            // Prevent body scroll when drawer open
            if (mobileNavDrawer.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close mobile drawer on clicking links
        const mobileLinks = mobileNavDrawer.querySelectorAll('.nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggleBtn.classList.remove('open');
                mobileNavDrawer.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }
}

/* ========================================================================
   3. WHATSAPP CHAT WIDGET LOGIC
   ======================================================================== */
function initWhatsAppEvents() {
    const waTriggerBtn = document.getElementById('wa-trigger-btn');
    const waChatBox = document.getElementById('wa-chat-box');
    const waChatInput = document.getElementById('wa-chat-input');
    const waSendBtn = document.getElementById('wa-send-btn');
    const timeSpan = document.getElementById('chat-bubble-time');

    if (!waTriggerBtn || !waChatBox) return;

    // Set time in message bubble
    if (timeSpan) {
        const now = new Date();
        timeSpan.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    // Toggle Box
    waTriggerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        waChatBox.classList.toggle('open');
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
        if (!waChatBox.contains(e.target) && e.target !== waTriggerBtn && !waTriggerBtn.contains(e.target)) {
            waChatBox.classList.remove('open');
        }
    });

    // Send logic
    const handleSend = () => {
        const text = waChatInput.value.trim();
        if (text === '') return;

        // Custom template WhatsApp URL
        const number = '623618974000'; // Sylora dummy phone number
        const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
        
        window.open(url, '_blank');
        
        waChatInput.value = '';
        waChatBox.classList.remove('open');
    };

    if (waSendBtn && waChatInput) {
        waSendBtn.addEventListener('click', handleSend);
        waChatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }
}

/* ========================================================================
   4. SCROLL REVEAL ANIMATIONS (Intersection Observer)
   ======================================================================== */
function initGlobalScrollEffects() {
    const reveals = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Reveal only once
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px' // Trigger slightly before viewport
        });

        reveals.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        reveals.forEach(el => el.classList.add('active'));
    }
}

/* ========================================================================
   5. PAGE-SPECIFIC INITIALIZATIONS
   ======================================================================== */
function initPageSpecificScripts() {
    const bodyId = document.body.id;

    switch (bodyId) {
        case 'home-page':
            initHomePage();
            break;
        case 'rooms-page':
            initRoomsPage();
            break;
        case 'gallery-page':
            initGalleryPage();
            break;
        case 'contact-page':
            initContactPage();
            break;
        case 'about-page':
            initAboutPage();
            break;
    }
}

/* --- Home Page Logic --- */
function initHomePage() {
    // Booking Bar Validation & Simulated Booking Flow
    const bookingForm = document.getElementById('horizontal-booking-bar');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const checkin = document.getElementById('checkin').value;
            const checkout = document.getElementById('checkout').value;
            const guests = document.getElementById('guests').value;

            if (!checkin || !checkout) {
                alert('Please select dates to explore availability.');
                return;
            }

            // Redirect to rooms catalog with search params
            window.location.href = `rooms.html?checkin=${checkin}&checkout=${checkout}&guests=${guests}`;
        });
    }

    // Hero visual loop fallback (simulate carousel/slides if desired, currently static premium)
    
    // Testimonials Carousel Logic
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.getElementById('carousel-dots');
    
    if (slides.length > 0 && dotsContainer) {
        let currentSlide = 0;
        const slideCount = slides.length;
        
        // Generate dot elements
        slides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('testimonial-dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(idx));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.testimonial-dot');

        const goToSlide = (index) => {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            
            // Adjust flex slider layout
            const slider = document.getElementById('testimonial-slider-track');
            if (slider) {
                slider.style.transform = `translateX(-${index * 100}%)`;
            }
            
            currentSlide = index;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        };

        // Auto play every 6 seconds
        let slideInterval = setInterval(() => {
            let nextSlide = (currentSlide + 1) % slideCount;
            goToSlide(nextSlide);
        }, 6000);

        // Pause autoplay on mouse hover
        const carouselArea = document.getElementById('testimonials-container-box');
        if (carouselArea) {
            carouselArea.addEventListener('mouseenter', () => clearInterval(slideInterval));
            carouselArea.addEventListener('mouseleave', () => {
                slideInterval = setInterval(() => {
                    let nextSlide = (currentSlide + 1) % slideCount;
                    goToSlide(nextSlide);
                }, 6000);
            });
        }
    }
}

/* --- Accommodations Catalog Logic --- */
const ROOM_DATA = {
    'garden-villa': {
        title: 'Garden Jungle Villa',
        price: 'USD 550',
        size: '140 m²',
        guests: '2 Guests',
        view: 'Jungle View',
        image: 'assets/images/rooms/room_garden_villa.png',
        description: 'Tucked into the lush tropical canopy, the Garden Jungle Villa represents organic design at its peak. Featuring local volcanic stone floors, hand-carved teak panels, a private heated plunge pool, and a semi-outdoor stone shower that integrates seamlessly with the surrounding rain forest ecosystem.',
        amenities: ['Private Plunge Pool', 'Outdoor Rain Shower', 'Organic Toiletries', 'Eco-King Bed', 'Complimentary Butler Service', 'Gourmet Espresso Bar', 'High-Speed Fiber Wifi', 'Premium In-room Wellness Kit']
    },
    'ocean-suite': {
        title: 'Ocean Beachfront Suite',
        price: 'USD 780',
        size: '180 m²',
        guests: '2 Guests',
        view: 'Ocean Front',
        image: 'assets/images/rooms/room_ocean_suite.png',
        description: 'Positioned right on the edge of the powder-white sands, the Ocean Beachfront Suite features soaring floor-to-ceiling glass screens that retract fully to welcome the gentle sea breeze. Watch the sunrise directly from your premium eco-cotton bed, step onto your private wooden sundeck, or lounge on the ocean-facing daybed.',
        amenities: ['Direct Beach Access', 'Panoramic Ocean Deck', 'Deep Freestanding Tub', 'Retractable Glass Walls', 'Dedicated Butler Service', 'L\'Occitane Amenities', 'In-suite Premium Sound', 'Complimentary Floating Breakfast']
    },
    'penthouse': {
        title: 'Sylora Cliffside Penthouse',
        price: 'USD 1,250',
        size: '320 m²',
        guests: '4 Guests',
        view: '360° Cliffside Ocean View',
        image: 'assets/images/rooms/room_penthouse.png',
        description: 'Perched on the highest point of the Pecatu cliffs, our signature double-bedroom Penthouse represents the pinnacle of minimal luxury. Boasting a massive wrapping terrace, a private 15-meter glass-walled infinity pool hanging over the ocean, an open-concept kitchen with a private chef, and 360-degree views of Bali\'s south coast.',
        amenities: ['15m Hanging Infinity Pool', '2 En-suite Master Bedrooms', 'Private Chef On-Call', 'Exclusive Wine Cellar', '24/7 Dedicated Butler Service', 'Luxury Airport Transfers', 'Private Wellness Therapist', 'Personalized Daily Excursions']
    }
};

function initRoomsPage() {
    // 1. Tab Filters
    const tabs = document.querySelectorAll('.catalog-tab');
    const cards = document.querySelectorAll('.room-card-col');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.dataset.filter;

            cards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    // Trigger reflow for animation restart
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    card.style.display = 'none';
                }
            });
        });
    });

    // Parse search parameters if navigated from home page booking bar
    const urlParams = new URLSearchParams(window.location.search);
    const checkinVal = urlParams.get('checkin');
    const checkoutVal = urlParams.get('checkout');
    if (checkinVal && checkoutVal) {
        // Automatically set them in the page filters if any, or trigger search overlay highlight
        console.log(`Searching for stay: ${checkinVal} to ${checkoutVal}`);
    }

    // 2. Room Detail Modal Logic
    const detailButtons = document.querySelectorAll('.view-room-details-btn');
    const modalOverlay = document.getElementById('room-detail-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    if (modalOverlay && modalCloseBtn) {
        const modalHeroImage = modalOverlay.querySelector('.modal-hero-image');
        const modalTitle = modalOverlay.querySelector('.modal-title');
        const modalSize = modalOverlay.querySelector('.spec-size');
        const modalOccupancy = modalOverlay.querySelector('.spec-occupancy');
        const modalView = modalOverlay.querySelector('.spec-view');
        const modalDesc = modalOverlay.querySelector('.modal-room-desc');
        const modalPrice = modalOverlay.querySelector('.modal-room-price');
        const modalAmenitiesList = modalOverlay.querySelector('.modal-amenities-grid');
        const modalHiddenInput = document.getElementById('modal-selected-room-input');

        detailButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const roomId = btn.dataset.roomId;
                const data = ROOM_DATA[roomId];

                if (!data) return;

                // Populating Modal Contents
                modalHeroImage.src = data.image;
                modalHeroImage.alt = data.title;
                modalTitle.textContent = data.title;
                modalSize.textContent = data.size;
                modalOccupancy.textContent = data.guests;
                modalView.textContent = data.view;
                modalDesc.textContent = data.description;
                modalPrice.innerHTML = `${data.price} <span>/ night</span>`;
                if (modalHiddenInput) modalHiddenInput.value = data.title;

                // Load Amenities List dynamically
                modalAmenitiesList.innerHTML = '';
                data.amenities.forEach(amenity => {
                    const li = document.createElement('li');
                    li.classList.add('modal-amenity-item');
                    li.innerHTML = `
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                        <span>${amenity}</span>
                    `;
                    modalAmenitiesList.appendChild(li);
                });

                // Open Modal
                modalOverlay.style.display = 'flex';
                // Delay adding class for smooth transition
                setTimeout(() => modalOverlay.classList.add('open'), 10);
                document.body.style.overflow = 'hidden';
            });
        });

        const closeModal = () => {
            modalOverlay.classList.remove('open');
            setTimeout(() => modalOverlay.style.display = 'none', 500);
            document.body.style.overflow = '';
        };

        modalCloseBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }

    // Modal Reservation Form Submission
    const modalBookingForm = document.getElementById('modal-booking-form');
    if (modalBookingForm) {
        modalBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const roomName = document.getElementById('modal-selected-room-input').value;
            const checkin = document.getElementById('modal-checkin').value;
            const checkout = document.getElementById('modal-checkout').value;
            const guests = document.getElementById('modal-guests').value;

            if (!checkin || !checkout) {
                alert('Please fill out booking dates.');
                return;
            }

            // Simulated Reservation Success
            modalBookingForm.innerHTML = `
                <div class="form-success-message" style="display: flex;">
                    <div class="success-check-circle">
                        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    </div>
                    <h3 style="color: var(--color-primary); font-size: 1.5rem; margin-bottom: 0.5rem;">Stay Requested</h3>
                    <p style="font-size: 0.85rem; line-height: 1.5;">Your request for the <strong>${roomName}</strong> (${checkin} to ${checkout}) has been sent. Our private butler will contact you shortly to confirm your booking.</p>
                </div>
            `;
        });
    }
}

/* --- Gallery Lightbox Logic --- */
function initGalleryPage() {
    // 1. Gallery Grid Filters
    const tabs = document.querySelectorAll('.catalog-tab');
    const items = document.querySelectorAll('.gallery-item');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.dataset.filter;

            items.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 50);
                } else {
                    item.style.opacity = '0';
                    item.style.display = 'none';
                }
            });
        });
    });

    // 2. Lightbox Engine
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    
    if (lightbox && lightboxImg && lightboxClose) {
        // Collect currently visible image URLs
        let activeGallery = [];
        let currentIndex = 0;

        const updateActiveGallery = () => {
            activeGallery = [];
            items.forEach(item => {
                if (item.style.display !== 'none') {
                    const img = item.querySelector('.gallery-img');
                    const title = item.querySelector('.gallery-item-title').textContent;
                    activeGallery.push({
                        src: img.src,
                        title: title
                    });
                }
            });
        };

        const showImage = (index) => {
            if (index < 0) index = activeGallery.length - 1;
            if (index >= activeGallery.length) index = 0;
            
            currentIndex = index;
            lightboxImg.src = activeGallery[currentIndex].src;
            lightboxCaption.textContent = activeGallery[currentIndex].title;
        };

        // Attach click event to gallery items
        items.forEach(item => {
            item.addEventListener('click', () => {
                updateActiveGallery();
                const imgSrc = item.querySelector('.gallery-img').src;
                
                // Find matching index
                currentIndex = activeGallery.findIndex(imgObj => imgObj.src === imgSrc);
                
                showImage(currentIndex);
                
                lightbox.style.display = 'flex';
                setTimeout(() => lightbox.classList.add('open'), 10);
                document.body.style.overflow = 'hidden';
            });
        });

        // Close logic
        const closeLightbox = () => {
            lightbox.classList.remove('open');
            setTimeout(() => lightbox.style.display = 'none', 400);
            document.body.style.overflow = '';
        };

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content-wrap')) {
                closeLightbox();
            }
        });

        // Navigation controls
        if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showImage(currentIndex - 1); });
        if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showImage(currentIndex + 1); });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('open')) return;
            
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
            if (e.key === 'ArrowRight') showImage(currentIndex + 1);
        });
    }
}

/* --- Contact Page FAQ and Form submission --- */
function initContactPage() {
    // 1. FAQ Accordion Toggle
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const faqItem = trigger.parentElement;
            const content = faqItem.querySelector('.faq-content');

            const isOpen = faqItem.classList.contains('active');

            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-content').style.maxHeight = null;
            });

            // Toggle selected item
            if (!isOpen) {
                faqItem.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // 2. Contact form processing
    const contactForm = document.getElementById('sylora-contact-form');
    const formBox = document.getElementById('sylora-form-box');
    const successBox = document.getElementById('sylora-success-message');
    const successName = document.getElementById('success-guest-name');

    if (contactForm && formBox && successBox) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();

            if (!name || !email) {
                alert('Please provide your name and email address.');
                return;
            }

            // Display success transition
            if (successName) successName.textContent = name;

            formBox.style.opacity = '0';
            setTimeout(() => {
                formBox.style.display = 'none';
                successBox.style.display = 'flex';
                // Trigger scroll back to top of the box
                successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 400);
        });
    }
}

/* --- About Page Logic --- */
function initAboutPage() {
    // If we want to animate numerical stats on scroll
    const stats = document.querySelectorAll('.stat-number');
    
    if (stats.length > 0 && 'IntersectionObserver' in window) {
        let animated = false;
        
        const countUp = (element) => {
            const target = parseInt(element.dataset.target, 10);
            const duration = 2000; // ms
            const stepTime = 30;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current);
                }
            }, stepTime);
        };
        
        const statsSection = document.querySelector('.about-stats');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    stats.forEach(stat => countUp(stat));
                    animated = true;
                    observer.unobserve(statsSection);
                }
            });
        }, { threshold: 0.3 });
        
        if (statsSection) observer.observe(statsSection);
    }
}
