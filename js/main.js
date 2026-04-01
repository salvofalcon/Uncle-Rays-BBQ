/* ============================================
   UNCLE RAY'S BBQ — MAIN JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Preloader ----
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 800);
        });
        // Fallback: hide after 2.5s regardless
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 2500);
    }

    // ---- Scroll Progress Bar ----
    const progressBar = document.createElement('div');
    progressBar.classList.add('scroll-progress');
    document.body.prepend(progressBar);

    // ---- Navbar ----
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    // Navbar scroll effect
    function handleNavScroll() {
        if (!navbar) return;
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update scroll progress
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = scrollPercent + '%';
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    // Mobile nav overlay
    const navOverlay = document.createElement('div');
    navOverlay.classList.add('nav-overlay');
    document.body.appendChild(navOverlay);

    // Mobile nav toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            navOverlay.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        navOverlay.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close mobile nav on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                navOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ---- Scroll Reveal Animations ----
    const revealElements = document.querySelectorAll(
        '.fade-up, .reveal-left, .reveal-right, .reveal-up'
    );

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        }
    );

    revealElements.forEach(el => revealObserver.observe(el));

    // ---- Stat Counter Animation ----
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');

    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    statNumbers.forEach(el => counterObserver.observe(el));

    function animateCounter(element) {
        const target = parseInt(element.dataset.count, 10);
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);

            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }

    // ---- Testimonial Slider ----
    const slider = document.getElementById('testimonialSlider');
    if (slider) {
        const cards = slider.querySelectorAll('.testimonial-card');
        const dots = slider.querySelectorAll('.dot');
        const prevBtn = slider.querySelector('.prev');
        const nextBtn = slider.querySelector('.next');
        let currentIndex = 0;
        let autoSlideInterval;

        function goToSlide(index) {
            cards.forEach((card, i) => {
                card.classList.remove('active');
                if (i < index) {
                    card.style.transform = 'translateX(-60px)';
                } else if (i > index) {
                    card.style.transform = 'translateX(60px)';
                }
            });
            dots.forEach(dot => dot.classList.remove('active'));

            cards[index].classList.add('active');
            dots[index].classList.add('active');
            currentIndex = index;
        }

        function nextSlide() {
            goToSlide((currentIndex + 1) % cards.length);
        }

        function prevSlide() {
            goToSlide((currentIndex - 1 + cards.length) % cards.length);
        }

        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                goToSlide(parseInt(dot.dataset.index, 10));
                resetAutoSlide();
            });
        });

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextSlide, 5000);
        }

        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    // ---- Menu Filter (Menu Page) ----
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length) {
        const menuItems = document.querySelectorAll('.menu-item, .menu-item-compact');
        const menuSections = document.querySelectorAll('.menu-section');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                if (filter === 'all') {
                    menuSections.forEach(section => {
                        section.style.display = '';
                    });
                    menuItems.forEach(item => {
                        item.style.display = '';
                        item.style.opacity = '1';
                        item.style.transform = 'none';
                    });
                } else {
                    menuSections.forEach(section => {
                        const sectionId = section.id;
                        if (sectionId === filter) {
                            section.style.display = '';
                        } else if (sectionId) {
                            section.style.display = 'none';
                        }
                    });

                    // Handle non-id sections (sauces, combos) - show on "smoked-meats"
                    menuSections.forEach(section => {
                        if (!section.id) {
                            section.style.display = filter === 'smoked-meats' ? '' : 'none';
                        }
                    });
                }
            });
        });
    }

    // ---- FAQ Accordion ----
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (question && answer) {
            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('open');

                // Close all
                faqItems.forEach(faq => {
                    faq.classList.remove('open');
                    const ans = faq.querySelector('.faq-answer');
                    if (ans) ans.style.maxHeight = '0';
                    const q = faq.querySelector('.faq-question');
                    if (q) q.setAttribute('aria-expanded', 'false');
                });

                // Open clicked if it was closed
                if (!isOpen) {
                    item.classList.add('open');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    question.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });

    // ---- Smooth Scroll for anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ---- Toast Notification ----
    function showToast(message) {
        // Remove existing toast
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.classList.add('toast');
        toast.textContent = message;
        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    }

    // Expose form handlers globally
    window.handleNewsletter = function(form) {
        showToast('Thanks for subscribing! Check your inbox for a welcome surprise.');
        form.reset();
    };

    window.handleCateringForm = function(form) {
        showToast('Catering request received! We\'ll get back to you within 24 hours.');
        form.reset();
    };

    window.handleContactForm = function(form) {
        showToast('Message sent! We\'ll respond as soon as possible.');
        form.reset();
    };

    // ---- Back to Top Button ----
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 600) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }, { passive: true });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---- Cookie Consent ----
    const cookieConsent = document.getElementById('cookieConsent');
    if (cookieConsent && localStorage.getItem('cookiesAccepted')) {
        cookieConsent.classList.add('hidden');
    }

    // ---- Parallax Effect (subtle) ----
    const parallaxDivider = document.querySelector('.parallax-divider');
    if (parallaxDivider) {
        window.addEventListener('scroll', () => {
            const rect = parallaxDivider.getBoundingClientRect();
            const speed = 0.3;
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const yPos = (rect.top - window.innerHeight) * speed;
                parallaxDivider.style.backgroundPositionY = yPos + 'px';
            }
        }, { passive: true });
    }

});
