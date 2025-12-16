document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navList = document.querySelector('.nav-list');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navList.classList.toggle('active');
            mobileBtn.classList.toggle('open');

            // Toggle hamburger animation
            if (mobileBtn.classList.contains('open')) {
                mobileBtn.innerHTML = '<span style="transform: rotate(45deg) translate(5px, 5px); width: 25px; height: 3px; background: white; display: block;"></span><span style="opacity: 0;"></span><span style="transform: rotate(-45deg) translate(5px, -5px); width: 25px; height: 3px; background: white; display: block;"></span>';
            } else {
                mobileBtn.innerHTML = '<span class="bar"></span><span class="bar"></span><span class="bar"></span>';
            }
        });
    }

    // Smooth Scrolling for Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Close mobile menu if open
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
                mobileBtn.classList.remove('open');
                mobileBtn.innerHTML = '<span class="bar"></span><span class="bar"></span><span class="bar"></span>';
            }

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for Fade-in Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial fade in for hero elements
    const fadeElements = document.querySelectorAll('.hero-content, .service-card, .section-title, .section-desc, .overview-text, .contact-wrapper');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Custom observer callback validation
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => revealObserver.observe(el));

    // Theme Toggle Logic
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    const logoImgs = document.querySelectorAll('.logo img'); // Select both header and footer logos
    const icon = themeToggle.querySelector('i');

    // Check for saved preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        updateLogos('light');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');

            // Toggle Icon
            if (body.classList.contains('light-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
                localStorage.setItem('theme', 'light');
                updateLogos('light');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
                localStorage.setItem('theme', 'dark');
                updateLogos('dark');
            }
        });
    }

    function updateLogos(theme) {
        logoImgs.forEach(img => {
            if (theme === 'light') {
                img.src = 'assets/images/logo_dark.png';
            } else {
                img.src = 'assets/images/logo_white.png'; // Assuming original logo is white for dark bg
            }
        });
    }
});
