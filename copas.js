document.addEventListener("DOMContentLoaded", function() {

    /* ===================================================
       1. VÍDEOS COM AUTOPLAY NO HOVER (Páginas Copas e Sobre)
       =================================================== */
    // Procuramos pelas duas classes ao mesmo tempo usando a vírgula
    const containersVideo = document.querySelectorAll('.lance-jogo, .copa');

    containersVideo.forEach(function(container) {
        var video = container.querySelector('video');
        
        // Se não existir vídeo dentro da div, o script para aqui e não dá erro
        if (!video) return;

        container.addEventListener('mouseenter', function() {
            video.play();
        });

        container.addEventListener('mouseleave', function() {
            video.pause();
            video.currentTime = 0; // Volta o vídeo para o começo
        });
    });

    /* ===================================================
       2. ANIMAÇÕES DE SURGIMENTO COM SCROLL (Intersection Observer)
       =================================================== */
    const elementosParaRevelar = document.querySelectorAll('.revelar');

    const observador = new IntersectionObserver((entradas, observador) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observador.unobserve(entrada.target); // Anima apenas na primeira vez
            }
        });
    }, {
        threshold: 0.15 
    });

    elementosParaRevelar.forEach(elemento => {
        observador.observe(elemento);
    });

});
/* ===================================================
       3. LIGHTBOX DO MOSAICO HISTÓRICO
       =================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxLegenda = document.getElementById('lightbox-legenda');
    const btnFechar = document.querySelector('.lightbox-fechar');
    const itensMosaico = document.querySelectorAll('.mosaico-item');

    // Só roda o script se o lightbox existir na página (evita erros em páginas sem mosaico)
    if (lightbox) {
        itensMosaico.forEach(item => {
            item.addEventListener('click', function() {
                // Captura a imagem, título e parágrafo de dentro do mosaico clicado
                const imgClicada = this.querySelector('img');
                const tituloClicado = this.querySelector('h3').innerText;
                const descElemento = this.querySelector('p');
                const descricaoClicada = descElemento ? descElemento.innerText : '';

                // Joga essas informações para dentro do Lightbox em tela cheia
                lightboxImg.src = imgClicada.src;
                lightboxImg.alt = imgClicada.alt;
                lightboxLegenda.innerHTML = `<h3>${tituloClicado}</h3><p>${descricaoClicada}</p>`;

                // Abre o Lightbox e bloqueia o scroll da página de fundo
                lightbox.classList.add('ativo');
                document.body.style.overflow = 'hidden'; 
            });
        });

        // Função para fechar o lightbox e devolver o scroll da página
        function fecharLightbox() {
            lightbox.classList.remove('ativo');
            document.body.style.overflow = 'auto';
        }

        // Fecha se clicar no "X"
        btnFechar.addEventListener('click', fecharLightbox);

        // Fecha se clicar fora da imagem (na área preta)
        lightbox.addEventListener('click', function(evento) {
            if (evento.target === lightbox) {
                fecharLightbox();
            }
        });
    }
    /* ===================================================
       4. BARRA DE PROGRESSO DE LEITURA
       =================================================== */
    const barraProgresso = document.getElementById('barra-progresso');

    // Só executa o cálculo se a barra existir na página atual
    if (barraProgresso) {
        window.addEventListener('scroll', function() {
            // Descobre a altura total da página diminuindo o tamanho visível da tela
            const alturaTotal = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            
            // Descobre quantos pixels o usuário já rolou para baixo
            const rolagemAtual = document.documentElement.scrollTop;
            
            // Calcula a porcentagem exata (Regra de 3 básica)
            const porcentagem = (rolagemAtual / alturaTotal) * 100;
            
            // Aplica essa porcentagem na largura (width) da nossa barra amarela
            barraProgresso.style.width = porcentagem + '%';
        });
    }