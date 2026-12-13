/* LUMIÈRE | projeto fictício de portfólio */

// Troque pelo seu número de teste: código do país + DDD + número, só dígitos. Ex.: 5511912345678
const WHATSAPP_NUMBER = '5500900000000';
const WHATSAPP_SHOWN = '(00) 90000-0000';

// Preços do "Monte seu pedido" (em reais). Troque só aqui; os cards da coleção ficam no index.html.
const PEDIDO = {
  produtos: {
    'p-gel':    { nome: 'Gentle Cleanser', preco: 89.90,  ordem: 1 },
    'p-tonico': { nome: 'Dew Mist',        preco: 79.90,  ordem: 2 },
    'p-serum':  { nome: 'Radiance Serum',  preco: 129.90, ordem: 3 },
    'p-hid':    { nome: 'Velvet Cream',    preco: 149.90, ordem: 4 },
    'p-prot':   { nome: 'Daily Veil',      preco: 109.90, ordem: 5 },
    'p-masc':   { nome: 'Rose Clay Mask',  preco: 99.90,  ordem: 6 }
  },
  kit: { nome: 'Rotina essencial', itens: ['p-gel', 'p-hid', 'p-prot'], preco: 314.90 }
};

// Contorno de cada produto na foto pedido-fundo (pontos em 2400x1500). Foto nova pede contornos novos.
const CONTORNOS = {
    'p-gel': ['378,337 386,336 405,340 423,348 436,357 437,365 433,381 429,393 435,407 436,416 429,435 418,457 405,476 400,484 396,521 392,552 354,641 316,726 314,733 307,741 294,741 256,728 213,709 194,699 185,688 180,672 178,650 184,636 261,492 269,479 279,469 292,458 310,455 320,445 324,437 342,403 358,376 370,353 375,343'],
    'p-tonico': ['561,417 576,420 608,432 609,441 600,470 594,483 595,492 586,521 581,555 579,570 554,615 475,780 470,812 464,823 446,829 408,815 358,796 352,785 349,777 370,733 372,729 453,568 465,543 476,524 487,523 506,530 518,526 532,479 544,451'],
    'p-serum': ['660,599 678,600 700,607 713,618 711,631 706,648 703,660 701,672 702,698 700,715 698,719 639,838 634,853 615,858 581,853 551,838 541,823 541,793 598,672 604,667 611,652 630,638 648,631 652,622 654,607', '808,574 824,573 834,581 836,596 829,619 825,634 822,666 815,688 806,702 775,693 703,855 695,860 688,855 757,687 738,674 742,660 750,641 763,622 785,621 795,614 796,596 801,581'],
    'p-hid': ['951,850 948,872 941,893 930,911 915,927 896,939 876,946 855,948 833,946 813,939 795,927 779,911 768,893 761,872 758,850 761,828 768,807 779,788 795,772 813,761 833,753 855,751 876,753 896,761 915,772 930,788 941,807 948,828', '889,667 915,652 955,652 989,663 1018,693 1028,726 1026,752 1015,775 993,793 967,797 933,793 907,779 889,764 874,738 867,712 870,689 879,676'],
    'p-prot': ['1094,670 1233,743 1222,761 1212,772 1174,834 1132,903 1085,988 1053,1035 1039,1046 1020,1046 1013,1074 1008,1085 991,1093 975,1091 953,1078 948,1065 950,1040 957,1022 956,1002 991,941 1013,885 1020,862 1041,838 1048,814 1057,796 1071,730 1085,693'],
    'p-masc': ['1340,1007 1338,1029 1330,1050 1318,1069 1303,1085 1284,1097 1263,1104 1241,1107 1219,1104 1198,1097 1179,1085 1163,1069 1151,1050 1144,1029 1141,1007 1144,985 1151,964 1163,945 1179,930 1198,918 1219,910 1241,908 1263,910 1284,918 1303,930 1318,945 1330,964 1338,985', '1429,864 1427,883 1421,901 1411,917 1397,930 1381,940 1363,946 1344,948 1326,946 1308,940 1292,930 1278,917 1268,901 1262,883 1260,864 1262,845 1268,828 1278,812 1292,798 1308,788 1326,782 1344,780 1363,782 1381,788 1397,798 1411,812 1421,828 1427,845', '1326,848 1356,832 1381,845 1384,864 1390,899 1420,994 1426,1005 1439,1040 1483,1165 1479,1179 1463,1177 1400,1022 1392,1008 1355,915 1347,907 1336,881 1326,867']
};

