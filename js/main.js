document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Progress & Header Class
    const header = document.querySelector('header');
    const scrollProgress = document.getElementById('scroll-progress');
    
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        if (scrollProgress) scrollProgress.style.width = scrolled + '%';
        
        if (header) {
            if (winScroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });

    // 2. Accessible Mobile Menu Toggle with Body Scroll Lock
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        const toggleMenu = (open) => {
            const isOpen = typeof open === 'boolean' ? open : !navMenu.classList.contains('active');
            hamburger.classList.toggle('active', isOpen);
            navMenu.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            document.body.style.overflow = isOpen ? 'hidden' : '';
        };

        hamburger.addEventListener('click', () => toggleMenu());

        navLinks.forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
        });

        // Close on Escape key for keyboard accessibility
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                toggleMenu(false);
            }
        });
    }

    // 3. 3D Monumental Particle Engine is driven by app.js

    // 4. Typewriter Effect (Robust & Safe Version with Entity Decoding)
    const typewriter = document.querySelector('.typewriter-text');
    if (typewriter) {
        let words = ["Criação de Sites", "WordPress Sob Medida", "Landing Pages", "Front-end Moderno", "SEO e Presença Digital"];
        const attrWords = typewriter.getAttribute('data-words');
        if (attrWords) {
            try {
                // Decodifica entidades HTML como &quot; caso existam na string antes do parse JSON
                const decodedWords = attrWords.replace(/&quot;/g, '"');
                words = JSON.parse(decodedWords);
            } catch (e) {
                console.error("Erro ao analisar data-words do Typewriter, usando fallback:", e);
            }
        }

        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingDelay = 120;

        function type() {
            if (!words || words.length === 0) return;
            const currentWord = words[wordIndex];
            if (!currentWord) return;

            if (isDeleting) {
                typewriter.textContent = currentWord.substring(0, charIndex);
                charIndex--;
            } else {
                typewriter.textContent = currentWord.substring(0, charIndex);
                charIndex++;
            }

            if (!isDeleting && charIndex > currentWord.length) {
                isDeleting = true;
                typingDelay = 2000; // Pausa no final da digitação
            } else if (isDeleting && charIndex < 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                charIndex = 0;
                typingDelay = 500; // Pausa antes de digitar a próxima palavra
            } else {
                typingDelay = isDeleting ? 40 : 80;
            }

            setTimeout(type, typingDelay);
        }
        
        setTimeout(type, 1000);
    }

    // 5. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 120;
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Disparar uma vez no carregamento

    // 6. Metric Counters Animation (Intersection Observer Version)
    const statsSection = document.querySelector('.stats-banner');
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statsSection && statNumbers.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15 // Dispara quando 15% do banner estiver visível
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(stat => {
                        const target = parseInt(stat.getAttribute('data-target'), 10);
                        const suffix = stat.getAttribute('data-suffix') || '';
                        let current = 0;
                        const duration = 1500; // 1.5s
                        const increment = target / (duration / 16); // ~60fps
                        
                        const updateCounter = () => {
                            current += increment;
                            if (current >= target) {
                                stat.textContent = target + suffix;
                            } else {
                                stat.textContent = Math.floor(current) + suffix;
                                requestAnimationFrame(updateCounter);
                            }
                        };
                        updateCounter();
                    });
                    // Desativa a observação para rodar a animação apenas uma vez
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        observer.observe(statsSection);
    }

    // 7. Portfolio Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px) scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 8. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(i => i.classList.remove('active'));
                
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    // 9. Contact Form Submitting (Email via FormSubmit AJAX)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const submitBtn = document.getElementById('form-submit-btn');
        const statusEl = document.getElementById('form-status');
        const defaultBtnHtml = submitBtn ? submitBtn.innerHTML : '';

        const setStatus = (type, html) => {
            if (!statusEl) return;
            statusEl.className = `form-status form-status--${type}`;
            statusEl.innerHTML = html;
        };

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const honey = document.getElementById('form-honey')?.value.trim() || '';
            if (honey) {
                contactForm.reset();
                return;
            }

            const name = document.getElementById('form-name')?.value.trim() || '';
            const email = document.getElementById('form-email')?.value.trim() || '';
            const service = document.getElementById('form-service')?.value.trim() || '';
            const message = document.getElementById('form-message')?.value.trim() || '';

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';
            }
            if (statusEl) {
                statusEl.className = 'form-status';
                statusEl.textContent = '';
            }

            try {
                const response = await fetch('https://formsubmit.co/ajax/oscarmoraes0@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        _replyto: email,
                        service,
                        message,
                        _subject: `Novo contato pelo site: ${service} - ${name}`,
                        _template: 'table',
                        _captcha: 'false'
                    })
                });

                const data = await response.json().catch(() => ({}));
                const isSuccess = response.ok && (data.success === true || data.success === 'true');

                if (isSuccess) {
                    setStatus(
                        'success',
                        '<i class="fa-solid fa-circle-check"></i> Mensagem enviada com sucesso! Em breve entrarei em contato pelo seu e-mail.'
                    );
                    contactForm.reset();
                } else {
                    const msg = typeof data.message === 'string' && data.message.toLowerCase().includes('activation')
                        ? 'Formulário aguardando ativação no Gmail de destino. Se preferir, fale direto pelo <a href="https://wa.me/5521991061796" target="_blank" rel="noopener">WhatsApp</a>.'
                        : 'Não foi possível enviar sua mensagem agora. Tente novamente ou fale pelo <a href="https://wa.me/5521991061796" target="_blank" rel="noopener">WhatsApp</a>.';
                    setStatus('error', `<i class="fa-solid fa-circle-exclamation"></i> ${msg}`);
                }
            } catch {
                setStatus(
                    'error',
                    '<i class="fa-solid fa-circle-exclamation"></i> Erro de conexão ao enviar. Você pode falar diretamente pelo <a href="https://wa.me/5521991061796" target="_blank" rel="noopener">WhatsApp</a>.'
                );
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = defaultBtnHtml;
                }
            }
        });
    }
});
