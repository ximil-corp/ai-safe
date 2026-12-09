// Shared scripts for the XiMil site

const API_URL = "https://ucwoi52fs0.execute-api.us-west-2.amazonaws.com/default/ximilcorp-marketing-website-production-email-sender";

if (window.lucide) {
    lucide.createIcons();
}

const menuToggle = document.querySelector('.mobile-menu-toggle');
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Smooth scroll for same-page anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Contact forms: post to the existing email-sender endpoint
document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const status = form.querySelector('.form-status');
        const button = form.querySelector('button[type="submit"]');
        const data = Object.fromEntries(new FormData(form).entries());
        data.source = form.dataset.source || 'website';

        const setStatus = (text, kind) => {
            status.textContent = text;
            status.className = 'form-status' + (kind ? ' form-status--' + kind : '');
        };

        // Give up after 15 seconds instead of waiting for the gateway timeout
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 15000);

        button.disabled = true;
        setStatus('Sending…', 'pending');

        fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            signal: controller.signal
        })
        .then(response => {
            if (!response.ok) throw new Error('HTTP ' + response.status);
            setStatus('Thanks, your message was sent. We will reply within one business day.', 'ok');
            form.reset();
        })
        .catch(error => {
            console.error('Contact form failed:', error);
            setStatus('Your message was not sent. Please try again, or email us at info@ximilcorp.com.', 'error');
        })
        .finally(() => {
            clearTimeout(timer);
            button.disabled = false;
        });
    });
});

// Fade-in on scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('fade-in');
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.card, .industry-badge').forEach(el => observer.observe(el));
