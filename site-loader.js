// Carregador dinâmico do conteúdo editável (Creative Arts CMS)
(async function () {
    const cacheBuster = '?v=' + Date.now();

    async function loadJSON(path) {
        try {
            const res = await fetch(path + cacheBuster);
            if (!res.ok) return null;
            return await res.json();
        } catch (e) {
            console.warn('Não foi possível carregar ' + path, e);
            return null;
        }
    }

    function setText(id, text) {
        const el = document.getElementById(id);
        if (el && text !== undefined && text !== null) el.textContent = text;
    }

    function setAttr(id, attr, val) {
        const el = document.getElementById(id);
        if (el && val !== undefined && val !== null) el.setAttribute(attr, val);
    }

    const geral = await loadJSON('data/geral.json');
    if (geral) {
        window.__CREATIVE_GERAL__ = geral;
        setAttr('favicon-link', 'href', geral.favicon);
        setAttr('nav-logo', 'src', geral.logo_menu);
        setText('nav-home', geral.menu_home);
        setText('nav-servicos', geral.menu_servicos);
        setText('nav-sobre', geral.menu_sobre);
        setText('nav-contacto', geral.menu_contacto);

        const waFloat = document.getElementById('whatsapp-flutuante');
        if (waFloat) {
            waFloat.textContent = geral.whatsapp_texto_flutuante || 'WhatsApp';
            waFloat.href = `https://wa.me/${geral.whatsapp_numero}?text=${encodeURIComponent(geral.whatsapp_mensagem_padrao || '')}`;
        }

        setText('footer-copyright', geral.copyright);
        const footerEmail = document.getElementById('footer-email');
        if (footerEmail) {
            footerEmail.textContent = geral.email;
            footerEmail.href = 'mailto:' + geral.email;
        }
        setText('footer-telefone', ' | ' + geral.telefone_exibicao);

        setAttr('link-instagram', 'href', geral.instagram_url);
        setAttr('img-instagram', 'src', geral.instagram_icone);
        setAttr('link-tiktok', 'href', geral.tiktok_url);
        setAttr('img-tiktok', 'src', geral.tiktok_icone);
        setAttr('link-facebook', 'href', geral.facebook_url);
        setAttr('img-facebook', 'src', geral.facebook_icone);
        setAttr('footer-logo', 'src', geral.logo_rodape);
    }

    const page = document.body.getAttribute('data-page');

    if (page === 'home') {
        const home = await loadJSON('data/home.json');
        if (!home) return;
        document.title = home.meta_title;
        setAttr('home-capa-img', 'src', home.capa_imagem);
        const h1 = document.getElementById('home-capa-titulo');
        if (h1) h1.innerHTML = `${home.capa_titulo} <span>${home.capa_subtitulo}</span>`;
        setText('home-capa-desc', home.capa_descricao);
        setText('home-capa-btn1', home.capa_botao1_texto);
        setAttr('home-capa-btn1', 'href', home.capa_botao1_link);
        setText('home-capa-btn2', home.capa_botao2_texto);
        setAttr('home-capa-btn2', 'href', home.capa_botao2_link);

        setText('home-portfolio-titulo', home.portfolio_titulo);
        setText('home-portfolio-subtitulo', home.portfolio_subtitulo);
        const galeria = document.getElementById('galeria-fotos');
        if (galeria && Array.isArray(home.portfolio_itens)) {
            galeria.innerHTML = home.portfolio_itens.map(item =>
                `<img src="${item.imagem}" alt="${item.titulo || 'Projeto Creative Arts'}">`
            ).join('');
            galeria.querySelectorAll('img').forEach(img => {
                img.addEventListener('click', () => {
                    const lb = document.getElementById('lightbox');
                    const lbImg = document.getElementById('lightbox-img');
                    if (lb && lbImg) {
                        lbImg.src = img.src;
                        lb.classList.add('aberto');
                    }
                });
            });
        }

        setText('home-stats-titulo', home.estatisticas_titulo);
        const statsGrid = document.getElementById('home-stats-numeros');
        if (statsGrid && Array.isArray(home.estatisticas_itens)) {
            statsGrid.innerHTML = home.estatisticas_itens.map(st =>
                `<div><h3>${st.numero}</h3><p>${st.legenda}</p></div>`
            ).join('');
        }

        setText('home-dep-titulo', home.depoimentos_titulo);
        setText('home-dep-subtitulo', home.depoimentos_subtitulo);
        const depGrid = document.getElementById('home-depoimentos-lista');
        if (depGrid && Array.isArray(home.depoimentos_itens)) {
            depGrid.innerHTML = home.depoimentos_itens.map(dep => `
                <div class="cliente">
                    <img src="${dep.foto}" alt="${dep.nome}">
                    <p>"${dep.texto}"</p>
                    <span>${dep.nome}</span>
                    <p class="estrelas">${dep.estrelas || '★★★★★'}</p>
                </div>
            `).join('');
        }

        setText('home-faq-titulo', home.faq_titulo);
        setText('home-faq-subtitulo', home.faq_subtitulo);
        const faqContainer = document.getElementById('home-faq-lista');
        if (faqContainer && Array.isArray(home.faq_itens)) {
            faqContainer.innerHTML = home.faq_itens.map(f => `
                <details class="pergunta"${f.aberto ? ' open' : ''}>
                    <summary>${f.pergunta}</summary>
                    <p>${f.resposta}</p>
                </details>
            `).join('');
        }
    }

    if (page === 'servicos') {
        const srv = await loadJSON('data/servicos.json');
        if (!srv) return;
        document.title = srv.meta_title;
        setAttr('srv-capa-img', 'src', srv.capa_imagem);
        const h1 = document.getElementById('srv-capa-titulo');
        if (h1) h1.innerHTML = `${srv.capa_titulo} <span>${srv.capa_subtitulo}</span>`;
        setText('srv-capa-desc', srv.capa_descricao);
        setText('srv-capa-btn', srv.capa_botao_texto);
        setText('srv-secao-titulo', srv.secao_titulo);
        setText('srv-secao-subtitulo', srv.secao_subtitulo);

        const lista = document.getElementById('srv-lista');
        if (lista && Array.isArray(srv.lista_servicos)) {
            lista.innerHTML = srv.lista_servicos.map(item => `
                <div class="caixa-servicos">
                    <img src="${item.imagem}" alt="${item.titulo}">
                    <h3>${item.titulo}</h3>
                    <p>${item.descricao}</p>
                </div>
            `).join('');
        }

        const btnWa = document.getElementById('srv-btn-whatsapp');
        if (btnWa) {
            btnWa.textContent = srv.botao_whatsapp_texto;
            const num = (geral && geral.whatsapp_numero) || '2385997628';
            btnWa.href = `https://wa.me/${num}?text=${encodeURIComponent(srv.botao_whatsapp_mensagem || '')}`;
        }
    }

    if (page === 'sobrenos') {
        const sb = await loadJSON('data/sobrenos.json');
        if (!sb) return;
        document.title = sb.meta_title;
        setAttr('sb-capa-img', 'src', sb.capa_imagem);
        const h1 = document.getElementById('sb-capa-titulo');
        if (h1) h1.innerHTML = `${sb.capa_titulo} <span>${sb.capa_subtitulo}</span>`;
        setText('sb-capa-desc', sb.capa_descricao);
        setText('sb-capa-btn', sb.capa_botao_texto);

        setAttr('sb-quem-img', 'src', sb.quem_somos_imagem);
        setText('sb-quem-titulo', sb.quem_somos_titulo);
        setText('sb-quem-p1', sb.quem_somos_paragrafo1);
        setText('sb-quem-p2', sb.quem_somos_paragrafo2);

        setAttr('sb-cont-img', 'src', sb.contactos_imagem);
        setText('sb-cont-titulo', sb.contactos_titulo);
        if (geral) {
            const emailLink = document.getElementById('sb-cont-email');
            if (emailLink) {
                emailLink.textContent = geral.email;
                emailLink.href = 'mailto:' + geral.email;
            }
            setText('sb-cont-tel', ' ' + geral.telefone_exibicao);
        }
        setText('sb-cont-texto', sb.contactos_texto_final);
        setText('sb-cont-btn', sb.contactos_botao_texto);
    }

    if (page === 'contacto') {
        const ct = await loadJSON('data/contacto.json');
        if (!ct) return;
        document.title = ct.meta_title;
        if (geral) setAttr('ct-form-logo', 'src', geral.logo_formulario);
        setText('ct-titulo', ct.titulo);
        setText('ct-subtitulo', ct.subtitulo);
        setText('ct-label-nome', ct.label_nome);
        setAttr('nome', 'placeholder', ct.placeholder_nome);
        setText('ct-label-email', ct.label_email);
        setAttr('email', 'placeholder', ct.placeholder_email);
        setText('ct-label-telefone', ct.label_telefone);
        setAttr('telefone', 'placeholder', ct.placeholder_telefone);
        setText('ct-label-servico', ct.label_servico);

        const sel = document.getElementById('servico');
        if (sel && Array.isArray(ct.opcoes_servicos)) {
            sel.innerHTML = `<option value="" selected disabled>${ct.placeholder_servico || 'Selecione um serviço'}</option>` +
                ct.opcoes_servicos.map(op => `<option value="${op}">${op}</option>`).join('');
        }

        setText('ct-label-mensagem', ct.label_mensagem);
        setAttr('mensagem', 'placeholder', ct.placeholder_mensagem);
        setText('ct-btn-enviar', ct.texto_botao);
        setText('ct-nota-rodape', ct.nota_rodape);
    }
})();
