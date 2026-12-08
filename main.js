/* OC-SITE-01 · v1.1 · Comportamentos e assinatura visual ECI (sem dependências externas) */
(function () {
  "use strict";
  var C = window.OC_CONFIG || { contato: {}, links: {}, mensagensAssunto: {} };
  var raiz = document.documentElement;
  var mov = raiz.classList.contains("mov");
  var ponteiroFino = window.matchMedia("(pointer: fine)").matches;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var limita = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var suave = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  function linkWhatsApp(texto) {
    var n = (C.contato.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + n + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }
  function externo(a) { a.target = "_blank"; a.rel = "noopener"; }

  /* ---------- Contatos e links configuráveis ---------- */
  $$("[data-whatsapp]").forEach(function (a) { a.href = linkWhatsApp(C.contato.mensagemPadrao); externo(a); });
  $$("[data-whatsapp-exibicao]").forEach(function (el) { if (C.contato.whatsappExibicao) el.textContent = C.contato.whatsappExibicao; });
  if (C.contato.email) {
    $$("[data-email]").forEach(function (a) { a.href = "mailto:" + C.contato.email; });
    $$("[data-email-exibicao]").forEach(function (el) { el.textContent = C.contato.email; });
  }
  $$("[data-link]").forEach(function (a) {
    var chave = a.getAttribute("data-link"), url = (C.links || {})[chave];
    if (url) {
      a.href = url; externo(a);
      var rot = a.querySelector("span");
      if (a.dataset.rotuloAtivo && rot) rot.textContent = a.dataset.rotuloAtivo;
      return;
    }
    var msg = (C.mensagensAssunto || {})[chave];
    if (msg) { a.href = linkWhatsApp(msg); externo(a); }
  });
  $$("[data-rede]").forEach(function (a) {
    var url = (C.links || {})[a.getAttribute("data-rede")];
    if (url) { a.href = url; a.hidden = false; }
  });
  $$("[data-ano]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Menu ---------- */
  var botao = $("[data-menu-botao]"), menu = $("[data-menu]"), rotuloMenu = $(".menu-botao-texto");
  function fecharMenu() {
    if (!menu.classList.contains("aberto")) return;
    menu.classList.remove("aberto"); document.body.classList.remove("menu-aberto");
    botao.setAttribute("aria-expanded", "false"); rotuloMenu.textContent = "Menu";
  }
  botao.addEventListener("click", function () {
    var abrir = !menu.classList.contains("aberto");
    menu.classList.toggle("aberto", abrir); document.body.classList.toggle("menu-aberto", abrir);
    botao.setAttribute("aria-expanded", String(abrir)); rotuloMenu.textContent = abrir ? "Fechar" : "Menu";
    topo.classList.remove("oculto");
    if (abrir) { var p = $("a", menu); if (p) p.focus(); }
  });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", fecharMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("aberto")) { fecharMenu(); botao.focus(); } });
  window.matchMedia("(min-width: 960px)").addEventListener("change", function (m) { if (m.matches) fecharMenu(); });

  /* ---------- Títulos: palavras que emergem ---------- */
  if (mov) $$("[data-palavras]").forEach(function (el) {
    var i = 0, nos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) nos.push(w.currentNode);
    nos.forEach(function (no) {
      var frag = document.createDocumentFragment();
      no.textContent.split(/(\s+)/).forEach(function (parte) {
        if (!parte) return;
        if (/^\s+$/.test(parte)) { frag.appendChild(document.createTextNode(parte)); return; }
        var ext = document.createElement("span"), int = document.createElement("span");
        ext.className = "palavra"; int.textContent = parte; int.style.setProperty("--i", i++);
        ext.appendChild(int); frag.appendChild(ext);
      });
      no.parentNode.replaceChild(frag, no);
    });
  });

  /* ---------- Revelações ---------- */
  if (mov && "IntersectionObserver" in window) {
    var alvos = [".abertura > .texto-grande", ".abertura-dupla > div > .texto-grande", ".abertura-dupla > .texto-grande", ".cota", ".verbos li", ".cadeia li", ".desdobramentos p",
      ".dimensao", ".dimensao-eixo", ".manifesto-apoio", ".edu-intro > *", ".lista-dupla li", ".publico", ".publicos-nucleo", ".evolucao li", ".nota",
      ".esteira-nucleo", ".esteira-familia", ".capacidades li", ".caminho", ".caso-destaque-cabeca > p", ".trajetoria li", ".caso-conclusao", ".caso",
      ".territorios-lista li", ".movimentos-linha li", ".movimento-transversal", ".principios-lista li", ".citacao-assinada", ".sobre-texto p", ".repertorio li",
      ".sobre-retrato", ".livro", ".podcast-grade > *", ".inteligencias li", ".eco-lista li", ".passos li", ".formulario-bloco", ".sinais li", ".problema-diagrama", ".nota-clara", ".tripla", ".rodape-marca"];
    $$(alvos.join(",")).forEach(function (el) {
      if (el.closest(".hero")) return;
      el.setAttribute("data-revela", "");
      var irmaos = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty("--atraso", Math.min(irmaos, 8) * 70 + "ms");
    });
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); obs.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.06 });
    $$("[data-revela], [data-palavras], [data-publicos]").forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Assinatura ECI: estrutura isométrica (disperso → estruturado) ---------- */
  var NS = "http://www.w3.org/2000/svg";
  var CORES = ["#C9A876", "#C9A876", "#C9A876", "#C9A876", "#B08B4F", "#E8481F", "#3E9C8C", "#5E8FC6", "#EDE7DA"];
  function criaEstrutura(svg, semente) {
    var vb = svg.viewBox.baseVal, W = vb.width, H = vb.height;
    var C_ = +svg.dataset.colunas || 5, R = +svg.dataset.linhas || 5, cores = svg.hasAttribute("data-cores"), pilares = svg.hasAttribute("data-pilares");
    var s = semente || 11; function al() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    var dx = Math.min(W * 0.86 / (C_ + R - 2 || 1), H * 0.8 / ((C_ + R - 2) * 0.577 + (pilares ? 1.6 : 0)) / 1);
    var dy = dx * 0.577, alt = pilares ? dy * 1.6 : 0;
    var cx = W / 2 + (R - C_) * dx / 2, y0 = (H - ((C_ + R - 2) * dy + alt)) / 2;
    var gFaces = document.createElementNS(NS, "g"), gAr = document.createElementNS(NS, "g"), gNos = document.createElementNS(NS, "g");
    svg.appendChild(gFaces); svg.appendChild(gAr); svg.appendChild(gNos);
    var nos = [], idx = function (i, j) { return j * C_ + i; };
    for (var j = 0; j < R; j++) for (var i = 0; i < C_; i++) {
      var tx = cx + (i - j) * dx, ty = y0 + (i + j) * dy;
      var n = { tx: tx, ty: ty, sx: al() * W, sy: al() * H, sr: (al() - .5) * 120, atraso: al() * .38, x: 0, y: 0 };
      if (cores) {
        n.el = document.createElementNS(NS, "rect"); var t = 9 + al() * 7; n.t = t;
        n.el.setAttribute("width", t); n.el.setAttribute("height", t); n.el.setAttribute("rx", 1.5);
        n.el.setAttribute("class", "peca"); n.el.setAttribute("fill", CORES[Math.floor(al() * CORES.length)]);
      } else {
        n.el = document.createElementNS(NS, "circle"); n.el.setAttribute("r", al() < .2 ? 2.6 : 1.6); n.el.setAttribute("class", "no");
      }
      gNos.appendChild(n.el); nos.push(n);
    }
    var arestas = [];
    function liga(a, b, cls) {
      var l = document.createElementNS(NS, "line"); l.setAttribute("class", cls || "aresta"); gAr.appendChild(l);
      arestas.push({ a: a, b: b, el: l, pilar: cls === "pilar" });
    }
    for (j = 0; j < R; j++) for (i = 0; i < C_; i++) {
      if (i < C_ - 1) liga(nos[idx(i, j)], nos[idx(i + 1, j)]);
      if (j < R - 1) liga(nos[idx(i, j)], nos[idx(i, j + 1)]);
      if (pilares && (i === C_ - 1 || j === R - 1 || (i + j) % 3 === 0)) {
        var base = { tx: 0, ty: 0, x: 0, y: 0, ancora: nos[idx(i, j)] }; liga(nos[idx(i, j)], base, "pilar");
      }
    }
    var faces = [];
    for (j = 0; j < R - 1; j++) for (i = 0; i < C_ - 1; i++) if (al() < .16) {
      var f = document.createElementNS(NS, "polygon"); f.setAttribute("class", "face"); gFaces.appendChild(f);
      faces.push({ el: f, q: [nos[idx(i, j)], nos[idx(i + 1, j)], nos[idx(i + 1, j + 1)], nos[idx(i, j + 1)]] });
    }
    var ultimo = -1;
    function desenha(p) {
      if (Math.abs(p - ultimo) < .002) return; ultimo = p;
      nos.forEach(function (n) {
        var l = suave(limita((p - n.atraso) / (1 - .38), 0, 1)); n.l = l;
        n.x = n.sx + (n.tx - n.sx) * l; n.y = n.sy + (n.ty - n.sy) * l;
        if (cores) {
          var r = n.sr * (1 - l) + 45 * l;
          n.el.setAttribute("x", (n.x - n.t / 2).toFixed(1)); n.el.setAttribute("y", (n.y - n.t / 2).toFixed(1));
          n.el.setAttribute("transform", "rotate(" + r.toFixed(1) + " " + n.x.toFixed(1) + " " + n.y.toFixed(1) + ")");
        } else { n.el.setAttribute("cx", n.x.toFixed(1)); n.el.setAttribute("cy", n.y.toFixed(1)); n.el.setAttribute("opacity", (.35 + .65 * l).toFixed(2)); }
      });
      arestas.forEach(function (a) {
        var b = a.b; if (b.ancora) { b.x = b.ancora.x; b.y = b.ancora.y + alt; b.l = b.ancora.l; }
        var op = limita((Math.min(a.a.l, b.l) - .72) / .28, 0, 1) * (a.pilar ? .7 : 1);
        a.el.setAttribute("x1", a.a.x.toFixed(1)); a.el.setAttribute("y1", a.a.y.toFixed(1));
        a.el.setAttribute("x2", b.x.toFixed(1)); a.el.setAttribute("y2", b.y.toFixed(1));
        a.el.setAttribute("stroke-opacity", op.toFixed(2));
      });
      faces.forEach(function (f) {
        var op = limita((p - .88) / .12, 0, 1) * .09;
        f.el.setAttribute("points", f.q.map(function (n) { return n.x.toFixed(1) + "," + n.y.toFixed(1); }).join(" "));
        f.el.setAttribute("fill-opacity", op.toFixed(3));
      });
    }
    return { desenha: desenha, svg: svg };
  }

  var estruturas = $$("[data-estrutura]").map(function (svg, k) {
    var e = criaEstrutura(svg, 17 + k * 31); e.modo = svg.dataset.modo; e.visivel = false; return e;
  });
  estruturas.forEach(function (e) {
    if (!mov) { e.desenha(1); return; }
    if (e.modo === "auto") {
      e.desenha(0); var t0 = null;
      var anima = function (t) { if (!t0) t0 = t; var p = limita((t - t0 - 250) / 2800, 0, 1); e.desenha(p); if (p < 1) requestAnimationFrame(anima); };
      requestAnimationFrame(anima);
    } else e.desenha(0);
  });
  if (mov && "IntersectionObserver" in window) {
    var obsE = new IntersectionObserver(function (es) {
      es.forEach(function (x) { estruturas.forEach(function (e) { if (e.svg === x.target) e.visivel = x.isIntersecting; }); });
      agenda();
    });
    estruturas.forEach(function (e) { if (e.modo === "rolagem") obsE.observe(e.svg); });
  }

  /* ---------- Trilho de construção (desktop largo) ---------- */
  var trilho = $("[data-trilho]"), progTrilho = $("[data-trilho-progresso]");
  var secoes = $$("main > section[id]"), nosTrilho = [];
  if (trilho) secoes.forEach(function (s, k) {
    var n = document.createElement("span"); n.className = "trilho-no"; n.style.top = (k / (secoes.length - 1) * 100) + "%";
    trilho.appendChild(n); nosTrilho.push(n);
  });

  /* ---------- Rolagem: um único laço sincronizado ---------- */
  var topo = $("[data-topo]"), flutuante = $("[data-flutuante]"), contato = $("#contato");
  var cadeia = $("[data-cadeia]"), cadeiaProg = $("[data-cadeia-progresso]"), cadeiaItens = $$(".cadeia li");
  var barra = $("[data-estrutura-barra]"), diagramaProblema = $(".problema-diagrama svg");
  var paralaxes = $$("[data-parallax]");
  var menuLinks = $$(".menu a[href^='#']"), mapa = {};
  menuLinks.forEach(function (a) { mapa[a.getAttribute("href").slice(1)] = a; });
  var alias = { problema: "inicio", esteiras: "educacional", empresarial: "educacional", metodo: "projetos", filosofia: "livros", contato: "contato" };
  var yAnterior = 0, pendente = false;

  function progressoDe(el, inicio, faixa) {
    var r = el.getBoundingClientRect(), vh = window.innerHeight;
    return limita((vh * inicio - r.top) / (vh * faixa), 0, 1);
  }
  function quadro() {
    pendente = false;
    var y = window.scrollY, vh = window.innerHeight;
    topo.classList.toggle("rolado", y > 24);
    if (!menu.classList.contains("aberto")) topo.classList.toggle("oculto", y > yAnterior && y > vh * .8);
    yAnterior = y;
    var rc = contato.getBoundingClientRect();
    flutuante.classList.toggle("visivel", y > vh * .9 && rc.top > vh * .6);

    // seção ativa
    var atual = null;
    secoes.forEach(function (s, k) {
      var r = s.getBoundingClientRect(); if (r.top < vh * .5) atual = s;
      if (nosTrilho[k]) nosTrilho[k].classList.toggle("ativo", r.top < vh * .5);
    });
    if (atual) {
      var id = alias[atual.id] || atual.id;
      menuLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
      if (mapa[id]) mapa[id].setAttribute("aria-current", "true");
    }
    if (progTrilho) progTrilho.style.setProperty("--p", limita(y / (document.documentElement.scrollHeight - vh), 0, 1).toFixed(4));

    if (!mov) return;
    estruturas.forEach(function (e) {
      if (e.modo !== "rolagem" || !e.visivel) return;
      var p = progressoDe(e.svg, .95, .7); e.desenha(p);
      if (e.svg === diagramaProblema && barra) barra.parentNode.style.setProperty("--p", p.toFixed(3)), barra.style.setProperty("--p", p.toFixed(3));
    });
    if (cadeia) {
      var r = cadeia.getBoundingClientRect(), largo = window.innerWidth >= 960;
      var pc = largo ? limita((vh * .8 - r.top) / (vh * .45), 0, 1) : limita((vh * .7 - r.top) / (r.height), 0, 1);
      cadeiaProg.style.setProperty("--p", pc.toFixed(3));
      cadeiaItens.forEach(function (li, k) { li.classList.toggle("ativo", pc >= (largo ? k / (cadeiaItens.length - 1) - .001 : k / cadeiaItens.length)); });
    }
    paralaxes.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      var f = +el.dataset.parallax, d = (r.top + r.height / 2 - vh / 2) * -f;
      if (el.closest(".hero")) d = Math.min(0, -y * f) * -1;
      el.style.transform = "translate3d(0," + d.toFixed(1) + "px,0)";
    });
  }
  function agenda() { if (!pendente) { pendente = true; requestAnimationFrame(quadro); } }
  window.addEventListener("scroll", agenda, { passive: true });
  window.addEventListener("resize", agenda);
  quadro();
  if (!mov) { cadeiaItens.forEach(function (li) { li.classList.add("ativo"); }); if (barra) barra.style.setProperty("--p", 1); }

  /* ---------- Microinterações (somente ponteiro fino e com movimento) ---------- */
  if (mov && ponteiroFino) {
    // Luz do hero acompanha o ponteiro
    var hero = $("[data-hero]"), alvo = { x: 72, y: 28 }, atual = { x: 72, y: 28 }, luzAtiva = false;
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect(); alvo.x = (e.clientX - r.left) / r.width * 100; alvo.y = (e.clientY - r.top) / r.height * 100;
      if (!luzAtiva) { luzAtiva = true; requestAnimationFrame(luz); }
    });
    function luz() {
      atual.x += (alvo.x - atual.x) * .08; atual.y += (alvo.y - atual.y) * .08;
      hero.style.setProperty("--mx", atual.x.toFixed(2) + "%"); hero.style.setProperty("--my", atual.y.toFixed(2) + "%");
      if (Math.abs(alvo.x - atual.x) + Math.abs(alvo.y - atual.y) > .1) requestAnimationFrame(luz); else luzAtiva = false;
    }
    // Botões magnéticos
    $$("[data-magnetico]").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        b.style.transform = "translate(" + (x * .18).toFixed(1) + "px," + (y * .3).toFixed(1) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
    // Livros inclinam com o ponteiro
    $$("[data-inclina]").forEach(function (l) {
      l.addEventListener("pointermove", function (e) {
        var r = l.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        l.style.setProperty("--ry", (-4 + x * 22).toFixed(1) + "deg"); l.style.setProperty("--rx", (-y * 12).toFixed(1) + "deg");
      });
      l.addEventListener("pointerleave", function () { l.style.removeProperty("--ry"); l.style.removeProperty("--rx"); });
    });
  }

  /* ---------- Formulário → WhatsApp ---------- */
  var form = $("[data-formulario]");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = form.nome.value.trim(), erro = $("[data-erro]", form);
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    var partes = ["Olá, Orlando. Meu nome é " + nome + "."];
    if (form.empresa.value.trim()) partes.push("Empresa/atuação: " + form.empresa.value.trim() + ".");
    partes.push("Quero conversar sobre: " + form.interesse.value + ".");
    if (form.mensagem.value.trim()) partes.push("Contexto: " + form.mensagem.value.trim());
    window.open(linkWhatsApp(partes.join("\n")), "_blank", "noopener");
  });

  /* =====================================================================
     v1.4.0 · Canais oficiais (rodapé e contato)
     ===================================================================== */
  (function canais() {
    var urls = {
      instagram: (C.links || {}).instagram,
      linkedin: (C.links || {}).linkedin,
      youtube: (C.links || {}).youtube,
      whatsapp: C.contato.whatsapp ? linkWhatsApp(C.contato.mensagemPadrao) : "",
      email: C.contato.email ? "mailto:" + C.contato.email : ""
    };
    $$("[data-canal]").forEach(function (li) {
      var c = li.getAttribute("data-canal"), url = urls[c], a = $("a", li);
      if (!url) return;
      a.href = url;
      if (c !== "email") externo(a);
      li.hidden = false;
    });
    var acompanhe = $("[data-acompanhe]");
    if (acompanhe && $$("[data-canal]:not([hidden])", acompanhe).length) acompanhe.hidden = false;
    if (C.artigos && C.artigos.ativo) $$("[data-menu-artigos]").forEach(function (a) { a.hidden = false; });
  })();

  /* =====================================================================
     v1.4.0 · ECI na prática: projetos, depoimentos e vídeos
     Renderiza somente itens com autorizado === true e publico === true.
     ===================================================================== */
  (function evidencias() {
    var E = window.OC_EVIDENCIAS || {};
    var publicos = function (l) {
      return (Array.isArray(l) ? l : []).filter(function (i) { return i && i.autorizado === true && i.publico === true; })
        .sort(function (a, b) { return (a.ordem || 99) - (b.ordem || 99); });
    };
    var projetos = publicos(E.projetos), depoimentos = publicos(E.depoimentos), videos = publicos(E.videos);
    var secao = $("[data-pratica]");
    if (!secao || !(projetos.length || depoimentos.length || videos.length)) return;

    var esc = function (t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; };
    var registroVideos = [];
    var ESTAGIOS = { concluido: "Projeto concluído", entregue: "Entrega realizada", andamento: "Em andamento", implantacao: "Em implantação", piloto: "Piloto", anterior: "Experiência profissional anterior" };
    var estagio = function (e) { return e ? '<span class="estagio">' + esc(ESTAGIOS[e] || e) + "</span>" : ""; };

    function thumbVideo(v) {
      if (v.thumb) return v.thumb;
      if (v.fonte === "youtube" && v.youtubeId) return "https://i.ytimg.com/vi/" + encodeURIComponent(v.youtubeId) + "/maxresdefault.jpg";
      return "";
    }
    // Miniatura local em .webp: oferece também a versão -640 para telas menores
    function srcsetThumb(th) {
      if (!/\.webp$/.test(th) || /-640\.webp$/.test(th)) return "";
      var p = th.replace(/\.webp$/, "-640.webp");
      return ' srcset="' + esc(p) + ' 640w, ' + esc(th) + ' 1280w" sizes="(min-width: 960px) 60vw, 100vw"';
    }
    function botaoVideo(v, classe) {
      var i = registroVideos.push(v) - 1, th = thumbVideo(v);
      return '<button type="button" class="video-thumb ' + (classe || "") + (v.formato === "vertical" ? " vertical" : "") + '" data-video-idx="' + i + '" aria-label="Assistir: ' + esc(v.titulo || "vídeo") + '">' +
        (th ? '<img src="' + esc(th) + '"' + srcsetThumb(th) + ' alt="" loading="lazy" decoding="async"' + (th.indexOf("i.ytimg.com") > -1 ? ' onerror="this.onerror=null;this.src=this.src.replace(\'maxresdefault\',\'hqdefault\')"' : "") + '>' : "") +
        '<span class="video-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 7v10l8-5z"/></svg></span>' +
        (v.duracao ? '<span class="video-duracao">' + esc(v.duracao) + "</span>" : "") + "</button>";
    }
    function midia(ev, classe) {
      if (!ev) return "";
      if (ev.tipo === "video") return botaoVideo(ev, classe);
      if (ev.tipo === "imagem" && ev.src) return '<figure class="evidencia-img ' + (classe || "") + '"><img src="' + esc(ev.src) + '" alt="' + esc(ev.alt || "") + '" loading="lazy" decoding="async">' + (ev.legenda ? "<figcaption>" + esc(ev.legenda) + "</figcaption>" : "") + "</figure>";
      return "";
    }

    // Projeto em destaque + complementares
    if (projetos.length) {
      var dest = projetos.filter(function (p) { return p.destaque; })[0] || projetos[0];
      var ev = Array.isArray(dest.evidencias) ? dest.evidencias.filter(function (e) { return e && e.autorizado !== false; }) : [];
      var mat = Array.isArray(dest.materializacao) && dest.materializacao.length ? "<div><dt>O que passou a existir</dt><dd><ul class='materializacao'>" + dest.materializacao.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul></dd></div>" : "";
      $("[data-pratica-destaque]", secao).innerHTML =
        '<article class="pratica-destaque">' +
          (ev.length ? '<div class="pd-midia">' + midia(ev[0], "principal") + "</div>" : "") +
          '<div class="pd-texto">' +
            '<p class="caso-setor">' + esc([dest.segmento, dest.natureza].filter(Boolean).join(" · ")) + "</p>" +
            '<h4 class="pd-titulo">' + esc(dest.titulo) + "</h4>" +
            '<dl class="pd-ficha">' +
              (dest.contexto ? "<div><dt>Contexto</dt><dd>" + esc(dest.contexto) + "</dd></div>" : "") +
              (dest.intervencao ? "<div><dt>Intervenção</dt><dd>" + esc(dest.intervencao) + "</dd></div>" : "") +
              mat +
              "<div><dt>Estágio</dt><dd>" + estagio(dest.estagio) + (dest.periodo ? ' <span class="pd-periodo">' + esc(dest.periodo) + "</span>" : "") + "</dd></div>" +
            "</dl>" +
          "</div>" +
          (ev.length > 1 ? '<div class="pd-galeria">' + ev.slice(1, 5).map(function (e) { return midia(e, "mini"); }).join("") + "</div>" : "") +
        "</article>";
      var resto = projetos.filter(function (p) { return p !== dest; });
      $("[data-pratica-complementares]", secao).innerHTML = resto.map(function (p, k) {
        return '<article class="pc-item"><span class="pc-n">' + String(k + 1).padStart(2, "0") + '</span><div><p class="pc-setor">' + esc(p.segmento || "") + "</p><h4>" + esc(p.titulo) + "</h4>" + (p.contexto ? "<p>" + esc(p.contexto) + "</p>" : "") + "</div><div class='pc-estagio'>" + estagio(p.estagio) + "</div></article>";
      }).join("");
    }

    // Depoimentos — trecho só quando literal e validado; senão, descrição factual (sem citação).
    // ambito: "eci" (padrão) | "trajetoria" (registros anteriores à formalização da ECI).
    function cartaoDepoimento(d) {
      return '<figure class="depoimento' + (d.trecho ? "" : " sem-trecho") + '">' +
        (d.video ? '<div class="depoimento-video">' + botaoVideo(d.video) + "</div>" : (d.foto ? '<img class="depoimento-foto" src="' + esc(d.foto) + '" alt="" loading="lazy" decoding="async">' : "")) +
        (d.trecho ? "<blockquote><p>" + esc(d.trecho) + "</p></blockquote>" : "") +
        (!d.trecho && d.descricao ? '<p class="depoimento-desc">' + esc(d.descricao) + "</p>" : "") +
        "<figcaption><strong>" + esc(d.nome) + "</strong><span>" + esc([d.cargo, d.organizacao].filter(Boolean).join(" · ")) + "</span>" +
        (d.projeto || d.segmento ? '<span class="depoimento-ctx">' + esc([d.segmento, d.projeto].filter(Boolean).join(" · ")) + "</span>" : "") +
        "</figcaption></figure>";
    }
    // Composição: com 3 ou mais, o primeiro (ordem 1) vira destaque em largura total;
    // os demais seguem 2 por linha e, se sobrar um, ele fica centralizado.
    function compor(lista) {
      var n = lista.length;
      return lista.map(function (d, i) {
        var html = cartaoDepoimento(d), extra = "";
        if (n >= 3 && i === 0) extra = " destaque";
        else if (i === n - 1 && ((n >= 3 ? n - 1 : n) % 2 === 1) && n > 1) extra = " centro";
        return extra ? html.replace('class="depoimento', 'class="depoimento' + extra) : html;
      }).join("");
    }
    var depEci = depoimentos.filter(function (d) { return d.ambito !== "trajetoria"; });
    var depTraj = depoimentos.filter(function (d) { return d.ambito === "trajetoria"; });
    if (depEci.length) {
      $("[data-depoimentos-lista]", secao).innerHTML = compor(depEci);
      $("[data-depoimentos]", secao).hidden = false;
    }
    if (depTraj.length) {
      $("[data-trajetoria-lista]", secao).innerHTML = compor(depTraj);
      $("[data-depo-trajetoria]", secao).hidden = false;
    }

    // Vídeos — categoria: "bastidores" | "conversas" | (vazio = geral). Grupo sem itens não aparece.
    var grupos = [["bastidores", "[data-videos-bastidores]"], ["conversas", "[data-videos-conversas]"], ["", "[data-videos]"]];
    grupos.forEach(function (g) {
      var lista = videos.filter(function (v) { return (v.categoria || "") === g[0] || (g[0] === "" && ["bastidores", "conversas"].indexOf(v.categoria) < 0); });
      if (!lista.length) return;
      var bloco = $(g[1], secao);
      $(".videos-lista", bloco).innerHTML = lista.map(function (v) {
        return '<article class="video-item">' + botaoVideo(v) + '<h4>' + esc(v.titulo) + "</h4>" + (v.descricao ? "<p>" + esc(v.descricao) + "</p>" : "") + "</article>";
      }).join("");
      bloco.hidden = false;
    });
    secao.hidden = false;

    // Dados estruturados VideoObject (somente com os campos exigidos presentes)
    var base = location.origin && location.origin.indexOf("http") === 0 ? location.origin : "https://orlandocarvalho.com.br";
    var abs = function (u) { try { return new URL(u, base + "/").href; } catch (e) { return u; } };
    var vids = registroVideos.filter(function (v) { return v.titulo && v.descricao && thumbVideo(v) && v.dataPublicacao && (v.youtubeId || v.arquivo); });
    if (vids.length) {
      var s = document.createElement("script"); s.type = "application/ld+json";
      s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": vids.map(function (v) {
        var o = { "@type": "VideoObject", name: v.titulo, description: v.descricao, thumbnailUrl: abs(thumbVideo(v)), uploadDate: v.dataPublicacao, inLanguage: "pt-BR" };
        if (v.youtubeId) o.embedUrl = "https://www.youtube-nocookie.com/embed/" + v.youtubeId; else o.contentUrl = abs(v.arquivo);
        if (v.duracaoISO) o.duration = v.duracaoISO;
        return o;
      }) });
      document.head.appendChild(s);
    }

    // Modal de vídeo: player externo só é carregado após o clique
    var modal = $("[data-video-modal]"), palco = $("[data-video-palco]"), legenda = $("[data-video-legenda]"), origem = null;
    function abrir(v, botao) {
      origem = botao;
      palco.className = "video-palco" + (v.formato === "vertical" ? " vertical" : "");
      if (v.fonte === "youtube" && v.youtubeId) {
        palco.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.youtubeId) + '?autoplay=1&rel=0&modestbranding=1" title="' + esc(v.titulo || "Vídeo") + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
      } else if (v.arquivo) {
        palco.innerHTML = '<video controls autoplay playsinline preload="metadata"' + (thumbVideo(v) ? ' poster="' + esc(thumbVideo(v)) + '"' : "") + '><source src="' + esc(v.arquivo) + '" type="video/mp4">' +
          (v.legendas ? '<track kind="captions" src="' + esc(v.legendas) + '" srclang="pt" label="Português" default>' : "") + "</video>";
      } else return;
      legenda.innerHTML = esc(v.titulo || "") + (v.youtubeId ? ' · <a href="https://www.youtube.com/watch?v=' + encodeURIComponent(v.youtubeId) + '" target="_blank" rel="noopener">Assistir no YouTube</a>' : "") + (v.transcricao ? ' · <a href="' + esc(v.transcricao) + '" target="_blank" rel="noopener">Transcrição</a>' : "");
      modal.setAttribute("aria-label", v.titulo || "Vídeo");
      if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
      document.body.classList.add("menu-aberto");
      $("[data-video-fechar]").focus();
    }
    function limpar() { palco.innerHTML = ""; document.body.classList.remove("menu-aberto"); if (origem) origem.focus(); }
    modal.addEventListener("close", limpar);
    $("[data-video-fechar]").addEventListener("click", function () { modal.close(); });
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
    secao.addEventListener("click", function (e) {
      var b = e.target.closest("[data-video-idx]"); if (!b) return;
      abrir(registroVideos[+b.getAttribute("data-video-idx")], b);
    });
  })();

})();

