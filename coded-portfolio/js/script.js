/* ============================================
   PORTFOLIO — JAVASCRIPT
   Scroll reveals, nav behavior, interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── Scroll Reveal (Intersection Observer) ───
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // ─── Navbar Scroll State ───
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });


    // ─── Mobile Nav Toggle ───
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            navToggle.classList.toggle('active');
        });

        // Close on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                navToggle.classList.remove('active');
            });
        });
    }


    // ─── Smooth Scroll for Anchor Links ───
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const navHeight = document.getElementById('nav').offsetHeight;
                const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // ─── Project Card Mouse Glow Effect ───
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });


    // ─── Page Transition for Case Study Links ───
    const caseStudyLinks = document.querySelectorAll('a[href$=".html"]');
    const pageTransition = document.getElementById('pageTransition');

    caseStudyLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Only for internal links
            const href = this.getAttribute('href');
            if (href.startsWith('http') && !href.includes(window.location.hostname)) return;

            e.preventDefault();
            pageTransition.classList.add('active');

            setTimeout(() => {
                window.location.href = href;
            }, 400);
        });
    });


    // ─── Entrance Animation Reset ───
    // Make hero elements visible immediately if they're in view
    const heroReveals = document.querySelectorAll('.hero .reveal');
    setTimeout(() => {
        heroReveals.forEach(el => el.classList.add('visible'));
    }, 100);

});
