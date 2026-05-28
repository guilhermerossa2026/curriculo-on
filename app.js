/* 
   ==========================================================================
   LÓGICA INTERATIVA - PORTFÓLIO DE GUSTAVO ROSSA (POWER BI & DATAVIZ)
   Recursos: Canvas Data Particles, Typewriter, IntersectionObserver KPIs, Skills Animation
   ==========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ANIMAÇÃO DE ROLAGEM DO CABEÇALHO (NAVBAR SCROLL EFFECT)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. EFEITO DE DIGITAÇÃO DINÂMICO (TYPEWRITER EFFECT)
    const typingText = document.getElementById('hero-typing-text');
    const words = [
        "Desenvolvendo soluções sob regime PJ estruturadas para o seu negócio.",
        "Implantador de Business Intelligence do zero na Industrial Pagé.",
        "Estudante de Engenharia de Computação focado em algoritmos e dados.",
        "Analista de Dados transformando operações de logística na Bendo Transportes.",
        "Desenvolvedor de KPIs e Dashboards avançados em DAX e ETL."
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 40; // Apaga mais rápido
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 70; // Velocidade normal de digitação
        }

        // Se terminou de digitar a palavra
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeDelay = 2200; // Tempo de pausa antes de começar a apagar
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeDelay = 600; // Tempo de pausa antes da próxima palavra
        }

        setTimeout(type, typeDelay);
    }
    
    // Inicializa o Typewriter
    if (typingText) {
        type();
    }

    // 3. CANVAS DE PARTÍCULAS (BACKGROUND DATA FLOW SYSTEM)
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        
        // Ajusta tamanho ao redimensionar a tela
        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        // Configuração das partículas de dados
        const numParticles = Math.min(65, Math.floor((width * height) / 22000)); // Dinâmico com base na resolução
        const particles = [];
        const connectionDistance = 140;

        class DataParticle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.45; // Velocidade lenta para não distrair
                this.vy = (Math.random() - 0.5) * 0.45;
                this.radius = Math.random() * 2.2 + 1;
                this.pulseSpeed = Math.random() * 0.05 + 0.01;
                this.pulse = 0;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                
                // Pulsar tamanho sutilmente
                this.pulse += this.pulseSpeed;
                
                // Reposiciona se sair das bordas da tela
                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;
            }

            draw() {
                // Desenhar nó de dados
                ctx.beginPath();
                const alpha = 0.25 + Math.sin(this.pulse) * 0.15;
                ctx.arc(this.x, this.y, this.radius + Math.sin(this.pulse) * 0.5, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 242, 254, ${alpha})`;
                ctx.fill();
                
                // Efeito sutil de brilho nos nós maiores
                if (this.radius > 2) {
                    ctx.shadowBlur = 8;
                    ctx.shadowColor = '#00f2fe';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.radius / 2, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
                    ctx.fill();
                    ctx.shadowBlur = 0; // Reseta sombra
                }
            }
        }

        // Criar as partículas
        for (let i = 0; i < numParticles; i++) {
            particles.push(new DataParticle());
        }

        // Loop de animação
        function animateParticles() {
            ctx.clearRect(0, 0, width, height);
            
            // Loop para conectar os nós analíticos
            for (let i = 0; i < particles.length; i++) {
                const p1 = particles[i];
                p1.update();
                p1.draw();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    // Se estão próximos, conecta-se com linha cibernética
                    if (dist < connectionDistance) {
                        const alpha = (1 - (dist / connectionDistance)) * 0.12;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(79, 172, 254, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }
        
        animateParticles();
    }

    // 4. EFEITO DE CONTADOR PROGRESSIVO NOS KPIs (COUNT-UP OBSERVABLE EFFECT)
    const kpiNumbers = document.querySelectorAll('.kpi-number');
    
    const countUp = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        if (isNaN(target)) return; // Ignora se não for número (ex: "PJ")
        
        let count = 0;
        const speed = target > 50 ? 25 : 150; // Velocidade adaptativa
        
        const updateCount = () => {
            const increment = target > 50 ? Math.ceil(target / 40) : 1;
            if (count < target) {
                count += increment;
                if (count > target) count = target;
                
                // Formatação especial
                if (element.parentElement.id === 'kpi-2') {
                    element.textContent = `${count}%`; // Porcentagem para o BI do Zero
                } else if (element.parentElement.id === 'kpi-1') {
                    element.textContent = `+${count}`;  // Prefixo de mais para os Anos
                } else {
                    element.textContent = count;
                }
                
                setTimeout(updateCount, speed);
            } else {
                if (element.parentElement.id === 'kpi-2') {
                    element.textContent = `${target}%`;
                } else if (element.parentElement.id === 'kpi-1') {
                    element.textContent = `+${target}`;
                } else {
                    element.textContent = target;
                }
            }
        };
        updateCount();
    };

    // Usando IntersectionObserver para disparar animação de números e barras quando visível
    const kpisSection = document.getElementById('kpis-section');
    if (kpisSection) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    kpiNumbers.forEach(num => countUp(num));
                    obs.unobserve(entry.target); // Roda a animação apenas uma vez
                }
            });
        }, { threshold: 0.2 });
        observer.observe(kpisSection);
    }

    // 5. ANIMAÇÃO SUAVE DE REVELAÇÃO DOS GRÁFICOS DE SKILL (SKILL GRAPH ANIMATION)
    const skillsInteractive = document.getElementById('skills-interactive');
    const graphBars = document.querySelectorAll('.graph-bar-fill');

    if (skillsInteractive) {
        const skillsObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    graphBars.forEach(bar => {
                        const targetWidth = bar.getAttribute('data-width');
                        bar.style.width = targetWidth;
                    });
                    obs.unobserve(entry.target); // Roda a animação apenas uma vez
                }
            });
        }, { threshold: 0.15 });
        skillsObserver.observe(skillsInteractive);
    }

    // 6. MICRO-INTERAÇÕES DE TILT 3D NOS CARDS DE PORTFÓLIO (INTERACTION EFFECTS)
    const cards = document.querySelectorAll('.project-row-alternated, .kpi-card, .whatsapp-big-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // coordenada X dentro do card
            const y = e.clientY - rect.top;  // coordenada Y dentro do card
            
            // Calcula rotação proporcional à distância do centro (máximo 4 graus)
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            const rotateY = ((x - xc) / xc) * 4;
            const rotateX = -((y - yc) / yc) * 4;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
        });

        card.addEventListener('mouseleave', () => {
            // Reseta a rotação suavemente
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
        });
    });

    // 7. LINKS ATIVOS NA ROLAGEM DA TELA (ACTIVE NAV LINK ON SCROLL)
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 250)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            // Mapeia IDs para os links correspondentes
            const hrefAttr = item.getAttribute('href').substring(1);
            if (hrefAttr === current || (current === 'hero' && hrefAttr === 'about')) {
                item.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // 8. LÓGICA DE CARROSSÉIS INTERATIVOS DO PORTFÓLIO (INLINE CAROUSELS)
    // ==========================================================================
    const carousels = document.querySelectorAll('.carousel-container');
    
    carousels.forEach(carousel => {
        const track = carousel.querySelector('.carousel-track');
        const slides = Array.from(track.children);
        const nextButton = carousel.querySelector('.carousel-ctrl.next');
        const prevButton = carousel.querySelector('.carousel-ctrl.prev');
        const dotsContainer = carousel.querySelector('.carousel-dots');
        const dots = Array.from(dotsContainer.children);
        
        let currentIndex = 0;
        
        const updateSlidePosition = (index) => {
            track.style.transform = `translateX(-${index * 100}%)`;
            // Atualiza os dots
            dots.forEach(d => d.classList.remove('active'));
            if (dots[index]) dots[index].classList.add('active');
            currentIndex = index;
        };
        
        nextButton.addEventListener('click', (e) => {
            e.stopPropagation();
            let nextIndex = (currentIndex + 1) % slides.length;
            updateSlidePosition(nextIndex);
        });
        
        prevButton.addEventListener('click', (e) => {
            e.stopPropagation();
            let prevIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlidePosition(prevIndex);
        });
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                updateSlidePosition(index);
            });
        });
    });

    // ==========================================================================
    // 9. BANCO DE DADOS DOS CASES & LÓGICA DA JANELA MODAL (CASE STUDY POPUP)
    // ==========================================================================
    const projectDetails = {
        'proj-1': {
            title: 'Dashboard Logístico & Frotas',
            company: 'Bendo Transportes',
            tag: 'Logística & Frotas',
            challenge: 'A Bendo Transportes precisava otimizar o monitoramento de faturamento, telemetria de condução, consumo de combustível e custos operacionais de centenas de caminhões ativos. Os dados vinham dispersos de múltiplos sistemas e rotas de frete, tornando as decisões financeiras lentas.',
            solution: 'Desenvolvi um ecossistema integrado via banco de dados relacional e APIs automáticas. Modelei visões dinâmicas de telemetria ativa, faturamento mensal, custos diretos e indicadores de performance (KPIs) de motoristas, eliminando processos de digitação manuais.',
            impact: 'Redução imediata de 12% nos custos globais de manutenção de frota e automação de 100% dos relatórios logísticos, fornecendo inteligência em tempo real para os gerentes.',
            tech: ['Power BI', 'API REST', 'Power Query', 'DAX', 'SQL Server', 'Logística'],
            images: [
                'img/dash-frotas/dashboard-frotas0.png',
                'img/dash-frotas/dashboard-frotas1.png',
                'img/dash-frotas/dashboard-frotas2.png'
            ],
            whatsappText: 'Olá Gustavo, tudo bem? Vi seu portfólio e gostaria de solicitar uma demonstração do Dashboard de Frotas (Logística)!'
        },
        'proj-2': {
            title: 'Implantação Corporativa Zero a Um',
            company: 'Industrial Pagé',
            tag: 'Indústria & Exportação',
            challenge: 'A Pagé, com forte atuação no mercado nacional e internacional, carecia de inteligência estruturada em dados. A tomada de decisão dependia de planilhas manuais geradas de forma desconectada pelas equipes, resultando em centenas de horas de retrabalho e riscos de segurança da informação.',
            solution: 'Fui o responsável técnico da implantação do Power BI do absoluto zero. Criei toda a infraestrutura lógica do Data Warehouse, estruturei pipelines ETL automáticos e desenvolvi dashboards para controle industrial, produtividade interna, finanças e metas de exportação global.',
            impact: 'Substituição completa de 100% das planilhas manuais físicas por dashboards analíticos. Otimização de tempo e confiabilidade integral auditada para diretores nacionais e internacionais.',
            tech: ['Power BI', 'Data Warehouse', 'ETL Server', 'PostgreSQL', 'Modelagem Dimensional', 'Treinamento'],
            images: [
                'img/dash-vendas/dashboard-vendas0.png',
                'img/dash-vendas/dashboard-vendas1.png',
                'img/dash-vendas/dashboard-vendas2.png',
                'img/dash-vendas/dashboard-vendas3.png'
            ],
            whatsappText: 'Olá Gustavo, tudo bem? Quero conversar sobre soluções de BI baseadas no seu case de implantação da Industrial Pagé!'
        },
        'proj-3': {
            title: 'Executive Sales & Commercial BI',
            company: 'Consultoria PJ',
            tag: 'Comercial & Vendas',
            challenge: 'Facilitar a visão de gerentes e diretores sobre o andamento das metas comerciais, projeções de vendas, faturamento líquido e ROI contábil de forma automatizada e com regras rígidas de segurança.',
            solution: 'Desenho de arquitetura financeira com cálculos complexos de caixa projetado, conciliação de faturamento comercial, cruzamento dinâmico de metas de vendedores e governança com Row-Level Security (RLS) para restrição por nível de acesso.',
            impact: 'Aumento de 34% na precisão do ROI reportado e tomadas de decisão aceleradas sobre novos investimentos corporativos.',
            tech: ['Power BI', 'DAX Avançado', 'Vendas', 'RLS Security', 'Bancos de Dados', 'Consultoria PJ'],
            images: [
                'img/dash-comercial/dashboard-comercial0.png',
                'img/dash-comercial/dahsboard-comercial1.png'
            ],
            whatsappText: 'Olá Gustavo, tudo bem? Gostaria de solicitar uma demonstração do seu Dashboard Comercial!'
        }
    };

    // Seletores da Modal
    const modal = document.getElementById('case-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const openModalBtns = document.querySelectorAll('.btn-open-case');
    
    const mTrack = document.getElementById('modal-carousel-track');
    const mDotsContainer = document.getElementById('modal-carousel-dots');
    const mPrevBtn = document.getElementById('modal-carousel-prev');
    const mNextBtn = document.getElementById('modal-carousel-next');

    let modalCurrentIndex = 0;
    let modalImagesCount = 0;

    const updateModalCarousel = (index) => {
        mTrack.style.transform = `translateX(-${index * 100}%)`;
        const dots = Array.from(mDotsContainer.children);
        dots.forEach(d => d.classList.remove('active'));
        if (dots[index]) dots[index].classList.add('active');
        modalCurrentIndex = index;
    };

    const setupModalCarousel = (images) => {
        mTrack.innerHTML = '';
        mDotsContainer.innerHTML = '';
        modalImagesCount = images.length;
        
        images.forEach((imgSrc, index) => {
            // Cria imagem
            const slide = document.createElement('div');
            slide.className = 'carousel-image-wrapper';
            slide.innerHTML = `<img src="${imgSrc}" alt="Captura do Dashboard ${index + 1}" class="carousel-img">`;
            mTrack.appendChild(slide);
            
            // Cria dot
            const dot = document.createElement('span');
            dot.className = index === 0 ? 'dot active' : 'dot';
            dot.setAttribute('data-slide', index);
            dot.addEventListener('click', () => updateModalCarousel(index));
            mDotsContainer.appendChild(dot);
        });
        
        updateModalCarousel(0);
    };

    mNextBtn.addEventListener('click', () => {
        let nextIndex = (modalCurrentIndex + 1) % modalImagesCount;
        updateModalCarousel(nextIndex);
    });

    mPrevBtn.addEventListener('click', () => {
        let prevIndex = (modalCurrentIndex - 1 + modalImagesCount) % modalImagesCount;
        updateModalCarousel(prevIndex);
    });

    // Função para abrir a modal
    const openCaseModal = (projectId) => {
        const data = projectDetails[projectId];
        if (!data) return;

        // Preenche os dados textuais
        document.getElementById('modal-case-tag').textContent = data.tag;
        document.getElementById('modal-case-title').textContent = data.title;
        document.getElementById('modal-case-company').textContent = data.company;
        document.getElementById('modal-case-challenge').textContent = data.challenge;
        document.getElementById('modal-case-solution').textContent = data.solution;
        document.getElementById('modal-case-impact').textContent = data.impact;

        // Tags de tecnologias
        const techContainer = document.getElementById('modal-case-tech');
        techContainer.innerHTML = '';
        data.tech.forEach(t => {
            const span = document.createElement('span');
            span.textContent = t;
            techContainer.appendChild(span);
        });

        // Configura carrossel da modal
        setupModalCarousel(data.images);

        // WhatsApp Link personalizado
        const waBtn = document.getElementById('modal-case-whatsapp-btn');
        const encodedText = encodeURIComponent(data.whatsappText);
        waBtn.href = `https://api.whatsapp.com/send?phone=5548999439037&text=${encodedText}`;

        // Ativa a modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Impede o scroll do body
    };

    // Fechar a modal
    const closeCaseModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Devolve scroll do body
    };

    // Eventos
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const pId = btn.getAttribute('data-project');
            openCaseModal(pId);
        });
    });

    modalCloseBtn.addEventListener('click', closeCaseModal);
    
    // Fechar ao clicar fora do wrapper
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeCaseModal();
        }
    });

    // Fechar ao apertar Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeCaseModal();
        }
    });
});
