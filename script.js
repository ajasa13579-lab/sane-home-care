document.addEventListener('DOMContentLoaded', () => {
    /* ======== Navbar Scroll Effect ======== */
    const navbar = document.getElementById('navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    // Initial check in case page is loaded not at the top
    handleScroll();
    
    // Listen for scroll
    window.addEventListener('scroll', handleScroll);

    /* ======== Scroll Animations (Intersection Observer) ======== */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    /* ======== Mobile Menu Setup ======== */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    mobileMenuBtn.addEventListener('click', () => {
        // Simple toggle for mobile view logic
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
            navActions.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(255,255,255,0.95)';
            navLinks.style.backdropFilter = 'blur(10px)';
            navLinks.style.padding = '2rem';
            navLinks.style.boxShadow = 'var(--shadow-lg)';
            
            navActions.style.display = 'flex';
            navActions.style.flexDirection = 'column';
            navActions.style.position = 'absolute';
            navActions.style.top = '100%';
            navActions.style.marginTop = '180px';
            navActions.style.left = '0';
            navActions.style.width = '100%';
            navActions.style.padding = '0 2rem 2rem 2rem';
            navActions.style.background = 'rgba(255,255,255,0.95)';
            navActions.style.backdropFilter = 'blur(10px)';
            navActions.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
        }
    });

    // Close menu when clicking a link
    const mobileNavLinks = document.querySelectorAll('.nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
                navActions.style.display = 'none';
            }
        });
    });

    // Handle resize events to reset mobile styles
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.padding = '0';
            navLinks.style.boxShadow = 'none';
            navLinks.style.background = 'transparent';

            navActions.style.display = 'flex';
            navActions.style.flexDirection = 'row';
            navActions.style.position = 'static';
            navActions.style.margin = '0';
            navActions.style.padding = '0';
            navActions.style.boxShadow = 'none';
            navActions.style.background = 'transparent';
        } else {
            navLinks.style.display = 'none';
            navActions.style.display = 'none';
        }
    });
});
