// ============================================
// LULU Cold Brew — Main JavaScript
// ============================================

// Mobile Menu
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const closeBtn = document.getElementById('closeBtn');
const overlay = document.getElementById('overlay');

if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);

    document.querySelectorAll('.mobile-menu-links a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    function closeMenu() {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const faqItem = btn.parentElement;
        const isActive = faqItem.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for section animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// ==========================================
// Contact Form
// ==========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const submitBtn = contactForm.querySelector('.form-submit');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Защита от множественной отправки
        if (submitBtn.disabled) return;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';

        // Собираем данные
        const formData = {
            name: contactForm.querySelector('input[placeholder="Имя"]').value.trim(),
            company: contactForm.querySelector('input[placeholder="Компания"]').value.trim(),
            city: contactForm.querySelector('input[placeholder="Город"]').value.trim(),
            phone: contactForm.querySelector('input[placeholder="Телефон"]').value.trim(),
            comment: contactForm.querySelector('textarea').value.trim(),
            honeypot: '' // скрытое поле для ботов, добавим позже
        };

        // Валидация
        if (!formData.name) {
            alert('Пожалуйста, введите имя');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить заявку';
            return;
        }

        if (!formData.phone) {
            alert('Пожалуйста, введите телефон');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить заявку';
            return;
        }

        // Минимальная валидация телефона
        const phoneClean = formData.phone.replace(/[\s\-\+\(\)]/g, '');
        if (phoneClean.length < 10) {
            alert('Пожалуйста, введите корректный номер телефона');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить заявку';
            return;
        }

        try {
            const response = await fetch('/api/lead', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (result.success) {
                alert('Спасибо! Ваша заявка принята. Мы свяжемся с вами в ближайшее время.');
                contactForm.reset();
            } else {
                alert(result.error || 'Произошла ошибка. Попробуйте позже.');
            }
        } catch (err) {
            alert('Ошибка соединения. Проверьте подключение к интернету.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить заявку';
        }
    });
}