// abertura: a gota enche o nome e a tela sobe; dá para pular com clique ou tecla
(function () {
  const raiz = document.documentElement;
  const abre = document.getElementById('abertura');
  if (!abre) return;
  if (!raiz.classList.contains('intro')) { abre.remove(); return; }
  const tempos = [];
  let saiu = false;
  function fim() { raiz.classList.remove('intro', 'intro-espera'); abre.remove(); document.removeEventListener('keydown', tecla); }
  function pula() {
    if (saiu) return;
    saiu = true;
    tempos.forEach(clearTimeout);
    abre.classList.add('sai');
    raiz.classList.remove('intro-espera');
    setTimeout(fim, 420);
  }
  function tecla(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pula(); } }
  abre.addEventListener('click', pula);
  document.addEventListener('keydown', tecla);
  tempos.push(setTimeout(function () { raiz.classList.remove('intro-espera'); }, 4400));
  tempos.push(setTimeout(fim, 5250));
})();

(function () {
  const doc = document;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // links do WhatsApp com mensagem pré-preenchida
  doc.querySelectorAll('a.wa').forEach(function (a) {
    const msg = a.getAttribute('data-msg') || 'Oi! Vim pelo site da LUMIÈRE.';
    a.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  const shown = doc.getElementById('waShown');
  if (shown) shown.textContent = WHATSAPP_SHOWN;


  // monte seu pedido: foto e chips andam juntos; a mensagem é montada aqui, nada é salvo
  const form = doc.getElementById('monteForm');
  if (form) {
    const boxes = Array.prototype.slice.call(form.querySelectorAll('input[name="prod"]'));
    const sum = doc.getElementById('monteSum');
    const send = doc.getElementById('monteSend');
    const prev = doc.getElementById('montePrev');
    const nomeInput = doc.getElementById('monteNome');
    const orientBox = doc.getElementById('p-orient');
    const P = PEDIDO.produtos;
    const KIT = PEDIDO.kit;

    // contas em centavos, para não acumular erro de arredondamento
    const cents = function (id) { return Math.round(P[id].preco * 100); };
    const soma = function (ids) { return ids.reduce(function (t, id) { return t + cents(id); }, 0); };
    const brl = function (c) { return 'R$\u00a0' + (c / 100).toFixed(2).replace('.', ','); };
    const lista = function (a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1]; };
    const escreve = function (el, html) { if (el.innerHTML !== html) el.innerHTML = html; };
    const marcado = function (nome) { return (form.querySelector('input[name="' + nome + '"]:checked') || {}).value; };

    // nomes e preços na tela saem do PEDIDO
    boxes.forEach(function (b) {
      if (P[b.id]) b.nextElementSibling.textContent = P[b.id].nome;
    });
    doc.getElementById('monteKit').textContent = 'Kit ' + KIT.nome + ': ' +
      KIT.itens.map(function (id) { return P[id].nome; }).join(' + ') + ' por ' + brl(Math.round(KIT.preco * 100)) +
      ', em vez de ' + brl(soma(KIT.itens)) + ' separados.';

    // seleção na foto: uma camada recortada e um contorno por produto
    const cena = doc.getElementById('monteCena');
    const foto = cena.querySelector('.monte-bg');
    const SVG = 'http://www.w3.org/2000/svg';
    const alvos = doc.createElementNS(SVG, 'svg');
    alvos.setAttribute('class', 'alvos');
    alvos.setAttribute('viewBox', '0 0 2400 1500');
    const pecas = Object.keys(CONTORNOS).map(function (id) {
      const partes = CONTORNOS[id].map(function (t) { return t.split(' ').map(function (p) { return p.split(',').map(Number); }); });
      const pontos = [].concat.apply([], partes);
      const xs = pontos.map(function (p) { return p[0]; });
      const ys = pontos.map(function (p) { return p[1]; });
      const cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2;
      const cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
      const pc = function (p) { return (p[0] / 24).toFixed(2) + '% ' + (p[1] / 15).toFixed(2) + '%'; };
      // luz branca por baixo do produto (o "neon"); fica atrás de todos os recortes
      const luz = doc.createElement('span');
      luz.className = 'luz';
      luz.setAttribute('aria-hidden', 'true');
      luz.style.transformOrigin = pc([cx, cy]);
      const desenho = luz.appendChild(doc.createElementNS(SVG, 'svg'));
      desenho.setAttribute('viewBox', '0 0 2400 1500');
      CONTORNOS[id].forEach(function (t) {
        desenho.appendChild(doc.createElementNS(SVG, 'polygon')).setAttribute('points', t);
      });
      cena.insertBefore(luz, cena.querySelector('.peca'));
      const camadas = partes.map(function (parte) {
        const el = doc.createElement('span');
        el.className = 'peca';
        el.setAttribute('aria-hidden', 'true');
        el.style.clipPath = 'polygon(' + parte.map(pc).join(', ') + ')';
        el.style.transformOrigin = pc([cx, cy]);
        cena.appendChild(el);
        return el;
      });
      const g = doc.createElementNS(SVG, 'g');
      g.setAttribute('class', 'alvo');
      g.setAttribute('role', 'checkbox');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', P[id].nome + ', ' + brl(cents(id)));
      CONTORNOS[id].forEach(function (t) {
        const poly = doc.createElementNS(SVG, 'polygon');
        poly.setAttribute('points', t);
        poly.style.transformOrigin = cx + 'px ' + cy + 'px';
        g.appendChild(poly);
      });
      alvos.appendChild(g);
      const nome = doc.createElement('span');
      nome.className = 'nome';
      nome.setAttribute('aria-hidden', 'true');
      nome.style.left = (cx / 24) + '%';
      const alto = (Math.min.apply(null, ys) / 15) + '%';
      const baixo = (Math.max.apply(null, ys) / 15) + '%';
      nome.appendChild(doc.createElement('b')).textContent = P[id].nome;
      const dica = nome.appendChild(doc.createElement('small'));

      const caixa = doc.getElementById(id);
      const mira = function (sim) {
        if (sim) {
          // sem espaço em cima (menu ou borda da foto), o nome vai para baixo do produto
          const topo = g.getBoundingClientRect().top;
          const embaixo = topo < 160 || topo - cena.parentElement.getBoundingClientRect().top < 80;
          nome.classList.toggle('embaixo', embaixo);
          nome.style.top = embaixo ? baixo : alto;
        }
        camadas.concat(luz).forEach(function (el) { el.classList.toggle('mira', sim); });
        g.classList.toggle('mira', sim);
        nome.classList.toggle('vis', sim);
        if (sim) {
          // não deixa o nome sair pela esquerda da tela
          nome.style.marginLeft = '0px';
          const sobra = 8 - nome.getBoundingClientRect().left;
          if (sobra > 0) nome.style.marginLeft = sobra + 'px';
        }
      };
      const escolhe = function () { caixa.checked = !caixa.checked; update(); };
      g.addEventListener('pointerenter', function () { mira(true); });
      g.addEventListener('pointerleave', function () { mira(false); });
      g.addEventListener('focus', function () { mira(g.matches(':focus-visible')); });
      g.addEventListener('blur', function () { mira(false); });
      g.addEventListener('click', escolhe);
      g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mira(true); escolhe(); }
      });
      return { id: id, caixa: caixa, camadas: camadas, luz: luz, g: g, nome: nome, dica: dica };
    });
    cena.appendChild(alvos);
    pecas.forEach(function (p) { cena.appendChild(p.nome); });
    // as camadas usam a mesma foto que o navegador escolheu (leve no celular)
    const pinta = function () {
      if (!foto.currentSrc) return;
      pecas.forEach(function (p) {
        p.camadas.forEach(function (el) { el.style.backgroundImage = 'url("' + foto.currentSrc + '")'; });
      });
    };
    foto.addEventListener('load', pinta);
    if (foto.complete) pinta();

    function update() {
      pecas.forEach(function (p) {
        const on = p.caixa.checked;
        p.camadas.concat(p.luz).forEach(function (el) { el.classList.toggle('on', on); });
        p.g.classList.toggle('on', on);
        p.g.setAttribute('aria-checked', String(on));
        p.dica.textContent = brl(cents(p.id)) + (on ? ' · clique para tirar' : ' · clique para escolher');
      });
      const ids = boxes.filter(function (b) { return b.checked && P[b.id]; })
        .map(function (b) { return b.id; })
        .sort(function (a, b) { return P[a].ordem - P[b].ordem; });
      const orient = orientBox.checked;
      const temKit = KIT.itens.every(function (id) { return ids.indexOf(id) > -1; });
      const total = soma(ids) - (temKit ? soma(KIT.itens) - Math.round(KIT.preco * 100) : 0);
      const nome = nomeInput.value.trim();
      const pele = marcado('pele');
      const entrega = marcado('entrega');

      if (ids.length) {
        escreve(sum, '<b>' + ids.length + (ids.length === 1 ? ' produto' : ' produtos') + '</b> · total estimado ' + brl(total) + (temKit ? ' (com o kit)' : ''));
      } else {
        escreve(sum, orient ? 'Sem problema, a gente ajuda você a escolher.' : 'Nenhum produto escolhido ainda.');
      }

      let msg = 'Olá, LUMIÈRE. Quero fazer um pedido. Qual o preço e o prazo?';
      const escolheu = ids.length > 0 || orient;
      if (escolheu) {
        const frases = ['Olá, LUMIÈRE.'];
        if (nome) frases.push('Sou ' + nome + '.');
        if (ids.length) {
          let quero = 'Quero ' + lista(ids.map(function (id) { return P[id].nome; }));
          if (temKit) quero += ', com o kit ' + KIT.nome;
          if (orient) quero += ', e uma orientação para escolher os outros';
          frases.push(quero + '.');
        } else {
          frases.push('Quero uma orientação para escolher os produtos.');
        }
        if (pele) frases.push(pele === 'não sei' ? 'Não sei qual é o meu tipo de pele.' : 'Minha pele é mais ' + pele + '.');
        if (entrega) frases.push('Prefiro ' + entrega + '.');
        frases.push('Qual o preço e o prazo?');
        msg = frases.join(' ');
      }

      const previa = escolheu ? msg : 'A mensagem aparece aqui quando você escolher um produto.';
      if (prev.textContent !== previa) prev.textContent = previa;
      send.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
      send.target = '_blank';
      send.rel = 'noopener';
    }
    form.addEventListener('change', update);
    form.addEventListener('input', update);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    // "levar ao pedido": marca os produtos da rotina e vai até a seção
    doc.querySelectorAll('.montar').forEach(function (b) {
      b.addEventListener('click', function () {
        const itens = b.getAttribute('data-itens').split(' ');
        Object.keys(P).forEach(function (id) { doc.getElementById(id).checked = itens.indexOf(id) >= 0; });
        update();
        doc.getElementById('monte').scrollIntoView();
      });
    });
    update();
  }

  // menu no celular
  const btn = doc.getElementById('menuBtn');
  const nav = doc.getElementById('nav');
  function closeMenu() {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menu');
  }
  btn.addEventListener('click', function () {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (open) nav.querySelector('a').focus(); // teclado e leitor de tela entram no menu
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); btn.focus(); }
  });

  // saiu do cabeçalho com Tab: fecha o menu para ele não cobrir o que está em foco
  btn.parentElement.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !btn.parentElement.contains(e.relatedTarget)) closeMenu();
  });

  // entrada suave dos blocos
  const reveals = doc.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  // botão flutuante: some no hero e no contato, onde o WhatsApp já está à vista
  const flutua = doc.getElementById('waFloat');
  const bubble = doc.getElementById('waBubble');
  let seen = false;
  try { seen = sessionStorage.getItem('lumiere-bubble') === '1'; } catch (e) {}
  let pronto = false;
  // o balão segue o botão: só aparece (uma vez) quando o botão está visível
  function balao() {
    if (!bubble || seen || !pronto || flutua.classList.contains('is-hidden')) return;
    seen = true;
    bubble.hidden = false;
    setTimeout(function () { bubble.hidden = true; }, 7000);
    try { sessionStorage.setItem('lumiere-bubble', '1'); } catch (e) {}
  }
  setTimeout(function () { pronto = true; balao(); }, 6000);

  const hero = doc.getElementById('inicio');
  const contato = doc.getElementById('contato');
  if ('IntersectionObserver' in window) {
    const aVista = { inicio: true, contato: false };
    const olhar = function (entries) {
      entries.forEach(function (e) { aVista[e.target.id] = e.isIntersecting; });
      flutua.classList.toggle('is-hidden', aVista.inicio || aVista.contato);
      balao();
    };
    // hero conta enquanto ainda ocupa a metade de cima da tela
    new IntersectionObserver(olhar, { rootMargin: '0px 0px -50% 0px' }).observe(hero);
    new IntersectionObserver(olhar).observe(contato);
  } else {
    flutua.classList.remove('is-hidden');
  }
})();

