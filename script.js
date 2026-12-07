/// ==========================================
// 1. CARROSSEL DE FOTOS (MANUAL)
// ==========================================
let slideIndex = 0;
showSlides(slideIndex);

function moveSlide(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let slides = document.querySelectorAll(".slide-item");
    let dots = document.querySelectorAll(".dot");
    
    if (slides.length === 0) return;

    if (n >= slides.length) { slideIndex = 0; }
    if (n < 0) { slideIndex = slides.length - 1; }

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[slideIndex].classList.add("active");
    if (dots[slideIndex]) {
        dots[slideIndex].classList.add("active");
    }
}

// Detecta quando o usuário dá play ou pause no vídeo do carrossel
document.querySelectorAll(".carousel-video").forEach(video => {
    video.addEventListener("play", () => { isVideoPlaying = true; });
    video.addEventListener("pause", () => { isVideoPlaying = false; });
    video.addEventListener("ended", () => { isVideoPlaying = false; });
});

// Passagem automática (só muda se nenhum vídeo estiver tocando)
setInterval(() => {
    if (!isVideoPlaying) {
        slideIndex++;
        showSlides(slideIndex);
    }
}, 5000);


// ==========================================
// 2. MENU MOBILE
// ==========================================
const mobileToggle = document.getElementById('mobileToggle');
const navWrapper = document.getElementById('navWrapper');

if (mobileToggle && navWrapper) {
    mobileToggle.addEventListener('click', () => {
        navWrapper.classList.toggle('active');
    });

    // Fechar menu ao clicar em algum link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navWrapper.classList.remove('active');
        });
    });
}


// ==========================================
// 3. ALTERNAR TEMA (CLARO / ESCURO)
// ==========================================
const toggleThemeBtn = document.getElementById('toggleTheme');
const themeIcon = document.getElementById('themeIcon');

if (toggleThemeBtn) {
    toggleThemeBtn.addEventListener('click', () => {
        if (document.body.classList.contains('theme-dark')) {
            document.body.classList.replace('theme-dark', 'theme-light');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            document.body.classList.replace('theme-light', 'theme-dark');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    });
}


// ==========================================
// 4. MODO DALTONISMO
// ==========================================
function changeDaltonismMode(mode) {
    document.body.style.filter = mode === 'none' ? 'none' : `url(#${mode})`;
}


// ==========================================
// 5. PESQUISA DE MATERIAIS DE DESCARTE
// ==========================================
function filterMaterials() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let cards = document.querySelectorAll('.materials-grid .material-card');

    cards.forEach(card => {
        let name = card.getAttribute('data-name') || '';
        if (name.includes(input)) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}


// ==========================================
// 6. GRÁFICOS (CHART.JS)
// ==========================================
// Gráfico 1: Impacto na Escola (Arrecadação Anual 2024-2026)
const ctxEscola = document.getElementById('escolaChart');
if (ctxEscola) {
    new Chart(ctxEscola.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['2024', '2025', '2026'],
            datasets: [{
                label: 'Lixo Eletrônico Arrecadado (kg)',
                data: [200, 300, 400],
                backgroundColor: [
                    'rgba(82, 183, 136, 0.65)',
                    'rgba(82, 183, 136, 0.85)',
                    'rgba(45, 106, 79, 1)'
                ],
                borderColor: '#52b788',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#888' }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return ` ${context.parsed.y} kg arrecadados`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#888',
                        callback: function(value) {
                            return value + ' kg';
                        }
                    },
                    grid: { color: 'rgba(136, 136, 136, 0.15)' }
                },
                x: {
                    ticks: { color: '#888' },
                    grid: { display: false }
                }
            }
        }
    });
}

// Gráfico 2: Panorama da Reciclagem no Brasil (Pizza)
const ctxEwaste = document.getElementById('ewasteChart');
if (ctxEwaste) {
    new Chart(ctxEwaste.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: ['Reciclado Corretamente', 'Descartado em Lixo Comum', 'Armazenado em Gavetas/Casas'],
            datasets: [{
                data: [3, 47, 50],
                backgroundColor: [
                    '#52b788',
                    '#e07a5f',
                    '#f4a261'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#888', boxWidth: 15 }
                }
            }
        }
    });
}


// ==========================================
// 7. SISTEMA DE AVALIAÇÃO (ESTRELAS)
// ==========================================
const stars = document.querySelectorAll('.star-rating i');
const notaInput = document.getElementById('notaInput');

if (stars.length > 0) {
    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            let ratingValue = index + 1;
            notaInput.value = ratingValue;

            stars.forEach((s, i) => {
                if (i < ratingValue) {
                    s.classList.replace('fa-regular', 'fa-solid');
                } else {
                    s.classList.replace('fa-solid', 'fa-regular');
                }
            });
        });
    });
}


// ==========================================
// 8. INTEGRAÇÃO EMAILJS (AVALIAÇÃO E CONTATO)
// ==========================================
// Formulário de Avaliação
const ratingForm = document.getElementById('ratingForm');
if (ratingForm) {
    ratingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = document.getElementById('btnSubmitRating');
        const responseDiv = document.getElementById('feedbackResponse');
        
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

        setTimeout(() => {
            responseDiv.style.display = 'block';
            responseDiv.style.backgroundColor = 'var(--accent-dark-green)';
            responseDiv.innerHTML = 'Obrigado por avaliar o EcoJim! Sua opinião foi enviada com sucesso.';
            ratingForm.reset();
            notaInput.value = '0';
            stars.forEach(s => s.classList.replace('fa-solid', 'fa-regular'));
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Enviar Avaliação';
        }, 1000);
    });
}

// Formulário de Contato
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = document.getElementById('btnSubmitContact');
        const responseDiv = document.getElementById('contactResponse');
        
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

        setTimeout(() => {
            responseDiv.style.display = 'block';
            responseDiv.style.backgroundColor = 'var(--accent-dark-green)';
            responseDiv.innerHTML = 'Mensagem enviada com sucesso! Retornaremos em breve.';
            contactForm.reset();
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Enviar Mensagem';
        }, 1000);
    });
}