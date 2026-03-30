// Header Scroll Effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Reveal Animations (Intersection Observer)
const revealElements = document.querySelectorAll('.reveal');
const observerOptions = {
    threshold: 0.1
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

revealElements.forEach(el => revealObserver.observe(el));

// Counter Animation
const counters = document.querySelectorAll('.stat-number');
const counterSpeed = 300;

const startCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const increment = target / counterSpeed;

    const updateCounter = () => {
        const count = +counter.innerText;
        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCounter, 10);
        } else {
            counter.innerText = target;
        }
    };
    updateCounter();
};

const statsSection = document.querySelector('.stats-section');
const statsObserver = new IntersectionObserver((entries, observer) => {
    if (entries[0].isIntersecting) {
        counters.forEach(counter => startCounter(counter));
        observer.unobserve(statsSection);
    }
}, { threshold: 0.5 });

statsObserver.observe(statsSection);

// Form Submission Handler
const leadForm = document.getElementById('lead-form');
if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = leadForm.querySelector('button');
        const originalText = btn.innerText;

        btn.innerText = 'Sending...';
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            alert('Thank you! Your message has been sent. We will contact you soon.');
            leadForm.reset();
            btn.innerText = originalText;
            btn.disabled = false;
        }, 1500);
    });
}