/* efeitos: títulos em palavras, parallax, barra de progresso, cabeçalho */
(function () {
  try {
    const doc = document;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // títulos: cada palavra vira um trecho que sobe em sequência
    function splitWords(el) {
      const label = el.textContent.replace(/\s+/g, ' ').trim();
      let i = 0;
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            const frag = doc.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (p) {
              if (!p) return;
              if (/^\s+$/.test(p)) { frag.appendChild(doc.createTextNode(' ')); return; }
              const s = doc.createElement('span');
              s.className = 'hw';
              s.setAttribute('aria-hidden', 'true');
              s.style.setProperty('--i', Math.min(i++, 12));
              s.textContent = p;
              frag.appendChild(s);
            });
            node.replaceChild(frag, n);
          } else if (n.nodeType === 1) { walk(n); }
        });
      })(el);
      el.setAttribute('aria-label', label);
      el.classList.add('tw');
    }
    const titles = Array.prototype.slice.call(doc.querySelectorAll('h1, main h2'));
    titles.forEach(splitWords);
    const h2s = titles.filter(function (t) { return t.tagName === 'H2'; });
    if ('IntersectionObserver' in window) {
      const tio = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); tio.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
      h2s.forEach(function (t) { tio.observe(t); });
    } else {
      h2s.forEach(function (t) { t.classList.add('in'); });
    }

    // barra de progresso
    const bar = doc.createElement('div');
    bar.className = 'progress';
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<span></span>';
    doc.body.appendChild(bar);
    const fill = bar.firstChild;
    const header = doc.getElementById('header');

    // fotos grandes com parallax leve
    const pars = Array.prototype.slice.call(doc.querySelectorAll('.split-photo:not(.split-photo--fit)'));
    pars.forEach(function (f) { if (!reduce) f.classList.add('parallax'); });

    // fundo contínuo: a cor passa de uma seção clara para a outra junto com a rolagem, sem corte
    const CORES = { cream: [251, 240, 228], peach: [244, 214, 190], apricot: [235, 187, 152], linho: [214, 195, 174] };
    const claras = Array.prototype.slice.call(doc.querySelectorAll('main > section[data-tone]'))
      .filter(function (s) { return CORES[s.getAttribute('data-tone')] && s.id !== 'monte'; });
    function fundo(vh) {
      if (!claras.length) return;
      const meio = vh * 0.6, faixa = vh * 0.7;
      let cor = CORES[claras[0].getAttribute('data-tone')];
      claras.slice(1).forEach(function (s) {
        let t = (meio - s.getBoundingClientRect().top + faixa / 2) / faixa;
        t = Math.max(0, Math.min(1, t));
        t = t * t * (3 - 2 * t);
        const alvo = CORES[s.getAttribute('data-tone')];
        cor = cor.map(function (c, i) { return c + (alvo[i] - c) * t; });
      });
      doc.body.style.backgroundColor = 'rgb(' + cor.map(Math.round).join(',') + ')';
    }

    let ticking = false;
    function frame() {
      ticking = false;
      const y = window.pageYOffset || doc.documentElement.scrollTop;
      const max = doc.documentElement.scrollHeight - window.innerHeight;
      fill.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0).toFixed(4) + ')';
      if (header) header.classList.toggle('is-scrolled', y > 40);
      const vh = window.innerHeight;
      fundo(vh);
      if (reduce) return;
      pars.forEach(function (f) {
        const r = f.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        const p = ((r.top + r.height / 2) - vh / 2) / vh;     // -1 a 1 aproximadamente
        const lim = Math.min(34, r.height * 0.05);
        const py = Math.max(-1, Math.min(1, p)) * -lim;
        f.style.setProperty('--py', py.toFixed(1) + 'px');
      });
    }
    function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(frame); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    frame();
  } catch (e) { /* os efeitos são um extra: se falharem, o site continua inteiro */ }
})();
