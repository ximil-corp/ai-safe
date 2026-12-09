// Shared scripts for the XiMil site

if (window.lucide) {
    lucide.createIcons();
}

function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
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

        button.disabled = true;
        status.textContent = 'Sending…';

        fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (!response.ok) throw new Error('Request failed');
            status.textContent = 'Thanks. We will reply within one business day.';
            form.reset();
        })
        .catch(() => {
            status.textContent = 'Something went wrong. Please email info@ximilcorp.com instead.';
        })
        .finally(() => {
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
