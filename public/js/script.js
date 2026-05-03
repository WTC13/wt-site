$(document).ready(function() {
    // Navbar scroll effect - CORRIGIDO
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('#navbar').addClass('navbar-scrolled shadow-lg');
        } else {
            $('#navbar').removeClass('navbar-scrolled shadow-lg');
        }
    });

    // Mobile menu toggle
    $('#mobile-menu-button').click(function() {
        $('#mobile-menu').toggleClass('hidden');
    });

    // Smooth scroll for anchor links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
            $('#mobile-menu').addClass('hidden');
        }
    });

    // Owl Carousel Portfolio
    $('.portfolio-carousel').owlCarousel({
        loop: true,
        margin: 20,
        nav: true,
        dots: false,
        autoplay: true,
        autoplayTimeout: 4000,
        autoplayHoverPause: true,
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
            1024: { items: 3 }
        },
        navText: ['<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>', '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>']
    });

    // Animate stats numbers - MELHORADO
    function animateNumbers() {
        $('.stats-number').each(function() {
            const $this = $(this);
            const target = parseInt($this.attr('data-target'));
            const duration = 2500;
            const stepTime = Math.abs(Math.floor(duration / target));
            let current = 0;
            
            $this.text('0');
            
            const timer = setInterval(() => {
                current += 1;
                if (current >= target) {
                    $this.text(target);
                    clearInterval(timer);
                    return;
                }
                $this.text(current);
            }, stepTime);
        });
    }

    // Intersection Observer para stats - MELHORADO
    const statsSection = document.querySelector('#stats');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animateNumbers();
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.3 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Chart.js CORRIGIDO - Funcionando perfeitamente
    const ctx = document.getElementById('conversionChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                datasets: [{
                    label: 'Taxa de Conversão (%)',
                    data: [2.5, 4.2, 6.8, 9.1, 12.4, 18.7],
                    borderColor: '#f97316',
                    backgroundColor: 'rgba(249, 115, 22, 0.1)',
                    borderWidth: 4,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#f97316',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 3,
                    pointRadius: 8,
                    pointHoverRadius: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255,255,255,0.1)'
                        },
                        ticks: {
                            color: 'rgba(255,255,255,0.7)',
                            stepSize: 5
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'rgba(255,255,255,0.7)'
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    // Parallax REMOVIDO - Evita conflito com navbar
    // Substituído por efeito mais sutil apenas no hero background
    $(window).scroll(function() {
        const scrolled = $(this).scrollTop();
        const hero = $('.hero-bg');
        if (scrolled < 800) { // Só aplica no hero
            hero.css('background-position-y', `${50 + scrolled * 0.2}px`);
        }
    });
});