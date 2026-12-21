/* Clínica Pele e Olhos · comportamento do site
   Ordem: 1 monta a página a partir do data.js · 2 carregamento + vinheta · 3 abertura · 4 rolagem
          5 mouse · 6 trilhos que se arrastam · 7 detalhe do cuidado (#id) · 8 agendamento pelo WhatsApp.
   Sem GSAP (rede fora) ou com movimento reduzido, tudo aparece parado e funciona igual. */
(function () {
  'use strict';

  const D = window.PO;
  const doc = document, html = doc.documentElement;
  const $ = (s, c) => (c || doc).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || doc).querySelectorAll(s));
  const G = window.gsap, ST = window.ScrollTrigger;
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const anima = !!(G && ST) && !reduz;
  const tituloBase = doc.title;
  let lenis = null;
  if (G && ST) { G.registerPlugin(ST); ST.config({ ignoreMobileResize: true }); }
  if (anima) html.classList.add('anima');

  /* ---------------------------------------------------------
     utilidades
     --------------------------------------------------------- */
  const dois = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const SETA = '<svg class="seta" aria-hidden="true"><use href="#i-seta"/></svg>';
  // o olho que abre no hover: desenhado em cada cartão para a pálpebra poder se mexer
  const OLHO = '<svg class="olhinho" viewBox="0 0 30 18" aria-hidden="true"><path d="M2 9c3.6 5 7.8 7.2 13 7.2S24.4 14 28 9"/><path class="p-cima" d="M2 9c3.6-5 7.8-7.2 13-7.2S24.4 4 28 9"/><circle class="p-iris" cx="15" cy="9" r="3.6"/></svg>';
  const wa = msg => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(msg)}`;
  const msgServico = nome => D.mensagem.replace('{servico}', nome.charAt(0).toLowerCase() + nome.slice(1));

  function ligarPh(raiz) {
    $$('.ph', raiz).forEach(p => {
      if (p.dataset.ligado) return;
      p.dataset.ligado = '1';
      $$('img', p).forEach(img => {
        const ok = () => p.classList.add('ok');
        if (img.complete && img.currentSrc && img.naturalWidth) ok();
        else img.addEventListener('load', ok, { once: true });
      });
    });
  }

  // divide um texto em palavras sem perder o <em>
  function dividir(el) {
    const saida = [], frag = doc.createDocumentFragment();
    (function anda(no, alvo) {
      Array.prototype.slice.call(no.childNodes).forEach(f => {
        if (f.nodeType === 3) {
          f.textContent.split(/(\s+)/).forEach(tok => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { alvo.appendChild(doc.createTextNode(' ')); return; }
            const p = doc.createElement('span'); p.className = 'pal';
            const s = doc.createElement('span'); s.className = 'pi'; s.textContent = tok; p.appendChild(s); saida.push(s);
            alvo.appendChild(p);
          });
        } else if (f.nodeType === 1) {
          const c = f.cloneNode(false); alvo.appendChild(c); anda(f, c);
        }
      });
    })(el, frag);
    el.textContent = '';
    el.appendChild(frag);
    return saida;
  }

  function ir(alvo) {
    if (!alvo) return;
    const topo = parseFloat(getComputedStyle(html).getPropertyValue('--h-head')) || 64;
    // no celular, "Agendar" cai direto no cartão do agendamento
    if (alvo.id === 'agendar' && window.innerWidth <= 900) {
      const y = $('#ag').getBoundingClientRect().top + window.scrollY - topo - 12;
      if (lenis) lenis.scrollTo(y, { duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4) });
      else window.scrollTo({ top: y, behavior: reduz ? 'auto' : 'smooth' });
      return;
    }
    const off = alvo.id === 'inicio' ? 0 : -(alvo.id === 'onde' ? topo + 24 : 0);
    if (lenis) lenis.scrollTo(alvo, { offset: off, duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4) });
    else window.scrollTo({ top: alvo.getBoundingClientRect().top + window.scrollY + off, behavior: reduz ? 'auto' : 'smooth' });
  }
  function travar(sim) {
    html.classList.toggle('trava', sim);
    if (lenis) sim ? lenis.stop() : lenis.start();
  }

  /* ---------------------------------------------------------
     1. monta os cuidados, os sinais e a régua a partir do data.js
     --------------------------------------------------------- */
  const capDe = id => D.capitulos.find(c => c.id === id);
  const porId = id => D.servicos.find(s => s.id === id);
  const doCap = cap => D.servicos.filter(s => s.cap === cap);

  $('#linhas-pele').innerHTML = doCap('pele').map((s, i) => `
    <li><a class="linha" href="#${s.id}" data-id="${s.id}">
      <span class="linha-n">${dois(i + 1)}</span>
      <span><span class="linha-nome">${s.nome}</span><span class="linha-curto">${s.curto}</span></span>
      ${s.equipamentos ? `<span class="linha-eq">${s.equipamentos.map(e => `<span>${e}</span>`).join('')}</span>` : '<span class="linha-eq" aria-hidden="true"></span>'}
      ${OLHO}
    </a></li>`).join('');

  $('#arcos-olhos').innerHTML = doCap('olhos').map((s, i) => `
    <a class="arco-c" href="#${s.id}" data-id="${s.id}">
      <span class="arco-n" aria-hidden="true">${i + 1}</span>
      <span class="arco-nome">${s.nome}</span>
      <span class="arco-curto">${s.curto}</span>
      ${OLHO}
    </a>`).join('');

  $('#sinais').innerHTML = D.sinais.map(s => `
    <article class="sinal"><span class="sinal-n">${s.n}.</span><h4>${s.titulo}</h4><p>${s.texto}</p></article>`).join('') + `
    <a class="sinal sinal-fim" href="#agendar" data-escolhe="dermatologia-clinica">
      <span class="sinal-n" aria-hidden="true">pele</span>
      <h4>Algum destes sinais? A consulta é o primeiro passo.</h4>
      <span>Marcar a consulta dermatológica ${SETA}</span>
    </a>`;

  ligarPh(doc);

  /* aberto agora? (horário de Brasília) e a linha de hoje no horário */
  const fmtAgora = new Intl.DateTimeFormat('pt-BR', { timeZone: D.fuso, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const DIAS_CURTOS = { 'dom.': 0, 'seg.': 1, 'ter.': 2, 'qua.': 3, 'qui.': 4, 'sex.': 5, 'sáb.': 6 };
  const NOMES_DIA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const minutos = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  function agora() {
    const p = {}; fmtAgora.formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
    const ds = DIAS_CURTOS[String(p.weekday).toLowerCase()];
    return { dia: ds === undefined ? new Date().getDay() : ds, min: (+p.hour % 24) * 60 + (+p.minute) };
  }
  function pintaHoje() {
    const n = agora(), h = D.horas[n.dia], el = $('#hoje');
    let t, sub, aberto = false;
    if (h && n.min >= minutos(h[0]) && n.min < minutos(h[1])) { aberto = true; t = 'Aberto agora'; sub = `até as ${h[1].slice(0, 2)}h, horário de Brasília`; }
    else {
      let d = n.dia, k = 0;
      for (; k < 8; k++, d = (d + 1) % 7) { const hh = D.horas[d]; if (hh && (k > 0 || n.min < minutos(hh[0]))) break; }
      const hh = D.horas[d];
      t = 'Fechado agora';
      sub = hh ? `abre ${k === 0 ? 'hoje' : k === 1 ? 'amanhã' : NOMES_DIA[d]} às ${hh[0].slice(0, 2)}h` : 'de segunda a sexta';
    }
    el.classList.toggle('fechado', !aberto);
    $('#hoje-tit').textContent = t;
    $('#hoje-sub').textContent = sub;
    // o campo visual: o ponteiro marca a hora de agora no mostrador de 24 h, e a semana marca o dia
    const pont = $('#ponteiro');
    if (pont) pont.style.transform = `rotate(${(n.min / 1440) * 360}deg)`;
    $('#campo-tit').textContent = t;
    $('#campo-sub').textContent = aberto ? `até as ${h[1].slice(0, 2)}h` : sub;
    $$('#semana li').forEach(li => li.classList.toggle('hoje', +li.dataset.dia === n.dia));
  }
  pintaHoje();
  setInterval(pintaHoje, 60000);

  /* ---------------------------------------------------------
     rolagem suave (Lenis) e topo
     --------------------------------------------------------- */
  if (window.Lenis && !reduz) {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    if (G && ST) {
      lenis.on('scroll', ST.update);
      G.ticker.add(t => lenis.raf(t * 1000));
      G.ticker.lagSmoothing(0);
    } else {
      (function quadro(t) { lenis.raf(t); requestAnimationFrame(quadro); })(0);
    }
  }

  const topo = $('#topo');
  function aoRolar() { topo.classList.toggle('rolou', (window.scrollY || 0) > 40); }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  // efeitos de fundo só rodam com a seção na tela
  const comFx = $$('.ab, .cap, .e');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('fx-on', e.isIntersecting)), { rootMargin: '80px' });
    comFx.forEach(s => io.observe(s));
    // o menu marca a seção em que se está
    const links = $$('#menu a');
    const ioSec = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.dataset.secao;
      links.forEach(a => a.classList.toggle('on', a.dataset.secao === id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('[data-secao]').filter(s => s.tagName === 'SECTION').forEach(s => ioSec.observe(s));
  } else comFx.forEach(s => s.classList.add('fx-on'));

  /* ---------------------------------------------------------
     menu de tela cheia (celular) e links internos
     --------------------------------------------------------- */
  const hamb = $('#hamb'), mob = $('#mob');
  mob.inert = true;
  function menu(abre) {
    mob.classList.toggle('on', abre);
    mob.inert = !abre;
    mob.setAttribute('aria-hidden', String(!abre));
    hamb.setAttribute('aria-expanded', String(abre));
    hamb.setAttribute('aria-label', abre ? 'Fechar o menu' : 'Abrir o menu');
    topo.classList.toggle('menu-on', abre);
    travar(abre);
    if (abre) setTimeout(() => { const a = $('nav a', mob); if (a) a.focus({ preventScroll: true }); }, 80);
  }
  hamb.addEventListener('click', () => menu(!mob.classList.contains('on')));

  doc.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[data-ir], a[data-escolhe]');
    if (!a) return;
    const alvo = $(a.getAttribute('href'));
    if (!alvo) return;
    e.preventDefault();
    if (a.dataset.escolhe) escolherServico(porId(a.dataset.escolhe));
    if (mob.classList.contains('on')) menu(false);
    ir(alvo);
  });

  // claro ou escuro: a escolha fica neste aparelho
  const btModo = $('#modo'), metaCor = $('meta[name="theme-color"]');
  function pintaModo() {
    const escuro = html.getAttribute('data-modo') === 'escuro';
    btModo.setAttribute('aria-label', escuro ? 'Mudar para a versão clara' : 'Mudar para a versão escura');
    if (metaCor) metaCor.setAttribute('content', escuro ? '#241217' : '#F7EFEA');
  }
  btModo.addEventListener('click', () => {
    const novo = html.getAttribute('data-modo') === 'escuro' ? 'claro' : 'escuro';
    const aplica = () => { html.setAttribute('data-modo', novo); pintaModo(); if (ST) ST.refresh(); };
    try { localStorage.setItem('po-tema', novo); } catch (err) { /* sem armazenamento: vale só nesta visita */ }
    if (!doc.startViewTransition || reduz) { aplica(); return; }
    // a versão nova se abre como um olho, do meio da tela para fora
    doc.startViewTransition(aplica).ready.then(() => {
      html.animate({ clipPath: ['ellipse(160% 0% at 50% 50%)', 'ellipse(160% 160% at 50% 50%)'] },
        { duration: 720, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(() => {});
  });
  pintaModo();

  /* ---------------------------------------------------------
     3. abertura (toca depois da vinheta)
     --------------------------------------------------------- */
  let tlAb = null;
  if (anima) {
    tlAb = G.timeline({ paused: true, defaults: { ease: 'power4.out' } })
      .fromTo('.topo', { yPercent: -100 }, { yPercent: 0, duration: 0.7 }, 0)
      .fromTo('.ab-contorno path:not(.ab-guia)', { opacity: 0 }, { opacity: 1, duration: 0.9, stagger: 0.06, ease: 'power2.out' }, 0)
      .fromTo('.ab-esclera', { scaleY: 0.08 }, { scaleY: 1, duration: 0.9, ease: 'power3.inOut' }, 0)
      .fromTo('.ab-iris .olho-iris', { scale: 0.6, opacity: 0.01 }, { scale: 1, opacity: 1, duration: 1, ease: 'power3.out', immediateRender: false }, 0.05)
      .fromTo('.ab-logo', { opacity: 0.01, y: -16 }, { opacity: 1, y: 0, duration: 1 }, 0.1)
      .set('.ab-logo .brilho', { opacity: 1 }, 0.35)
      .fromTo('.ab-logo .brilho-faixa', { xPercent: 0 }, { xPercent: 520, duration: 1.5, ease: 'power2.inOut' }, 0.35)
      .set('.ab-logo .brilho', { opacity: 0 })
      .fromTo('.ab-etq', { opacity: 0.01, y: -10 }, { opacity: 1, y: 0, duration: 0.9 }, 0.2)
      .fromTo('.porta-pele', { opacity: 0.01, x: 40 }, { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out', clearProps: 'transform' }, 0.3)
      .fromTo('.porta-olhos', { opacity: 0.01, x: -40 }, { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out', clearProps: 'transform' }, 0.3)
      .fromTo('.hoje', { opacity: 0.01, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, 0.45)
      .fromTo('.ab-tit .lin-in', { yPercent: 110 }, { yPercent: 0, duration: 1.05 }, 0.4)
      .fromTo('.ab-p', { opacity: 0.01, y: 20 }, { opacity: 1, y: 0, duration: 1 }, 0.6);
  }

  // a íris da abertura entra sozinha quando não há vinheta (ou quando ela é pulada)
  function irisEntra() {
    if (anima) G.fromTo('.ab-iris .olho-iris', { scale: 0.6, opacity: 0.01 }, { scale: 1, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.05 });
  }

  /* ---------------------------------------------------------
     2. a vinheta é o olho, uma vez por sessão: as pálpebras fechadas com o logo acordam, a íris se forma
     na fresta e o olho se abre sobre o site; a íris da vinheta pousa na íris da abertura.
     Toda espera tem prazo, e um vigia abre o olho de vez, como o toque.
     --------------------------------------------------------- */
  function vinheta() {
    const ld = $('#loader');
    if (!ld) return Promise.resolve();
    const tocaAb = comIris => { if (tlAb) tlAb.play(); if (comIris !== false) irisEntra(); };
    if (!G) { ld.remove(); return Promise.resolve(); }
    // ?sem-vinheta no endereço pula a vinheta (usado para medir a página)
    if (/[?&]sem-vinheta\b/.test(location.search)) { ld.remove(); tocaAb(); return Promise.resolve(); }
    let jaViu = false;
    try { jaViu = sessionStorage.getItem('po-vinheta') === '1'; sessionStorage.setItem('po-vinheta', '1'); } catch (e) { /* sem armazenamento: toca toda vez */ }
    if (jaViu) { ld.remove(); tocaAb(); return Promise.resolve(); }

    // "pronto" é: fontes, o logo decodificado e dois quadros calmos; com prazo
    const logo = new Image(); logo.src = 'assets/marca/logo-1254.webp';
    const decod = img => img.decode ? img.decode().catch(() => {}) : new Promise(r => { img.onload = img.onerror = r; });
    const quadros = () => new Promise(r => {
      let ant = performance.now(), bons = 0;
      (function q(t) { bons = t - ant < 50 ? bons + 1 : 0; ant = t; if (bons >= 2) r(); else requestAnimationFrame(q); })(ant);
    });
    const cel = window.innerWidth <= 900;
    const deitada = window.matchMedia('(min-aspect-ratio: 5/4)').matches;
    // orçamento: até 2,5 s no computador e 2 s no celular
    const T = cel ? { prazo: 450, vigia: 1800, abre: 0.42 } : { prazo: 500, vigia: 2100, abre: 0.5 };
    const fresta = deitada ? 23 : 20;     // o quanto a cena do CSS abriu cada pálpebra (% da altura dela)
    const pronto = Promise.race([Promise.all([doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve(), decod(logo), quadros()]), new Promise(r => setTimeout(r, T.prazo))]);

    if (reduz) {
      return pronto.then(() => new Promise(r => {
        ld.style.transition = 'opacity .5s';
        ld.style.opacity = '0';
        setTimeout(() => { ld.remove(); r(); }, 520);
      }));
    }

    travar(true);
    let acabou = false, resolver = null, tlAbre = null;
    const fimP = new Promise(r => { resolver = r; });
    // a primeira cena (o olho acorda, a fresta abre, a íris se forma) é CSS e já está rodando desde a primeira pintura;
    // aqui só se espera ela acabar (ou se confere que já acabou)
    const cenaP = new Promise(r => {
      // só as animações que terminam (a íris gira sem fim e fica de fora)
      const anims = (ld.getAnimations ? ld.getAnimations({ subtree: true }) : []).filter(a => a.effect && isFinite(a.effect.getComputedTiming().endTime));
      if (!anims.length) { setTimeout(r, 900); return; }
      Promise.all(anims.map(a => a.finished.catch(() => {}))).then(r);
      setTimeout(r, 1200);
    });
    // congela o fim da cena do CSS em estilo inline, para o GSAP seguir dali sem salto
    function congela() {
      G.set('.ld-cima', { y: 0, yPercent: -fresta });
      G.set('.ld-baixo', { y: 0, yPercent: fresta });
      G.set('.ld-iris', { scale: 1 });
      G.set('.ld-iris .olho-pupila', { scale: 0.9 });
      G.set('.ld-fechado', { opacity: 0 });
      G.set('.loader .palp-linha', { opacity: 1 });
      ld.classList.add('abrindo');
    }

    // o olho se abre: as pálpebras saem, o branco do olho some, e a íris voa até a íris da abertura
    function abre() {
      if (acabou) return;
      congela();
      const alvo = $('.ab-iris').getBoundingClientRect(), orig = $('.ld-iris').getBoundingClientRect();
      const dx = (alvo.left + alvo.width / 2) - (orig.left + orig.width / 2);
      const dy = (alvo.top + alvo.height / 2) - (orig.top + orig.height / 2);
      const k = orig.width ? alvo.width / orig.width : 1;
      G.set('.ab-iris .olho-iris', { opacity: 0 });
      tocaAb(false);
      tlAbre = G.timeline({ defaults: { ease: 'power3.inOut' } })
        .to('.ld-entrar, .ld-sub', { opacity: 0, duration: 0.2 }, 0)
        .to('.ld-cima', { yPercent: -102, duration: T.abre }, 0)
        .to('.ld-baixo', { yPercent: 102, duration: T.abre }, 0)
        .to('.ld-olho', { scale: 1.25, opacity: 0, duration: T.abre * 0.7, ease: 'power2.in' }, 0.04)
        .to('.ld-iris', { x: dx, y: dy, scale: k, duration: T.abre + 0.08 }, 0.02)
        .to('.ld-iris .olho-pupila', { scale: 1, duration: T.abre }, 0.02)
        .add(() => { G.set('.ab-iris .olho-iris', { opacity: 1, scale: 1 }); })
        .add(sair);
    }
    function sair() {
      if (acabou) return;
      acabou = true;
      ld.remove();
      resolver();
    }
    // um toque em qualquer lugar, "Entrar", Enter, espaço ou Esc: o olho abre de vez
    function pular() {
      if (acabou) return;
      acabou = true;
      if (tlAbre) tlAbre.kill(); else congela();
      doc.removeEventListener('keydown', tecla, true);
      G.set('.ab-iris .olho-iris', { opacity: 1 });
      if (!tlAbre) tocaAb(); else if (tlAb && tlAb.progress() === 0) tlAb.play();
      G.timeline({ onComplete: () => { ld.remove(); resolver(); } })
        .to('.ld-cima', { yPercent: -102, duration: 0.32, ease: 'power2.in' }, 0)
        .to('.ld-baixo', { yPercent: 102, duration: 0.32, ease: 'power2.in' }, 0)
        .to(ld, { opacity: 0, duration: 0.3 }, 0.05);
    }
    function tecla(e) { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); pular(); } }
    ld.addEventListener('click', pular);
    doc.addEventListener('keydown', tecla, true);
    Promise.all([pronto, cenaP]).then(() => { doc.removeEventListener('keydown', tecla, true); abre(); });
    setTimeout(pular, T.vigia);         // vigia: a vinheta nunca segura a página
    return fimP.then(() => travar(false));
  }

  /* ---------------------------------------------------------
     4. animações guiadas pela rolagem: cada seção com a sua entrada
     --------------------------------------------------------- */
  function rolagens() {
    const mm = G.matchMedia();

    // abertura: ao sair, o texto sobe e as portas descem devagar
    mm.add('(min-width: 901px)', () => {
      G.timeline({ scrollTrigger: { trigger: '.ab', start: 'top top', end: 'bottom top', scrub: true } })
        .to('.ab-olho', { scaleY: 0.5, opacity: 0.25, ease: 'none' }, 0)
        .to('.ab-topo, .hoje, .ab-tit, .ab-p', { yPercent: -14, opacity: 0.2, ease: 'none' }, 0);
    });

    // títulos: as palavras sobem de dentro de uma máscara
    $$('.rv').forEach(el => {
      const p = dividir(el);
      G.set(p, { yPercent: 118 });
      ST.create({ trigger: el, start: 'top bottom', once: true, onEnter: () => G.to(p, { yPercent: 0, duration: 0.95, ease: 'power4.out', stagger: 0.04, delay: 0.1 }) });
    });
    G.set('.rv-b', { opacity: 0, y: 26 });
    ST.batch('.rv-b', { start: 'top bottom', once: true, onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.09, delay: 0.15 }) });

    // a palavra grande de cada especialidade sobe de dentro da linha
    $$('.cap-palavra > span').forEach(s => {
      G.fromTo(s, { yPercent: 104 }, { yPercent: 0, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: s.parentNode, start: 'top bottom', once: true } });
    });

    // Pele: a cortina de areia sobe e mostra a sala; as linhas entram uma a uma
    G.to('.cap-pele .cortina', { yPercent: -101, duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: '.cap-pele .arco', start: 'top 88%', once: true } });
    G.fromTo('.cap-pele .arco .ph', { scale: 1.06 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cap-pele .arco', start: 'top bottom', end: 'bottom top', scrub: true } });
    G.set('.linha', { opacity: 0, y: 40 });
    ST.batch('.linha', { start: 'top bottom', once: true, onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, clearProps: 'transform' }) });
    G.set('.sinal', { opacity: 0, y: 50 });
    ST.batch('.sinal', { start: 'top bottom', once: true, onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' }) });

    // o "&": a tabela entra em foco linha a linha, e o & gira devagar com a rolagem
    G.fromTo('.t-lin', { opacity: 0.12, scale: 1.06 }, { opacity: 1, scale: 1, stagger: 0.25, ease: 'none', transformOrigin: '0% 50%', scrollTrigger: { trigger: '.tabela', start: 'top 85%', end: 'bottom 45%', scrub: true } });
    G.fromTo('.e-amp', { rotation: -10, yPercent: 8 }, { rotation: 8, yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.e', start: 'top bottom', end: 'bottom top', scrub: true } });
    G.fromTo('.e-ass', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.e-ass', start: 'top bottom', once: true } });

    // Olhos: o olho se abre ao chegar; a pupila fecha com a luz da rolagem
    G.fromTo('.olho-in', { scaleY: 0.04 }, { scaleY: 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: '.olho', start: 'top 85%', once: true } });
    G.fromTo('.olho-pupila', { scale: 1.35 }, { scale: 0.72, ease: 'none', scrollTrigger: { trigger: '.olho', start: 'top bottom', end: 'bottom top', scrub: true } });
    G.fromTo('.medico', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.medico', start: 'top bottom', once: true } });
    G.set('.arco-c', { opacity: 0, y: 60 });
    ST.batch('.arco-c', { start: 'top bottom', once: true, onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 1, ease: 'back.out(1.3)', stagger: 0.09, clearProps: 'transform' }) });

    // a clínica: as fotos sobem em sequência
    G.set('.foto', { opacity: 0, y: 46 });
    ST.batch('.foto', { start: 'top bottom', once: true, onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1, clearProps: 'transform' }) });

    // agendar: o horário entra linha a linha, o cartão sobe
    G.fromTo('.horas li', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.horas', start: 'top bottom', once: true } });
    G.fromTo('.ag', { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.ag', start: 'top bottom', once: true } });
    G.fromTo('.rod-logo', { yPercent: 30, opacity: 0.3 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.rod', start: 'top bottom', end: 'top 40%', scrub: true } });

    window.addEventListener('load', () => ST.refresh());
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(() => ST.refresh());
  }

  /* ---------------------------------------------------------
     5. botões magnéticos e portas que seguem o mouse (só mouse)
     --------------------------------------------------------- */
  function mouse() {
    $$('[data-ima]').forEach(b => {
      const x = G.quickTo(b, 'x', { duration: 0.5, ease: 'power3' });
      const y = G.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.24);
        y((e.clientY - r.top - r.height / 2) * 0.34);
      });
      b.addEventListener('mouseleave', () => { x(0); y(0); });
    });
    // a íris da abertura segue o cursor, sem sair da amêndoa
    const ix = G.quickTo('.ab-iris .olho-iris', 'x', { duration: 0.7, ease: 'power3' });
    const iy = G.quickTo('.ab-iris .olho-iris', 'y', { duration: 0.7, ease: 'power3' });
    const olho = $('#ab-olho');
    $('.ab').addEventListener('mousemove', e => {
      const r = olho.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / r.height));
      ix(nx * r.width * 0.06); iy(ny * r.height * 0.1);
    });
    $('.ab').addEventListener('mouseleave', () => { ix(0); iy(0); });
  }

  /* ---------------------------------------------------------
     6. trilhos que se arrastam (os 5 sinais e as fotos da clínica)
     O toque usa a rolagem nativa; o mouse arrasta; as setas e o teclado andam um cartão.
     --------------------------------------------------------- */
  $$('.trilho').forEach(t => {
    let ini = null, moveu = false;
    t.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      ini = { x: e.clientX, s: t.scrollLeft }; moveu = false;
    });
    window.addEventListener('pointermove', e => {
      if (!ini) return;
      const dx = e.clientX - ini.x;
      if (!moveu && Math.abs(dx) > 6) { moveu = true; t.classList.add('arrastando'); }
      if (moveu) t.scrollLeft = ini.s - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!ini) return;
      ini = null;
      if (moveu) {
        t.classList.remove('arrastando');
        // depois de arrastar, um clique não abre o link sob o cursor
        t.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
        setTimeout(() => { moveu = false; }, 0);
      }
    });
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); anda(t, e.key === 'ArrowRight' ? 1 : -1); }
    });
  });
  function anda(t, passo) {
    const c = t.firstElementChild;
    const larg = c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || 16) : 300;
    t.scrollBy({ left: passo * larg, behavior: reduz ? 'auto' : 'smooth' });
  }
  $$('[data-rolar]').forEach(b => b.addEventListener('click', () => anda($('#' + b.dataset.rolar), +b.dataset.passo)));

  /* ---------------------------------------------------------
     7. detalhe do cuidado (endereço #id-do-cuidado)
     --------------------------------------------------------- */
  const det = $('#det');
  const fundoDoSite = [$('#conteudo'), topo, $('.rod')];
  let aberto = null, empurrou = false, ultimoFoco = null, detTl = null, aoFechar = null;

  $('#regua').innerHTML = D.capitulos.map(c => `<small class="grupo-${c.id}" aria-hidden="true">${c.palavra}</small>` +
    doCap(c.id).map(s => `<button type="button" class="ponto" data-ponto="${s.id}" aria-label="Ir para: ${esc(s.nome)}"></button>`).join('')).join('');

  function montaDetalhe(it) {
    const cap = capDe(it.cap), daCap = doCap(it.cap), i = daCap.indexOf(it);
    det.dataset.cap = it.cap;
    $('#det-palavra').textContent = cap.palavra;
    $('#det-ic').setAttribute('href', it.cap === 'olhos' ? '#i-iris' : '#i-fio');
    $('#det-cont').textContent = `${i + 1} de ${daCap.length} · ${cap.area}`;
    $('#det-sec').textContent = `${cap.nome} · ${cap.area}`;
    const nome = $('#det-nome');
    nome.setAttribute('aria-label', it.nome);
    nome.innerHTML = '<span aria-hidden="true"></span>';
    nome.firstChild.textContent = it.nome;
    const pals = dividir(nome.firstChild);
    $('#det-texto').textContent = it.texto;
    $('#det-pontos').innerHTML = (it.pontos || []).map(p => `<li>${esc(p)}</li>`).join('');
    $('#det-wa').href = wa(msgServico(it.nome));
    $('#det-wa-txt').textContent = `Pedir horário: ${it.nome}`;
    $$('.ponto').forEach(f => f.setAttribute('aria-current', f.dataset.ponto === it.id ? 'true' : 'false'));
    doc.title = `${it.nome} | ${D.marca}`;
    return pals;
  }

  const conteudoDet = '#det-sec, #det-texto, #det-pontos li, .det-acoes, .det-palavra, .det-ic, .det-cont';
  // as pálpebras começam fora da tela (o CSS já as tira; aqui o GSAP passa a guardar a posição em %)
  if (G) { G.set('.det-cima', { y: 0, yPercent: -102 }); G.set('.det-baixo', { y: 0, yPercent: 102 }); }
  function abrir(it) {
    aberto = it;
    ultimoFoco = doc.activeElement;
    const pals = montaDetalhe(it);
    det.hidden = false;
    travar(true);
    requestAnimationFrame(() => { if (aberto) fundoDoSite.forEach(el => { el.inert = true; }); });
    $('#det-rola').scrollTop = 0;
    if (!anima) {
      G && G.set('#det-fundo, #det-rola, .det-x, .det-nav', { opacity: 1 });
    } else {
      if (detTl) detTl.kill();
      G.set('#det-fundo, #det-rola, .det-x, .det-nav', { opacity: 0 });
      G.set('.det-cima', { yPercent: -102 }); G.set('.det-baixo', { yPercent: 102 });
      G.set(pals, { yPercent: 112 });
      G.set(conteudoDet, { opacity: 0, y: 18 });
      // as pálpebras se fecham sobre o site e se abrem já no cuidado
      detTl = G.timeline({ defaults: { ease: 'power3.inOut' } })
        .to('.det-cima', { yPercent: 0, duration: 0.38 }, 0)
        .to('.det-baixo', { yPercent: 0, duration: 0.38 }, 0)
        .set('#det-fundo, #det-rola', { opacity: 1 })
        .to('.det-cima', { yPercent: -102, duration: 0.55 }, '+=0.04')
        .to('.det-baixo', { yPercent: 102, duration: 0.55 }, '<')
        .to(pals, { yPercent: 0, duration: 0.75, stagger: 0.05, ease: 'power4.out' }, '-=0.3')
        .to(conteudoDet, { opacity: 1, y: 0, duration: 0.55, stagger: 0.045, ease: 'power3.out' }, '<0.1')
        .to('.det-x, .det-nav', { opacity: 1, duration: 0.4, ease: 'power2.out' }, '<0.1');
    }
    setTimeout(() => { if (aberto) $('#det-x').focus({ preventScroll: true }); }, anima ? 700 : 0);
  }

  function trocar(it, sentido) {
    aberto = it;
    if (!anima) { montaDetalhe(it); $('#det-rola').scrollTop = 0; return; }
    if (detTl) detTl.progress(1);
    detTl = G.timeline()
      .to('.det-ficha > *, .det-palavra, .det-ic', { opacity: 0, x: -26 * sentido, duration: 0.22, ease: 'power2.in', stagger: 0.012 })
      .add(() => {
        const pals = montaDetalhe(it);
        $('#det-rola').scrollTop = 0;
        G.set('.det-nome', { opacity: 1, x: 0 });
        G.fromTo(pals, { yPercent: 112 }, { yPercent: 0, duration: 0.7, stagger: 0.045, ease: 'power4.out' });
        G.fromTo('#det-sec, #det-texto, #det-pontos, .det-acoes, .det-palavra, .det-ic', { opacity: 0, x: 26 * sentido }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.04, ease: 'power3.out' });
        G.set('#det-pontos li', { opacity: 1, y: 0 });
      });
  }

  function fechar() {
    if (!aberto) return;
    aberto = null; empurrou = false;
    doc.title = tituloBase;
    const fim = () => {
      det.hidden = true;
      travar(false);
      fundoDoSite.forEach(el => { el.inert = false; });
      if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus({ preventScroll: true });
      if (aoFechar) { const f = aoFechar; aoFechar = null; f(); }
    };
    if (!anima) return fim();
    if (detTl) detTl.kill();
    detTl = G.timeline({ onComplete: fim, defaults: { ease: 'power3.inOut' } })
      .to('.det-x, .det-nav', { opacity: 0, duration: 0.2 }, 0)
      .to('.det-cima', { yPercent: 0, duration: 0.36 }, 0)
      .to('.det-baixo', { yPercent: 0, duration: 0.36 }, 0)
      .set('#det-fundo, #det-rola', { opacity: 0 })
      .to('.det-cima', { yPercent: -102, duration: 0.45 }, '+=0.03')
      .to('.det-baixo', { yPercent: 102, duration: 0.45 }, '<');
  }

  function sincroniza() {
    let id = '';
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { id = ''; }
    const it = porId(id);
    if (it) { if (!aberto) abrir(it); else if (aberto !== it) trocar(it, 1); }
    else if (aberto) fechar();
  }
  function pedirFechar() {
    if (empurrou) history.back();
    else { history.replaceState(null, '', location.pathname + location.search); sincroniza(); }
  }
  function irPara(it, sentido) {
    if (!aberto || it === aberto) return;
    history.replaceState({ det: it.id }, '', '#' + it.id);
    trocar(it, sentido);
  }
  function vizinho(passo) {
    if (!aberto) return;
    const n = D.servicos.length;
    irPara(D.servicos[(D.servicos.indexOf(aberto) + passo + n) % n], passo);
  }

  doc.addEventListener('click', e => {
    const card = e.target.closest && e.target.closest('.linha, .arco-c');
    if (!card) return;
    e.preventDefault();
    history.pushState({ det: card.dataset.id }, '', '#' + card.dataset.id);
    empurrou = true;
    sincroniza();
  });
  window.addEventListener('popstate', sincroniza);
  window.addEventListener('hashchange', sincroniza);

  $('#det-x').addEventListener('click', pedirFechar);
  $('#det-ant').addEventListener('click', () => vizinho(-1));
  $('#det-prox').addEventListener('click', () => vizinho(1));
  $('#regua').addEventListener('click', e => {
    const f = e.target.closest('.ponto');
    if (!f || !aberto) return;
    const it = porId(f.dataset.ponto);
    irPara(it, D.servicos.indexOf(it) > D.servicos.indexOf(aberto) ? 1 : -1);
  });

  doc.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (aberto) pedirFechar();
      else if (mob.classList.contains('on')) { menu(false); hamb.focus(); }
      return;
    }
    if (!aberto) return;
    if (e.key === 'ArrowRight') vizinho(1);
    else if (e.key === 'ArrowLeft') vizinho(-1);
    else if (e.key === 'Tab') {
      const f = $$('a[href], button', det).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && doc.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  // um deslize leva ao próximo cuidado
  (function () {
    let t = null;
    det.addEventListener('touchstart', e => { const p = e.changedTouches[0]; t = { x: p.clientX, y: p.clientY, nav: !!e.target.closest('.det-nav') }; }, { passive: true });
    det.addEventListener('touchend', e => {
      if (!t || t.nav) { t = null; return; }
      const p = e.changedTouches[0], dx = p.clientX - t.x, dy = p.clientY - t.y;
      t = null;
      if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.6) vizinho(dx < 0 ? 1 : -1);
    }, { passive: true });
  })();

  /* ---------------------------------------------------------
     8. agendamento: cuidado → quando → nome → mensagem pronta no WhatsApp
     Nada fica guardado no site: os dados só existem dentro da mensagem.
     --------------------------------------------------------- */
  const ag = { passo: 1, aba: 'pele', serv: null, dia: null, per: null };
  const elAg = $('#ag'), elErro = $('#ag-erro');

  function pintaServico() {
    $('#ag-abas').innerHTML = D.capitulos.map(c => `<button type="button" class="chip${c.id === ag.aba ? ' on' : ''}" data-aba="${c.id}" aria-pressed="${c.id === ag.aba}">${c.area}</button>`).join('');
    $('#ag-opcoes').innerHTML = doCap(ag.aba).map(s => `<button type="button" class="chip${s.id === ag.serv ? ' on' : ''}" data-serv="${s.id}" aria-pressed="${s.id === ag.serv}">${s.nome}</button>`).join('');
  }
  function pintaQuando() {
    const dias = D.dias.map(d => ({ id: d, nome: d })).concat([{ id: 'qualquer', nome: 'Qualquer dia' }]);
    $('#ag-dias').innerHTML = dias.map(d => `<button type="button" class="chip${d.id === ag.dia ? ' on' : ''}" data-dia="${d.id}" aria-pressed="${d.id === ag.dia}">${d.nome}</button>`).join('');
    const pers = D.periodos.concat([{ id: 'qualquer', nome: 'Qualquer horário', faixa: '' }]);
    $('#ag-per').innerHTML = pers.map(p => `<button type="button" class="chip${p.id === ag.per ? ' on' : ''}" data-per="${p.id}" aria-pressed="${p.id === ag.per}">${p.nome}${p.faixa ? `<small>${p.faixa}</small>` : ''}</button>`).join('');
  }
  function mensagem() {
    const s = porId(ag.serv), nome = $('#ag-nome').value.trim();
    const dia = ag.dia === 'qualquer' ? 'qualquer dia da semana' : `${ag.dia.toLowerCase()}-feira`;
    const per = ag.per === 'qualquer' ? 'em qualquer horário' : ag.per === 'manha' ? 'de manhã' : 'à tarde';
    return `${msgServico(s.nome)} Prefiro ${dia}, ${per}. Meu nome é ${nome}.`;
  }
  function mostrar(passo, comFoco) {
    ag.passo = passo;
    elErro.textContent = '';
    $$('.ag-tela', elAg).forEach(t => t.classList.toggle('on', +t.dataset.passo === passo));
    $$('.ag-passos li', elAg).forEach((li, i) => {
      li.classList.toggle('on', i + 1 === passo); li.classList.toggle('feito', i + 1 < passo);
      if (i + 1 === passo) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    $('#ag-segue').hidden = passo === 4;
    $('#ag-volta').style.visibility = passo === 1 ? 'hidden' : 'visible';
    if (passo === 1) pintaServico();
    if (passo === 2) pintaQuando();
    if (passo === 4) { const m = mensagem(); $('#ag-msg').textContent = m; $('#ag-wa').href = wa(m); }
    if (comFoco) { const h = $('.ag-tela.on h4', elAg); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  }
  function validar() {
    if (ag.passo === 1 && !ag.serv) return 'Escolha um cuidado para continuar.';
    if (ag.passo === 2 && !ag.dia) return 'Escolha um dia, ou "Qualquer dia".';
    if (ag.passo === 2 && !ag.per) return 'Escolha um período, ou "Qualquer horário".';
    if (ag.passo === 3 && $('#ag-nome').value.trim().length < 2) return 'Escreva o seu nome.';
    return '';
  }
  function escolherServico(it) {
    if (!it) return;
    ag.aba = it.cap; ag.serv = it.id;
    mostrar(ag.passo === 1 ? 1 : ag.passo, false);
    pintaServico();
  }

  elAg.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button');
    if (!b) return;
    if (b.dataset.aba) { ag.aba = b.dataset.aba; pintaServico(); elErro.textContent = ''; }
    else if (b.dataset.serv) { ag.serv = b.dataset.serv; pintaServico(); elErro.textContent = ''; }
    else if (b.dataset.dia) { ag.dia = b.dataset.dia; pintaQuando(); elErro.textContent = ''; }
    else if (b.dataset.per) { ag.per = b.dataset.per; pintaQuando(); elErro.textContent = ''; }
    else if (b.id === 'ag-volta') mostrar(Math.max(1, ag.passo - 1), true);
    else if (b.id === 'ag-segue') {
      const erro = validar();
      if (erro) { elErro.textContent = erro; return; }
      mostrar(ag.passo + 1, true);
    }
  });
  $('#ag-form').addEventListener('submit', e => e.preventDefault());
  $('#ag-form').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); $('#ag-segue').click(); } });
  $('#wa-direto').href = wa('Olá! Vim pelo site da Clínica Pele e Olhos e gostaria de falar com a clínica.');
  mostrar(1, false);

  /* ---------------------------------------------------------
     início
     --------------------------------------------------------- */
  if (anima) rolagens();
  if (anima && fino) mouse();
  vinheta().then(() => {
    html.classList.add('pronto');
    if (G && ST) ST.refresh();
    sincroniza();
  });
})();
