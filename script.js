document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader Removal
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        gsap.to(loader, {
            opacity: 0,
            duration: 1,
            onComplete: () => {
                loader.style.display = 'none';
                initHeroAnimations();
            }
        });
    });

    // 2. Starfield Background
    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');
    let stars = [];
    const starCount = 150;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Star {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2;
            this.speed = Math.random() * 0.5 + 0.1;
            this.opacity = Math.random();
        }

        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.shadowBlur = 5;
            ctx.shadowColor = 'white';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }

        update() {
            this.y -= this.speed;
            if (this.y < 0) {
                this.y = canvas.height;
                this.x = Math.random() * canvas.width;
            }
        }
    }

    function initStars() {
        stars = [];
        for (let i = 0; i < starCount; i++) {
            stars.push(new Star());
        }
    }

    function animateStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stars.forEach(star => {
            star.update();
            star.draw();
        });
        requestAnimationFrame(animateStars);
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    initStars();
    animateStars();

    // 3. GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    function initHeroAnimations() {
        // Hero Text reveal
        gsap.from('.hero-text h1', {
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        });

        gsap.from('.subtitle, .tagline, .cta-container', {
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            delay: 0.5
        });

        // Orbiting Icons Animation
        const orbs = document.querySelectorAll('.orb');
        orbs.forEach((orb, index) => {
            const angle = (index / orbs.length) * Math.PI * 2;
            const radius = 180;

            // Set initial position
            gsap.set(orb, {
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius
            });

            // Rotating animation
            gsap.to(orb, {
                duration: 20 + index * 2,
                repeat: -1,
                ease: 'none',
                modifiers: {
                    x: (x) => {
                        const time = Date.now() / 1000 * (0.2 + index * 0.05);
                        return Math.cos(time + angle) * radius + 'px';
                    },
                    y: (y) => {
                        const time = Date.now() / 1000 * (0.2 + index * 0.05);
                        return Math.sin(time + angle) * radius + 'px';
                    }
                }
            });

            // Floating effect
            gsap.to(orb, {
                y: '-=20',
                duration: 2 + index,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        });
    }

    // Scroll Reveals
    const sections = document.querySelectorAll('.panel');
    sections.forEach(section => {
        const title = section.querySelector('.section-title');
        const content = section.querySelector('.section-container > *:not(.section-title)');

        if (title) {
            gsap.from(title, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%'
                },
                y: 50,
                opacity: 0,
                duration: 1,
                letterSpacing: '20px',
                ease: 'power3.out'
            });
        }

        if (content) {
            gsap.from(content, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 70%'
                },
                y: 50,
                opacity: 0,
                duration: 1,
                delay: 0.3,
                ease: 'power3.out'
            });
        }
    });

    // Specific Achievement Animations
    if (document.querySelector('#achievements')) {
        gsap.from('.impact-visual', {
            scrollTrigger: {
                trigger: '.impact-featured',
                start: 'top 80%'
            },
            x: -100,
            opacity: 0,
            duration: 1.5,
            ease: 'power3.out'
        });

        gsap.from('.impact-text > *', {
            scrollTrigger: {
                trigger: '.impact-featured',
                start: 'top 80%'
            },
            x: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            delay: 0.5
        });

        gsap.from('.achieve-card', {
            scrollTrigger: {
                trigger: '.achievements-grid',
                start: 'top 85%'
            },
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.3,
            ease: 'power4.out'
        });
    }

    // Skills Constellation Hover
    const nodes = document.querySelectorAll('.node');
    nodes.forEach(node => {
        node.addEventListener('mouseenter', () => {
            gsap.to(node, {
                scale: 1.1,
                boxShadow: '0 0 20px rgba(57, 255, 20, 0.4)',
                duration: 0.3
            });
        });
        node.addEventListener('mouseleave', () => {
            gsap.to(node, {
                scale: 1,
                boxShadow: '0 0 0px rgba(57, 255, 20, 0)',
                duration: 0.3
            });
        });
    });

    // 4. Parallax Effect
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;

        gsap.to('.hero-visual', {
            x: mouseX * 50,
            y: mouseY * 50,
            duration: 1,
            ease: 'power2.out'
        });

        gsap.to('.hero-text', {
            x: mouseX * 20,
            y: mouseY * 20,
            duration: 1,
            ease: 'power2.out'
        });
    });

    // 5. Navigation Scroll Spy
    const navLinks = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 6. Mobile Menu
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });

    // 7. Form Submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = 'Transmitting...';
            btn.disabled = true;

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    btn.innerText = 'Signal Sent!';
                    btn.style.background = 'var(--accent)';
                    contactForm.reset();
                } else {
                    btn.innerText = 'Transmission Fail!';
                    btn.style.background = '#ff4444';
                }
            } catch (error) {
                btn.innerText = 'Signal Interrupted!';
                btn.style.background = '#ff4444';
            } finally {
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = 'linear-gradient(135deg, var(--primary), #00b8d4)';
                    btn.disabled = false;
                }, 3000);
            }
        });
    }
});