/* =====================================================================
   v1.5.0 · Apresentação Institucional ECI: captura, download e WhatsApp (PPD-31)
   Fluxo: valida → registra no servidor (/api/lead) → só então libera o PDF
   e abre a conversa no WhatsApp com mensagem pronta (enviar é opcional).
   Nenhum dado pessoal vai para analytics, URLs ou armazenamento do navegador.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.OC_CONFIG || {}, M = (C.materiais || {}).eci;
  var secao = document.getElementById("apresentacao-eci");
  var form = document.querySelector('[data-form-material="eci"]');
  if (!secao || !form) return;
  if (!M || !M.ativo) { secao.hidden = true; return; }

  var pronto = document.querySelector("[data-material-pronto]");
  var erro = form.querySelector("[data-erro]");
  var botao = form.querySelector('button[type="submit"]');
  var linkBaixar = document.querySelector("[data-material-baixar]");
  var linkWhats = document.querySelector("[data-material-whatsapp]");
  var inicio = 0, ocupado = false;

  // Indicadores sem dados pessoais (dataLayer e Vercel Analytics, se existirem)
  function registra(evento, dados) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: evento, material: M.id }, dados || {}));
      if (typeof window.va === "function") window.va("event", { name: evento, data: Object.assign({ material: M.id }, dados || {}) });
    } catch (e) {}
  }

  // Miniatura e páginas vêm da configuração central
  var mini = document.querySelector("[data-material-miniatura]");
  if (mini && M.miniatura && mini.getAttribute("src").indexOf(M.miniatura.replace(/^\//, "")) < 0) {
    mini.src = M.miniatura; mini.removeAttribute("srcset");
  }
  var pg = document.querySelector("[data-material-paginas]");
  if (pg && M.paginas) pg.textContent = M.paginas;

  // Parâmetros de campanha: somente as 5 chaves UTM
  var utm = {};
  try {
    var q = new URLSearchParams(location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) {
      var v = q.get(k); if (v) utm[k] = v.slice(0, 80);
    });
  } catch (e) {}

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { registra("eci_presentation_view"); io.disconnect(); }
    }, { threshold: .35 });
    io.observe(secao);
  }
  form.addEventListener("focusin", function () {
    if (!inicio) { inicio = Date.now(); registra("eci_form_start"); }
  });

  // Máscara: Brasil "(21) 98346-1734"; com "+" no início, formato internacional livre
  var whats = form.whatsapp;
  whats.addEventListener("input", function () {
    var v = whats.value;
    if (/^\s*(\+|00)/.test(v)) { whats.value = "+" + v.replace(/\D/g, "").replace(/^00/, "").slice(0, 15); return; }
    var d = v.replace(/\D/g, "").replace(/^0+/, "").slice(0, 11), f = d;
    if (d.length > 2) f = "(" + d.slice(0, 2) + ") " + d.slice(2);
    if (d.length > 6) f = "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(d.length - 4);
    whats.value = f;
  });

  // Mesmas regras do servidor (a validação definitiva acontece lá)
  function nomeOk(n) {
    try { return n.length >= 2 && n.length <= 80 && new RegExp("^[\\p{L}][\\p{L}\\p{M} .'’-]*$", "u").test(n); }
    catch (e) { return n.length >= 2 && n.length <= 80; }
  }
  function whatsOk(bruto) {
    var s = String(bruto || "").trim(), d = s.replace(/\D/g, "");
    if (s.charAt(0) === "+") return d.indexOf("55") === 0 ? (d.length === 12 || d.length === 13) : (d.length >= 8 && d.length <= 15);
    d = d.replace(/^0+/, "");
    if ((d.length === 12 || d.length === 13) && d.indexOf("55") === 0) d = d.slice(2);
    return (d.length === 10 || (d.length === 11 && d.charAt(2) === "9")) && /^[1-9][1-9]/.test(d);
  }
  function mostraErro(msg, campo) {
    erro.textContent = msg; erro.hidden = false;
    if (campo) { campo.setAttribute("aria-invalid", "true"); campo.focus(); }
  }
  [form.nome, whats].forEach(function (c) { c.addEventListener("input", function () { c.removeAttribute("aria-invalid"); erro.hidden = true; }); });

  var MENSAGENS = {
    nome: "Informe seu nome para continuar.",
    whatsapp: "Confira o WhatsApp: informe DDD e número (ou + e o código do país).",
    limite: "Recebemos muitas tentativas em pouco tempo. Aguarde alguns minutos e tente de novo.",
    rede: "Não foi possível conectar. Verifique sua internet e tente novamente.",
    padrao: "Não conseguimos registrar seu cadastro agora. Tente novamente em instantes ou fale pelo WhatsApp."
  };

  function linkConversa(nome) {
    var n = String(C.contato && C.contato.whatsapp || "").replace(/\D/g, "");
    var texto = (M.mensagemWhatsApp || "").replace("{nome}", nome);
    return "https://wa.me/" + n + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }

  function libera(arquivo, nome, janela) {
    var url = arquivo || M.arquivo, wa = linkConversa(nome);
    linkBaixar.href = url; linkBaixar.setAttribute("download", M.nomeDownload || "");
    linkWhats.href = wa;
    form.hidden = true; pronto.hidden = false; pronto.focus({ preventScroll: true });
    registra("eci_lead_created");
    // Download automático; o botão "Baixar PDF agora" fica como alternativa
    try { linkBaixar.click(); registra("eci_download_requested", { modo: "automatico" }); } catch (e) {}
    // Em seguida, a conversa no WhatsApp (na janela aberta no clique)
    setTimeout(function () {
      if (janela && !janela.closed) {
        try { janela.location.href = wa; registra("eci_whatsapp_click", { modo: "automatico" }); } catch (e) {}
      }
    }, 900);
  }

  linkBaixar.addEventListener("click", function (e) { if (e.isTrusted) registra("eci_download_requested", { modo: "botao" }); });
  linkWhats.addEventListener("click", function () { registra("eci_whatsapp_click", { modo: "botao" }); });

  function janelaAguardando() {
    var j = null;
    try {
      j = window.open("", "_blank");
      if (j) {
        j.document.write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Abrindo o WhatsApp…</title>' +
          '<body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#090D14;color:#C9A876;font:16px system-ui,sans-serif">Abrindo o WhatsApp…</body>');
        j.document.close();
      }
    } catch (e) { j = null; }
    return j;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (ocupado) return;
    var nome = form.nome.value.replace(/\s+/g, " ").trim();
    if (!nomeOk(nome)) { registra("eci_form_error", { campo: "nome" }); return mostraErro(MENSAGENS.nome, form.nome); }
    if (!whatsOk(whats.value)) { registra("eci_form_error", { campo: "whatsapp" }); return mostraErro(MENSAGENS.whatsapp, whats); }
    erro.hidden = true;

    ocupado = true; botao.setAttribute("aria-busy", "true");
    var rotulo = botao.querySelector("span"), original = rotulo.textContent;
    rotulo.textContent = "Registrando…";
    var janela = janelaAguardando();   // aberta ainda no clique, para o navegador não bloquear

    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: nome, whatsapp: whats.value, consentimento: !!form.consentimento.checked,
        material: M.id, origem: location.pathname + "#apresentacao-eci", utm: utm,
        site: form.site.value, t: inicio ? Date.now() - inicio : 0
      })
    }).then(function (r) {
      return r.json().catch(function () { return { ok: false }; }).then(function (j) { j.status = r.status; return j; });
    }).then(function (j) {
      if (j && j.ok) return libera(j.arquivo, nome, janela);
      if (janela) janela.close();
      registra("eci_form_error", { campo: j && j.erro ? j.erro : "servidor" });
      mostraErro(MENSAGENS[j && j.erro] || MENSAGENS.padrao, j && (j.erro === "nome" ? form.nome : j.erro === "whatsapp" ? whats : null));
    }).catch(function () {
      if (janela) janela.close();
      registra("eci_form_error", { campo: "rede" });
      mostraErro(MENSAGENS.rede);
    }).then(function () {
      ocupado = false; botao.removeAttribute("aria-busy"); rotulo.textContent = original;
    });
  });
})();
