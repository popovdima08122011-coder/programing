/* ============================================
   DIMA PORTFOLIO — script.js
   ============================================ */

/* ============================================
   EMAILJS INIT
   ============================================ */
(function () {
    emailjs.init('6sP1nVtrF0CvWRQK2');
})();

/* ============================================
   CUSTOM CURSOR
   ============================================ */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';

    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';

    requestAnimationFrame(animateCursor);
}
animateCursor();

const interactiveEls = document.querySelectorAll(
    'a, button, .service-card, .project-card, .skill-item, .order-card'
);

interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform     = 'translate(-50%,-50%) scale(2)';
        cursorRing.style.transform = 'translate(-50%,-50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform     = 'translate(-50%,-50%) scale(1)';
        cursorRing.style.transform = 'translate(-50%,-50%) scale(1)';
    });
});

/* ============================================
   FLOATING PARTICLES
   ============================================ */
const particleContainer = document.getElementById('particles');

for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left              = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 14) + 's';
    p.style.animationDelay    = (Math.random() * 12) + 's';
    const size = Math.random() * 3 + 1;
    p.style.width  = size + 'px';
    p.style.height = size + 'px';
    particleContainer.appendChild(p);
}

/* ============================================
   ANIMATED COUNTERS
   ============================================ */
function animateCount(el, target, suffix = '+') {
    if (target === 0) {
        el.textContent = '0' + suffix;
        return;
    }
    let count = 0;
    const step = target / 60;
    const timer = setInterval(() => {
        count += step;
        if (count >= target) {
            count = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(count) + suffix;
    }, 30);
}

setTimeout(() => {
    animateCount(document.getElementById('count1'), 40);
    animateCount(document.getElementById('count2'), 1);
    animateCount(document.getElementById('count3'), 0);
}, 1400);

/* ============================================
   SCROLL REVEAL
   ============================================ */
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left').forEach(el => {
    revealObserver.observe(el);
});

/* ============================================
   ACTIVE NAV HIGHLIGHT
   ============================================ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 130) current = s.id;
    });
    navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current ? 'var(--red)' : '';
    });
});

/* ============================================
   3D TILT CARD
   ============================================ */
const tiltCard = document.querySelector('.tilt-card');

if (tiltCard) {
    const cardInner = tiltCard.querySelector('.tilt-card-inner');

    tiltCard.addEventListener('mousemove', e => {
        const rect = tiltCard.getBoundingClientRect();
        const cx   = rect.left + rect.width  / 2;
        const cy   = rect.top  + rect.height / 2;

        const dx = (e.clientX - cx) / (rect.width  / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);

        const rotateY =  dx * 18;
        const rotateX = -dy * 14;

        tiltCard.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;

        const sheenX = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
        const sheenY = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
        cardInner.style.setProperty('--mx', sheenX + '%');
        cardInner.style.setProperty('--my', sheenY + '%');
    });

    tiltCard.addEventListener('mouseleave', () => {
        tiltCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        cardInner.style.setProperty('--mx', '50%');
        cardInner.style.setProperty('--my', '50%');
    });

    window.addEventListener('scroll', () => {
        const rect = tiltCard.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const viewCY = window.innerHeight / 2;
            const cardCY = rect.top + rect.height / 2;
            const dy     = (cardCY - viewCY) / window.innerHeight;
            const rotateX = dy * 10;
            if (!tiltCard.matches(':hover')) {
                tiltCard.style.transform = `rotateX(${rotateX}deg) rotateY(0deg) scale(1)`;
            }
        }
    });
}

/* ============================================
   ORDER BUTTONS — scroll to contact
   ============================================ */
document.querySelectorAll('.btn-order').forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
});

/* ============================================
   CONTACT FORM — EmailJS
   ============================================ */
const sendBtn = document.getElementById('sendBtn');

if (sendBtn) {
    sendBtn.addEventListener('click', () => {
        const name    = document.getElementById('formName').value.trim();
        const email   = document.getElementById('formEmail').value.trim();
        const message = document.getElementById('formMessage').value.trim();

        // Проверка заполнения
        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }

        // Показываем что отправляется
        sendBtn.textContent = 'Sending...';
        sendBtn.disabled    = true;

        // Отправка через EmailJS
        emailjs.send('service_0w20w2s', 'template_dxzq46f', {
            name:    name,
            email:   email,
            message: message,
            title:   'Portfolio Contact'
        })
            .then(() => {
                // Успех
                alert('Message sent! I will get back to you soon.');
                document.getElementById('formName').value    = '';
                document.getElementById('formEmail').value   = '';
                document.getElementById('formMessage').value = '';
                sendBtn.textContent = 'Send Message \u2192';
                sendBtn.disabled    = false;
            })
            .catch(err => {
                // Ошибка
                alert('Something went wrong. Please try again.');
                console.error('EmailJS error:', err);
                sendBtn.textContent = 'Send Message \u2192';
                sendBtn.disabled    = false;
            });
    });
}