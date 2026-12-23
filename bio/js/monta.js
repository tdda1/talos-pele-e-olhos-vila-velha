/* Página de links · MONTADOR (igual para todos os clientes)
   Transforma os dados (dados.js ou um rascunho do painel) no HTML da página.
   Um único montador para três usos:
   1) a página, quando há rascunho da demonstração no navegador (main.js);
   2) a pré-visualização do painel;
   3) a publicação: o HTML estático do index.html sai dele, para a página abrir montada,
      funcionar sem JavaScript e ser lida pelos buscadores.
   Também guarda as REGRAS do painel (limites de texto, tamanho mínimo das imagens, links aceitos).
   Blocos: frentes, sobre, cursos, videos, escritorio, servicos, agenda e redes (na ordem da lista "blocos").
   Composições da abertura (atributo data-comp do <html>): anel, tela, tipo e cartao; a régua do retrato depende dela. */
(function (raiz) {
  'use strict';

  /* ---------- regras ---------- */
  var REGRAS = {
    // limite de caracteres de cada campo (o desenho não quebra com textos até este tamanho)
    limites: {
      nome: 40, linha: 90, local: 32, botao: 28, mensagem: 120, numero: 13,
      etiqueta: 30, titulo: 40, frente: 28, casaItem: 44,
      cursoNome: 40, cursoAssunto: 48, videoTitulo: 110, videoOrigem: 24,
      escritorioNome: 30, escritorioComplemento: 20, escritorioTexto: 90,
      rede: 24, endereco: 32, seguidores: 10, chamadaTitulo: 30, chamadaBotao: 24, link: 300,
      servicoNome: 34, servicoTexto: 90, servicoCorpo: 160, agendaRotulo: 24, agendaValor: 28, agendaEndereco: 110, indice: 12,
      sobreAbertura: 120, sobreParagrafo: 260, sobreDestaque: 120, sobreFato: 120, sobreAtendimento: 110
    },
    // quantos itens cabem em cada bloco
    maximo: { frentes: 6, cursos: 8, videos: 6, redes: 6, servicos: 8, agenda: 4, casaLista: 6, sobreParagrafos: 3, sobreFatos: 6 },
    // tamanho mínimo das imagens: o dobro do maior tamanho em que aparecem (tela 2x), já contando o aumento do toque
    imagens: {
      retrato: { largura: 650, altura: 1036, rotulo: 'retrato' },   // composição "anel" (recorte de corpo inteiro ou meio corpo)
      capa: { largura: 290, altura: 387, rotulo: 'capa' },
      mini: { largura: 202, altura: 252, rotulo: 'miniatura' },
      casaFoto: { largura: 940, altura: 940, rotulo: 'foto da casa' },  // quadrada, na largura do texto (até 470 px)
      sobreFoto: { largura: 760, altura: 760, rotulo: 'foto do sobre mim' },
      capaVideo: { largura: 928, altura: 522, rotulo: 'capa do vídeo' }   // 16:9 na largura do texto (até 464 px); a maxresdefault do YouTube tem 1280 × 720  // recorte com fundo transparente, até 380 px de largura
    },
    // o retrato muda de tamanho conforme a composição da abertura: o mínimo é o dobro do maior tamanho em que aparece
    retratoPor: {
      anel: { largura: 650, altura: 1036, rotulo: 'retrato' },      // recorte com fundo transparente, de pé atrás do nome
      tela: { largura: 1040, altura: 1300, rotulo: 'retrato' },     // foto 4:5 na largura da coluna (520 px)
      tipo: { largura: 300, altura: 300, rotulo: 'retrato' },       // círculo pequeno ao lado do nome grande
      cartao: { largura: 440, altura: 550, rotulo: 'retrato' }      // foto 4:5 dentro do cartão central
    },
    tipos: ['Curso online', 'Livro', 'E-book']
  };
  function regraRetrato(comp) { return REGRAS.retratoPor[comp] || REGRAS.retratoPor.anel; }

  // link aceito: https://, caminho do próprio site (../ ou assets/) ou WhatsApp montado pelo painel. Vazio ou "#" não publica
  function linkValido(v) {
    v = String(v || '').trim();
    if (!v || v === '#' || v.charAt(0) === '#') return false;
    if (/^javascript:/i.test(v)) return false;
    return /^https:\/\/[^\s.]+\.[^\s]+$/i.test(v) || /^\.\.\/[^\s]+$/.test(v);
  }

  /* ---------- utilidades ---------- */
  function esc(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // título com a palavra entre asteriscos em itálico, partido em palavras para a revelação por palavra
  function palavras(titulo) {
    var partes = [], i = 0, aberto = false;
    String(titulo || '').split(/\s+/).filter(Boolean).forEach(function (p) {
      var comeca = p.charAt(0) === '*', fecha = p.length > 1 && p.slice(1).indexOf('*') > -1;
      var ital = aberto || comeca;
      if (comeca && !fecha) aberto = true;
      if (aberto && fecha && !comeca) aberto = false;
      var limpa = p.replace(/\*/g, '');
      partes.push('<span class="pal"><span style="--i:' + (i++) + '">' + (ital ? '<em>' + esc(limpa) + '</em>' : esc(limpa)) + '</span></span>');
    });
    return partes.join(' ');
  }
  // palavra muito longa ganha um ponto de quebra suave no meio (só quebra se não couber)
  // frente com palavra longa: um ponto de quebra opcional (&shy;) só dentro da palavra de 14 letras ou mais, perto de
  // 56% dela e entre sílabas (vogal · consoante + vogal: "Empreende-dorismo", "Bioesti-mulador"); entre palavras quem
  // quebra é o espaço, sem hífen
  var VOG = /[aeiouáéíóúâêôãõàü]/i;
  function silaba(w, k) {
    for (var d = 0; d <= 3; d++) {
      for (var s = 0; s < (d ? 2 : 1); s++) {
        var i = s ? k + d : k - d;
        if (i > 2 && i < w.length - 2 && VOG.test(w.charAt(i - 1)) && !VOG.test(w.charAt(i)) && VOG.test(w.charAt(i + 1))) return i;
      }
    }
    return k;
  }
  function quebra(p) {
    return String(p || '').split(' ').map(function (w) {
      if (w.length < 14) return esc(w);
      var k = silaba(w, Math.ceil(w.length * 0.56));
      return esc(w.slice(0, k)) + '&shy;' + esc(w.slice(k));
    }).join(' ');
  }
  // WhatsApp do Brasil: 55 + DDD que existe + celular de 9 dígitos (começa com 9) ou fixo de 8 (começa de 2 a 5).
  // Pega o 55 repetido, o 0 de longa distância e o DDD trocado ("555502799244", "555581998143" passavam na conta de 12–13)
  var DDD = ' 11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99 ';
  function zapValido(n) {
    var d = String(n || '').replace(/\D/g, '');
    return /^55\d{10,11}$/.test(d) && DDD.indexOf(' ' + d.slice(2, 4) + ' ') > -1 && (/^9\d{8}$/.test(d.slice(4)) || /^[2-5]\d{7}$/.test(d.slice(4)));
  }
  function zap(principal) {
    return 'https://wa.me/' + String(principal.numero || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(principal.mensagem || '');
  }
  var SETA = '<svg class="seta" aria-hidden="true"><use href="#i-seta"/></svg>';
  var VAI = '<i class="vai" aria-hidden="true"></i>';
  function externo(link) { return /^https:/i.test(link) ? ' target="_blank" rel="noopener"' : ''; }
  function img(o, extra) {
    return '<img src="' + esc(o.src) + '"' + (extra && extra.alt != null ? ' alt="' + esc(extra.alt) + '"' : ' alt=""') +
      ' width="' + (+o.largura || 0) + '" height="' + (+o.altura || 0) + '"' + (extra && extra.atrib ? ' ' + extra.atrib : ' loading="lazy" decoding="async"') + '>';
  }
  // capa tipográfica, quando o item não tem imagem: 1ª palavra pequena, 2ª grande em itálico, o resto embaixo
  function capaTipo(nome) {
    var p = String(nome || '').split(/\s+/);
    return '<span class="capa capa-tipo" aria-hidden="true"><span class="ct-a">' + esc(p[0] || '') + '</span><span class="ct-b">' + esc(p[1] || '') +
      '</span><span class="ct-c">' + esc(p.slice(2).join(' ')) + '</span></span>';
  }
  function rotuloItem(it) {
    var tipo = String(it.tipo || '');
    var o = it.nome + ': ' + tipo.toLowerCase() + (it.assunto ? ', ' + it.assunto : '') + '. Abre em outra aba.';
    return esc(o);
  }

  /* ---------- partes da página ---------- */
  function abertura(D) {
    var nome = String(D.perfil.nome || '').trim().split(/\s+/);
    // o título (Dra., Dr., Prof.) sai do nome grande e fica numa linha pequena acima dele: "Dra." / "Maria" / "Souza"
    var pre = /^(Dr|Dra|Prof|Profa)\.?$/i.test(nome[0] || '') && nome.length > 2 ? nome.shift() : '';
    var l1 = nome.slice(0, 1).join(' '), l2 = nome.slice(1).join(' ');
    // cada letra sobe sozinha; o espaço fica como texto (uma caixa em linha só com espaço some)
    var letras = function (t, i0) { return Array.prototype.map.call(t, function (c, i) { return c === ' ' ? ' ' : '<span class="l" style="--i:' + (i0 + i) + '">' + esc(c) + '</span>'; }).join(''); };
    var h1 = '<h1 class="ab-nome" aria-label="' + esc(D.perfil.nome) + '">' + (pre ? '<span class="ab-pre" aria-hidden="true">' + esc(pre) + '</span>' : '') + '<span class="lin" aria-hidden="true">' + letras(l1, 0) + '</span>' +
      (l2 ? ' <span class="lin" aria-hidden="true"><em>' + letras(l2, Math.max(0, l1.length - 2)) + '</em></span>' : '') + '</h1>';
    var r = D.perfil.retrato;
    // composição "anel": a largura da figura sai da proporção do recorte (o molde é .6273; outra proporção vai no estilo)
    var prop = (+r.largura && +r.altura) ? r.largura / r.altura : .6273;
    var estilo = Math.abs(prop - .6273) > .002 ? ' style="--fig-r:' + prop.toFixed(4) + '"' : '';
    return '<header class="ab" id="topo"' + estilo + '>\n' +
      '  <div class="ab-cena">\n' +
      '    <div class="conj">\n' +
      '      <div class="anel-mov" id="anel" aria-hidden="true"><i class="anel"></i></div>\n' +
      '      <div class="disco"><div class="ab-par" id="par"><div class="ab-masc">\n' +
      '        <img class="ab-fig" src="' + esc(r.src) + '" alt="' + esc(r.alt) + '" width="' + (+r.largura || 0) + '" height="' + (+r.altura || 0) + '" decoding="async" fetchpriority="high">\n' +
      '      </div></div></div>\n' +
      '    </div>\n' +
      '  </div>\n' +
      '  <div class="ab-txt">\n' +
      '    ' + h1 + '\n' +
      '    <p class="ab-linha">' + esc(D.perfil.linha) + '</p>\n' +
      (D.perfil.local ? '    <p class="ab-local">' + esc(D.perfil.local) + '</p>\n' : '') +
      (D.principal.visivel !== false ? '    <a class="bt ab-bt" href="' + esc(zap(D.principal)) + '" target="_blank" rel="noopener">' + esc(D.principal.texto) + ' ' + SETA + '</a>\n' : '') +
      '    <a class="ver" href="#links">Ver os links <i aria-hidden="true"></i></a>\n' +
      '  </div>\n' +
      '</header>';
  }

  function cabeca(b, lado) {
    return '  <span class="etq rv">' + esc(b.etiqueta) + '</span>\n' +
      '  <h2 class="rv tit" id="t-' + b.id + '">' + palavras(b.titulo) + '</h2>\n';
  }

  var BLOCO = {
    frentes: function (b) {
      return cabeca(b) + '  <ol class="frentes">\n' + (b.itens || []).map(function (t, i) {
        return '    <li class="frente rv" style="--i:' + i + '"><span class="frente-n" aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) +
          '</span><span class="frente-t">' + quebra(t) + '</span></li>';
      }).join('\n') + '\n  </ol>\n';
    },
    cursos: function (b) {
      var it = b.itens || [], s = cabeca(b);
      if (it.length) {
        var p = it[0];
        s += '\n  <a class="dest painel rv" href="' + esc(p.link) + '"' + externo(p.link) + ' aria-label="' + rotuloItem(p) + '">\n' +
          '    ' + (p.capa ? '<span class="capa">' + img(p.capa) + '</span>' : capaTipo(p.nome)) + '\n' +
          '    <span class="dest-txt">\n' +
          '      <span class="tipo">' + esc(p.tipo) + '</span>\n' +
          '      <strong class="dest-nome">' + esc(p.nome) + '</strong>\n' +
          (p.assunto ? '      <span class="item-ass">' + esc(p.assunto) + '</span>\n' : '') +
          '      ' + VAI + '\n' +
          '    </span>\n' +
          '  </a>\n';
      }
      if (it.length > 1) {
        s += '\n  <ul class="itens">\n' + it.slice(1).map(function (c) {
          return '    <li class="rv">\n' +
            '      <a class="item" href="' + esc(c.link) + '"' + externo(c.link) + ' aria-label="' + rotuloItem(c) + '">\n' +
            '        ' + (c.capa ? '<span class="capa">' + img(c.capa) + '</span>' : capaTipo(c.nome)) + '\n' +
            '        <span class="tipo">' + esc(c.tipo) + '</span>\n' +
            '        <strong class="item-nome">' + esc(c.nome) + '</strong>\n' +
            (c.assunto ? '        <span class="item-ass">' + esc(c.assunto) + '</span>\n' : '') +
            '        ' + VAI + '\n' +
            '      </a>\n' +
            '    </li>';
        }).join('\n') + '\n  </ul>\n';
      }
      return s;
    },
    videos: function (b) {
      return cabeca(b) + '  <ul class="videos">\n' + (b.itens || []).map(function (v) {
        return '    <li class="rv">\n' +
          // vídeo com capa (D13: YouTube com a imagem do vídeo): a capa 16:9 na largura do texto, com o selo de tocar
          (v.capa && v.capa.src ? '      <a class="video video-capa" href="' + esc(v.link) + '"' + externo(v.link) + '>\n' +
          '        <span class="capa-v">' + img(v.capa, { alt: '' }) + '<i class="tocar" aria-hidden="true"></i></span>\n' :
          '      <a class="video" href="' + esc(v.link) + '"' + externo(v.link) + '>\n' +
          '        <span class="mini">' + (v.mini ? img(v.mini) : '') + '</span>\n') +
          '        <span class="video-txt"><span class="tipo">' + esc(v.origem) + '</span><strong class="video-nome">' + esc(v.titulo) + '</strong></span>\n' +
          '        ' + VAI + '\n' +
          '      </a>\n' +
          '    </li>';
      }).join('\n') + '\n  </ul>\n';
    },
    escritorio: function (b) {
      var nome = esc(b.nome).replace(/&amp;/g, '<em>&amp;</em>');
      // seção aberta: o texto fica solto e só o botão é link
      if (ABERTAS) return '  <h2 class="etq rv" id="t-' + b.id + '">' + esc(b.etiqueta) + '</h2>\n' +
        '  <div class="casa painel rv">\n' +
        (b.foto && b.foto.src ? '    <span class="casa-foto">' + img(b.foto, { alt: b.foto.alt || '' }) + '</span>\n' : '') +
        '    <p class="casa-nome">' + nome + (b.complemento ? ' <small>' + esc(b.complemento) + '</small>' : '') + '</p>\n' +
        '    <p class="casa-txt">' + esc(b.texto) + '</p>\n' +
        ((b.lista || []).length ? '    <ul class="casa-lista">' + b.lista.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>\n' : '') +
        '    <a class="bt casa-bt" href="' + esc(b.link) + '"' + externo(b.link) + '>' + esc(b.botao) + ' ' + SETA + '</a>\n' +
        '  </div>\n';
      return '  <h2 class="etq rv" id="t-' + b.id + '">' + esc(b.etiqueta) + '</h2>\n' +
        '  <a class="casa painel rv" href="' + esc(b.link) + '"' + externo(b.link) + '>\n' +
        '    <i class="casa-anel" aria-hidden="true"></i>\n' +
        (b.foto && b.foto.src ? '    <span class="casa-foto">' + img(b.foto, { alt: b.foto.alt || '' }) + '</span>\n' : '') +
        '    <span class="casa-nome">' + nome + (b.complemento ? ' <small>' + esc(b.complemento) + '</small>' : '') + '</span>\n' +
        '    <span class="casa-txt">' + esc(b.texto) + '</span>\n' +
        ((b.lista || []).length ? '    <span class="casa-lista">' + b.lista.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</span>\n' : '') +
        '    <span class="bt casa-bt">' + esc(b.botao) + ' ' + SETA + '</span>\n' +
        '  </a>\n';
    },
    // sobre mim: a figura recortada sai de um anel fino; a frase dela é o título; textos, destaque, fatos e onde atende
    // em tipografia, sem caixa (tudo em primeira pessoa, só o que ela publicou)
    sobre: function (b) {
      var f = b.foto, r = f && +f.largura && +f.altura ? (f.largura / f.altura).toFixed(4) : '';
      var fatos = b.fatos && (b.fatos.itens || []).filter(Boolean);
      return '  <span class="etq rv">' + esc(b.etiqueta) + '</span>\n' +
        (f && f.src ? '  <div class="sobre-fig rv"' + (r ? ' style="--sobre-r:' + r + '"' : '') + '><i class="sobre-anel" aria-hidden="true"></i>' + img(f, { alt: f.alt || '' }) + '</div>\n' : '') +
        '  <h2 class="rv tit sobre-tit" id="t-' + b.id + '">' + palavras(b.titulo) + '</h2>\n' +
        (b.abertura ? '  <p class="sobre-ab rv">' + esc(b.abertura) + '</p>\n' : '') +
        (b.paragrafos || []).filter(Boolean).map(function (t) { return '  <p class="sobre-txt rv">' + esc(t) + '</p>\n'; }).join('') +
        (b.destaque ? '  <p class="sobre-dest rv">' + esc(b.destaque) + '</p>\n' : '') +
        (fatos && fatos.length ? '  <div class="sobre-fatos rv">' + (b.fatos.rotulo ? '<span class="tipo">' + esc(b.fatos.rotulo) + '</span>' : '') + '<ul>' + fatos.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>\n' : '') +
        (b.atendimento ? '  <p class="sobre-at rv"><i aria-hidden="true"></i>' + esc(b.atendimento) + '</p>\n' : '');
    },
    // serviços: cada cartão abre o conteúdo do serviço na própria página (o que é, para quem, como funciona), sem
    // WhatsApp no cartão; um caminho só de dúvida pode vir depois da lista (b.duvida)
    servicos: function (b, D) {
      var acao = esc(b.acao || 'Toque para saber mais');
      var duv = '';
      if (b.duvida && String(b.duvida.texto || '').trim()) {
        duv = '  <a class="duvida rv" id="duvida" href="' + esc(zap({ numero: D.principal.numero, mensagem: b.duvida.mensagem || D.principal.mensagem })) +
          '" target="_blank" rel="noopener">' + esc(b.duvida.texto) + ' ' + SETA + '</a>\n';
      }
      return cabeca(b) + (ABERTAS ? '  <p class="tipo servs-acao rv">' + acao + '</p>\n' : '') + '  <ul class="servs">\n' + (b.itens || []).map(function (it) {
        var corpo = [['O que é.', it.oque], ['Para quem.', it.paraquem], ['Como funciona.', it.como]].filter(function (x) { return String(x[1] || '').trim(); })
          .map(function (x) { return '        <p><b>' + x[0] + '</b> ' + esc(x[1]) + '</p>\n'; }).join('');
        return '    <li class="rv">\n' +
          '      <details class="serv" data-servico="' + esc(it.nome) + '">\n' +
          '        <summary>\n' +
          '          <strong class="serv-nome">' + esc(it.nome) + '</strong>\n' +
          (it.texto ? '          <span class="serv-txt">' + esc(it.texto) + '</span>\n' : '') +
          '          ' + VAI + '\n' +
          '        </summary>\n' +
          (corpo ? '        <div class="serv-corpo">\n' + corpo + '        </div>\n' : '') +
          '      </details>\n' +
          '    </li>';
      }).join('\n') + '\n  </ul>\n' + duv;
    },
    // agenda: dias e horários, endereço e o botão de agendar (link próprio ou o WhatsApp do botão principal)
    agenda: function (b, D) {
      var link = String(b.link || '').trim() || zap({ numero: D.principal.numero, mensagem: b.mensagem || D.principal.mensagem });
      return cabeca(b) + '  <div class="agenda painel rv">\n' +
        '    <dl class="ag-linhas">\n' + (b.itens || []).map(function (x) {
          // o rótulo e o valor não quebram depois de palavra de 1–2 letras nem antes do "·" ("Timbó" / "· SC" saía em 2 linhas)
          return '      <div><dt>' + junto(esc(x.rotulo)) + '</dt><dd>' + junto(esc(x.valor)) + '</dd></div>';
        }).join('\n') + '\n    </dl>\n' +
        (b.endereco ? '    <p class="ag-end">' + esc(b.endereco) + '</p>\n' : '') +
        '    <a class="bt ag-bt" href="' + esc(link) + '"' + externo(link) + '>' + esc(b.botao) + ' ' + SETA + '</a>\n' +
        (b.mapa ? '    <a class="ag-mapa" href="' + esc(b.mapa) + '"' + externo(b.mapa) + '>' + esc(b.textoMapa || 'Ver no mapa') + '</a>\n' : '') +
        '  </div>\n';
    },
    redes: function (b) {
      return cabeca(b) + '  <ul class="redes">\n' + (b.itens || []).map(function (r) {
        var conta = String(r.seguidores || '').trim();
        return '    <li class="rv">\n' +
          '      <a class="rede' + (conta ? ' rede-conta' : '') + '" href="' + esc(r.link) + '"' + externo(r.link) + '>\n' +
          (conta ? '        <span class="rede-dado"><b data-conta>' + esc(conta) + '</b>seguidores</span>\n' : '') +
          '        <span class="rede-v">' + esc(r.endereco) + '</span>\n' +
          '        <span class="rede-n">' + esc(r.rede) + '</span>\n' +
          '        ' + VAI + '\n' +
          '      </a>\n' +
          '    </li>';
      }).join('\n') + '\n  </ul>\n';
    }
  };
  // rótulo de cada bloco no índice (as frentes ficam sob "Links", logo depois da abertura)
  // (o bloco pode trocar o rótulo com "indice": por exemplo "Consultório" no lugar de "Escritório")
  var NO_INDICE = { sobre: 'Sobre', cursos: 'Cursos', videos: 'Vídeos', escritorio: 'Escritório', servicos: 'Serviços', agenda: 'Agenda', redes: 'Redes' };
  function rotuloIndice(b) { return b.indice || NO_INDICE[b.tipo]; }

  function trilho(D) {
    var vis = D.blocos.filter(function (b) { return b.visivel !== false && BLOCO[b.tipo]; });
    var s = vis.map(function (b, i) {
      // o fundo alterna (faixa em degradê nos blocos pares) e o título troca de lado nos ímpares
      var cls = 'sec' + (i % 2 === 0 ? ' tom-b' : ' lado-d');
      return '<section class="' + cls + '" id="' + b.id + '" aria-labelledby="t-' + b.id + '">\n' + BLOCO[b.tipo](b, D) + '</section>';
    }).join('\n\n');
    var idx = '<nav class="idx" id="idx" aria-label="Partes da página">\n  <div class="idx-trilho">\n    <i class="idx-pil" aria-hidden="true"></i>\n' +
      '    <a href="#topo" data-sec="topo"><i></i><span>Início</span></a>\n' +
      '    <a href="#links" data-sec="links"><i></i><span>Links</span></a>\n' +
      vis.filter(function (b) { return rotuloIndice(b); }).map(function (b) {
        return '    <a href="#' + b.id + '" data-sec="' + b.id + '"><i></i><span>' + esc(rotuloIndice(b)) + '</span></a>\n';
      }).join('') + '  </div>\n</nav>';
    return '<div class="trilho">\n\n' + s + '\n\n' + idx + '\n\n</div>';
  }

  function chamada(D) {
    if (D.chamada.visivel === false) return '';
    return '<section class="cf lado-d" id="falar" aria-labelledby="t-falar">\n' +
      '  <i class="cf-anel" aria-hidden="true"></i>\n' +
      '  <h2 class="rv tit cf-tit" id="t-falar">' + palavras(D.chamada.titulo) + '</h2>\n' +
      (D.chamada.subtitulo ? '  <p class="cf-sub rv">' + esc(D.chamada.subtitulo) + '</p>\n' : '') +
      '  <a class="bt cf-bt rv" href="' + esc(zap({ numero: D.principal.numero, mensagem: D.chamada.mensagem || D.principal.mensagem })) + '" target="_blank" rel="noopener">' + esc(D.chamada.botao) + ' ' + SETA + '</a>\n' +
      '</section>';
  }

  // palavra de até 2 letras (e, de, da, do, &amp;, ·) presa à seguinte por espaço que não quebra
  function cola(t) { return String(t).replace(/(^|\s)((?:&amp;|·|[A-Za-zÀ-ÿ]{1,2})) (?=\S)/g, '$1$2&nbsp;'); }
  // rótulos curtos (agenda): além da cola, o "·" também não abre linha ("Timbó" / "· SC")
  function junto(t) { return cola(t).replace(/ ·/g, '&nbsp;·'); }
  // o registro no conselho (OAB, CRM e RQE, CRO, CRP...), obrigatório na publicidade de quem tem conselho
  function registro(D) { return String(D.perfil.registro != null ? D.perfil.registro : (D.perfil.oab || '')).trim(); }
  function rodape(D) {
    var reg = registro(D), nota = D.rodape && D.rodape.nota;
    // o nome grande ocupa a coluna; nome longo encolhe (o molde cabe 14 letras; a conta deixa folga para letra larga,
    // e o main.js acerta o que ainda passar com a fonte real)
    var n = String(D.perfil.nome || '').length, k = n > 14 ? ' style="--rod-k:' + (0.158 * 12.5 / n).toFixed(4) + '"' : '';
    return '<footer class="rod">\n' +
      '  <div class="rod-nome" aria-hidden="true"' + k + '><span>' + esc(D.perfil.nome) + '</span></div>\n' +
      '  <p class="rod-adv" aria-hidden="true">' + cola(esc(D.perfil.profissao)) + '</p>\n' +
      '  <div class="rod-linha">\n' +
      '    <span>' + esc(D.perfil.nome) + (reg ? ' · ' + esc(reg) : '') + '</span>\n' +
      (nota ? '    <span>' + esc(nota) + '</span>\n' : '') +
      '  </div>\n' +
      '  <div class="rod-fim"><span>© ' + esc(D.perfil.nome) + '</span></div>\n' +
      '</footer>';
  }

  // o conteúdo inteiro da coluna (.col)
  // op.secoes: 'abertas' quando o tema pede seções sem caixa (no navegador, lido do <html data-secoes>)
  var ABERTAS = false;
  function pagina(D, op) {
    ABERTAS = op && op.secoes ? op.secoes === 'abertas'
      : (typeof document !== 'undefined' && document.documentElement && document.documentElement.getAttribute('data-secoes') === 'abertas');
    return '\n' + abertura(D) + '\n\n<main id="links" tabindex="-1">\n' + trilho(D) + '\n\n' + chamada(D) + '\n\n</main>\n\n' + rodape(D) + '\n\n';
  }

  // problemas que impedem publicar
  function problemas(D, comp) {
    var p = [];
    var L = REGRAS.limites;
    var t = function (campo, v, lim, onde) { if (String(v || '').length > lim) p.push({ campo: campo, onde: onde, msg: 'passa de ' + lim + ' caracteres' }); };
    var l = function (campo, v, onde) { if (!linkValido(v)) p.push({ campo: campo, onde: onde, msg: 'link vazio, "#" ou incompleto (use o endereço completo, começando com https://)' }); };
    if (!String(D.perfil.nome || '').trim()) p.push({ campo: 'perfil.nome', onde: 'Perfil · nome', msg: 'está vazio' });
    t('perfil.nome', D.perfil.nome, L.nome, 'Perfil · nome');
    t('perfil.linha', D.perfil.linha, L.linha, 'Perfil · linha de apresentação');
    t('perfil.local', D.perfil.local, L.local, 'Perfil · cidade');
    var comChamada = D.chamada && D.chamada.visivel !== false;   // a chamada final usa o mesmo número
    if (D.principal.visivel !== false || comChamada) {
      if (!zapValido(D.principal.numero)) p.push({ campo: 'principal.numero', onde: 'Botão principal · número', msg: 'número do WhatsApp inválido: 55 + DDD + número (celular com 9 dígitos começando com 9), sem 0 e sem repetir o 55' });
    }
    if (D.principal.visivel !== false && !String(D.principal.texto || '').trim()) p.push({ campo: 'principal.texto', onde: 'Botão principal · texto', msg: 'está vazio' });
    if (comChamada && !String(D.chamada.botao || '').trim()) p.push({ campo: 'chamada.botao', onde: 'Chamada final · botão', msg: 'está vazio' });
    D.blocos.forEach(function (b, bi) {
      if (b.visivel === false) return;
      var nomeB = { frentes: 'Frentes', cursos: 'Cursos e livros', videos: 'Vídeos', escritorio: 'Escritório', servicos: 'Serviços', agenda: 'Agenda', redes: 'Redes' }[b.tipo] || b.tipo;
      if (b.tipo === 'escritorio') { l('blocos.' + bi + '.link', b.link, nomeB + ' · link'); return; }
      if (b.tipo === 'agenda') {
        if (String(b.link || '').trim()) l('blocos.' + bi + '.link', b.link, nomeB + ' · link de agendar');
        if (b.mapa) l('blocos.' + bi + '.mapa', b.mapa, nomeB + ' · mapa');
        if (!String(b.botao || '').trim()) p.push({ campo: 'blocos.' + bi + '.botao', onde: nomeB + ' · botão', msg: 'está vazio' });
        (b.itens || []).forEach(function (x, ii) { if (!String(x.rotulo || '').trim() || !String(x.valor || '').trim()) p.push({ campo: 'blocos.' + bi + '.itens.' + ii + '.rotulo', onde: nomeB + ' · linha ' + (ii + 1), msg: 'dia ou horário vazio' }); });
        return;
      }
      if (b.tipo === 'servicos') {
        (b.itens || []).forEach(function (x, ii) { if (!String(x.nome || '').trim()) p.push({ campo: 'blocos.' + bi + '.itens.' + ii + '.nome', onde: nomeB + ' · item ' + (ii + 1), msg: 'o nome do serviço está vazio' }); });
        return;
      }
      (b.itens || []).forEach(function (it, ii) {
        if (b.tipo === 'frentes') { if (!String(it || '').trim()) p.push({ campo: 'blocos.' + bi + '.itens.' + ii, onde: nomeB + ' · item ' + (ii + 1), msg: 'está vazio' }); return; }
        l('blocos.' + bi + '.itens.' + ii + '.link', it.link, nomeB + ' · ' + (it.nome || it.titulo || it.rede || 'item ' + (ii + 1)));
      });
    });
    // regra da casa (17/12/2026): o profissional aparece de corpo inteiro e de frente, saindo do anel; NUNCA o rosto numa moldura (redonda,
    // oval, quadrada). Página de pessoa (perfil.tipo 'pessoa', o padrão) só na composição "anel", com o recorte declarado
    // como 'corpo' ou 'meio-corpo'; "tipo", "tela" e "cartao" ficam para marca (logo de clínica, empresa)
    if ((D.perfil.tipo || 'pessoa') === 'pessoa') {
      if (comp && comp !== 'anel') p.push({ campo: 'perfil.retrato', onde: 'Perfil · retrato', msg: 'página de profissional só na composição "anel", de corpo; a composição "' + comp + '" põe o rosto numa moldura' });
      var enq = D.perfil.retrato && D.perfil.retrato.enquadramento;
      if (enq !== 'corpo' && enq !== 'meio-corpo') p.push({ campo: 'perfil.retrato.enquadramento', onde: 'Perfil · retrato', msg: 'declare o enquadramento do recorte: "corpo" ou "meio-corpo" (da cabeça até pelo menos o quadril, de frente; busto, rosto e perfil não servem)' });
    }
    // o retrato precisa da régua da composição (o painel já recusa na hora; aqui vale para o que vier pronto)
    if (comp && D.perfil.retrato && !/^data:/.test(String(D.perfil.retrato.src || ''))) {
      var rr = regraRetrato(comp);
      if ((+D.perfil.retrato.largura || 0) < rr.largura || (+D.perfil.retrato.altura || 0) < rr.altura)
        p.push({ campo: 'perfil.retrato', onde: 'Perfil · retrato', msg: 'o retrato tem ' + D.perfil.retrato.largura + ' × ' + D.perfil.retrato.altura + ' px; a composição "' + comp + '" pede pelo menos ' + rr.largura + ' × ' + rr.altura + ' px' });
    }
    // sobre mim: limites, quantidades e a régua da figura
    (D.blocos || []).forEach(function (b, bi) {
      if (b.tipo !== 'sobre') return;
      var o = 'Sobre mim';
      t('blocos.' + bi + '.titulo', b.titulo, L.titulo, o + ' · título');
      t('blocos.' + bi + '.abertura', b.abertura, L.sobreAbertura, o + ' · abertura');
      t('blocos.' + bi + '.destaque', b.destaque, L.sobreDestaque, o + ' · destaque');
      t('blocos.' + bi + '.atendimento', b.atendimento, L.sobreAtendimento, o + ' · onde atende');
      (b.paragrafos || []).forEach(function (x, i) { t('blocos.' + bi + '.paragrafos.' + i, x, L.sobreParagrafo, o + ' · texto ' + (i + 1)); });
      if ((b.paragrafos || []).length > REGRAS.maximo.sobreParagrafos) p.push({ campo: 'blocos.' + bi + '.paragrafos', onde: o, msg: 'passa de ' + REGRAS.maximo.sobreParagrafos + ' textos' });
      var fi = (b.fatos && b.fatos.itens) || [];
      fi.forEach(function (x, i) { t('blocos.' + bi + '.fatos.itens.' + i, x, L.sobreFato, o + ' · fato ' + (i + 1)); });
      if (fi.length > REGRAS.maximo.sobreFatos) p.push({ campo: 'blocos.' + bi + '.fatos.itens', onde: o, msg: 'passa de ' + REGRAS.maximo.sobreFatos + ' fatos' });
      var f = b.foto;
      if (f && f.src && !/^data:/.test(String(f.src))) {
        var rs = REGRAS.imagens.sobreFoto;
        if ((+f.largura || 0) < rs.largura || (+f.altura || 0) < rs.altura) p.push({ campo: 'blocos.' + bi + '.foto', onde: o + ' · foto', msg: 'a foto tem ' + f.largura + ' × ' + f.altura + ' px; pede pelo menos ' + rs.largura + ' × ' + rs.altura + ' px' });
        if (!String(f.alt || '').trim()) p.push({ campo: 'blocos.' + bi + '.foto.alt', onde: o + ' · foto', msg: 'falta a descrição da foto' });
      }
    });
    // capa de vídeo (16:9): régua de 2×
    (D.blocos || []).forEach(function (b, bi) {
      if (b.tipo !== 'videos') return;
      (b.itens || []).forEach(function (v, ii) {
        var c = v.capa, rv = REGRAS.imagens.capaVideo;
        if (c && c.src && !/^data:/.test(String(c.src)) && ((+c.largura || 0) < rv.largura || (+c.altura || 0) < rv.altura))
          p.push({ campo: 'blocos.' + bi + '.itens.' + ii + '.capa', onde: 'Vídeos · ' + (v.titulo || 'vídeo ' + (ii + 1)), msg: 'a capa tem ' + c.largura + ' × ' + c.altura + ' px; pede pelo menos ' + rv.largura + ' × ' + rv.altura + ' px (no YouTube, a maxresdefault)' });
      });
    });
    // a foto da seção da casa (opcional) também tem régua
    (D.blocos || []).forEach(function (b, bi) {
      var f = b.tipo === 'escritorio' && b.foto;
      if (!f || !f.src || /^data:/.test(String(f.src))) return;
      var rc = REGRAS.imagens.casaFoto;
      if ((+f.largura || 0) < rc.largura || (+f.altura || 0) < rc.altura)
        p.push({ campo: 'blocos.' + bi + '.foto', onde: 'Escritório · foto', msg: 'a foto tem ' + f.largura + ' × ' + f.altura + ' px; pede pelo menos ' + rc.largura + ' × ' + rc.altura + ' px' });
      if (!String(f.alt || '').trim()) p.push({ campo: 'blocos.' + bi + '.foto.alt', onde: 'Escritório · foto', msg: 'falta a descrição da foto' });
    });
    return p;
  }

  var API = { regras: REGRAS, regraRetrato: regraRetrato, pagina: pagina, problemas: problemas, linkValido: linkValido, zap: zap, zapValido: zapValido, palavras: palavras, registro: registro };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else raiz.LK_MONTA = API;
})(typeof window !== 'undefined' ? window : globalThis);
