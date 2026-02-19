// JavaScript خفيف جداً - فقط الوظائف الأساسية
// هذا الملف محسّن للأداء ولا يحتوي على أي كود ثقيل

document.addEventListener('DOMContentLoaded', function() {

    // ======== حركات الدخول المتكررة عند التمرير ========
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px'
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                entry.target.style.opacity = '1';
            } else {
                entry.target.classList.remove('fade-in-up');
                entry.target.style.opacity = '0';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        animateOnScroll.observe(el);
    });

    // ======== عداد النسب المئوية للمهارات ========
    function animateCounter(element, target, duration = 1200) {
        let current = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.round(current) + '%';
        }, 16);
        return timer;
    }

    let skillTimers = [];

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            const skillPercentages = entry.target.querySelectorAll('.skill-percentage');

            if (entry.isIntersecting) {
                skillBars.forEach((bar, index) => {
                    const targetWidth = bar.getAttribute('data-progress');
                    bar.style.setProperty('--target-width', targetWidth + '%');

                    setTimeout(() => {
                        bar.classList.add('active');
                        if (skillPercentages[index]) {
                            const timer = animateCounter(skillPercentages[index], parseInt(targetWidth));
                            skillTimers.push(timer);
                        }
                    }, index * 80);
                });
            } else {
                skillTimers.forEach(timer => clearInterval(timer));
                skillTimers = [];
                skillBars.forEach((bar, index) => {
                    bar.classList.remove('active');
                    if (skillPercentages[index]) skillPercentages[index].textContent = '0%';
                });
            }
        });
    }, { threshold: 0.2 });

    const skillsSection = document.querySelector('.skills-container');
    if (skillsSection) skillsObserver.observe(skillsSection);

    // ======== التنقل السلس بين الأقسام ========
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        });
    });

    // ======== تحديث الرابط النشط عند التمرير ========
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                updateActiveLink();
                ticking = false;
            });
            ticking = true;
        }
    });

    function updateActiveLink() {
        const sections = document.querySelectorAll('section');
        let current = '';
        sections.forEach(section => {
            if (window.pageYOffset >= section.offsetTop - 150) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('text-neon-cyan');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('text-neon-cyan');
            }
        });
    }

    // ======== الفورم مع Formsubmit ========
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;

            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            // إرسال الفورم مباشرة للـ Formsubmit عبر action
            // لا نحتاج JS إضافي للإرسال لأن Formsubmit يتعامل مع الـ POST
            // فقط لإضافة تأثير بصري بعد الإرسال:
            setTimeout(() => {
                submitButton.textContent = 'Message Sent! ✓';
                submitButton.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
                contactForm.reset();

                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    submitButton.style.background = '';
                }, 3000);
            }, 1000);
        });
    }

    document.body.style.opacity = '1';

});