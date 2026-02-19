document.addEventListener('DOMContentLoaded', () => {
    
    // -------------------------------------------------------------
    // 1. Menu Mobile
    // -------------------------------------------------------------
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if(icon.classList.contains('fa-bars')){
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // -------------------------------------------------------------
    // 2. Slider Accueil
    // -------------------------------------------------------------
    const sliderItems = document.querySelectorAll('.hero-slider-container .slider-item');
    let currentSlide = 0;
    
    if (sliderItems.length > 0) {
        setInterval(() => {
            sliderItems[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % sliderItems.length;
            sliderItems[currentSlide].classList.add('active');
        }, 5000);
    }

    // -------------------------------------------------------------
    // 3. Stats Compteurs
    // -------------------------------------------------------------
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    document.querySelectorAll('.stat-number').forEach(stat => {
                        const target = +stat.getAttribute('data-target');
                        const isPercent = stat.innerText.includes('%');
                        const duration = 2000; 
                        let startTime = null;

                        function animation(currentTime) {
                            if (!startTime) startTime = currentTime;
                            const progress = currentTime - startTime;
                            const amount = Math.min(progress / duration, 1);
                            
                            const val = Math.floor(amount * target);
                            stat.textContent = val + (isPercent ? '%' : '');

                            if (progress < duration) {
                                requestAnimationFrame(animation);
                            } else {
                                stat.textContent = target + (isPercent ? '%' : '');
                            }
                        }
                        requestAnimationFrame(animation);
                    });
                    document.querySelectorAll('.progress-fill').forEach(bar => {
                        bar.style.width = bar.parentElement.getAttribute('data-width') || '100%';
                   });
                   observer.unobserve(statsSection);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // -------------------------------------------------------------
    // 4. Reveal on Scroll
    // -------------------------------------------------------------
    const reveals = document.querySelectorAll('.reveal-fx');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => revealObserver.observe(el));

    // -------------------------------------------------------------
    // 5. Animation Texte (Contact Page)
    // -------------------------------------------------------------
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const texts = [
            "Apprendre une langue", 
            "Obtenir une bourse", 
            "Authentifier un document", 
            "Planifier mon immigration"
        ];
        let count = 0;
        let index = 0;
        let currentText = "";
        let letter = "";

        (function type() {
            if (count === texts.length) { count = 0; }
            currentText = texts[count];
            letter = currentText.slice(0, ++index);

            typingElement.textContent = letter;
            if (letter.length === currentText.length) {
                count++;
                index = 0;
                setTimeout(type, 2000); // Pause
            } else {
                setTimeout(type, 100);
            }
        }());
    }

    // Toggle "Voir plus" articles
    document.querySelectorAll('.read-more-toggle').forEach(button => {
        button.addEventListener('click', function() {
            const content = this.previousElementSibling;
            if (content.style.display === 'block') {
                content.style.display = 'none';
                this.textContent = 'Voir plus';
            } else {
                content.style.display = 'block';
                this.textContent = 'Voir moins';
            }
        });
    });
});