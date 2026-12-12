(function () {
  const $ = (id) => document.getElementById(id);

  // ---------- Textos básicos ----------
  document.title = "Para " + CONFIG.nomeDela + " 💖";
  $("heroNome").textContent = CONFIG.nomeDela;
  $("heroSub").textContent = CONFIG.subtitulo;
  $("cartaTitulo").textContent = CONFIG.cartaTitulo;
  $("cartaTexto").textContent = CONFIG.cartaTexto.replace(/\\n/g, "\n");
  $("cartaAssinatura").textContent = CONFIG.cartaAssinatura;
  $("btnAmor").textContent = CONFIG.botaoFinal;

  // ---------- Helpers ----------
  function placeholder(texto) {
    const d = document.createElement("div");
    d.className = "placeholder";
    d.innerHTML = "<b>📷</b><span>" + texto + "</span>";
    return d;
  }

  // ---------- Mensagens ----------
  CONFIG.mensagens.forEach((m) => {
    const div = document.createElement("div");
    div.className = "msg reveal";
    div.textContent = m;
    $("mensagens").appendChild(div);
  });

  // ---------- Galeria (fotos + vídeos) ----------
  const G = CONFIG.galeria;
  const galeriaEl = $("galeria");
  const lb = $("lightbox");
  const palco = $("lbPalco");

  // Monta a lista na ordem: foto 1..N, com os vídeos encaixados depois da foto escolhida
  function montarLista() {
    const lista = [];
    const vids = {};
    (CONFIG.videos || []).forEach((v) => {
      const k = Math.min(v.depoisDaFoto || G.quantidade, G.quantidade);
      (vids[k] = vids[k] || []).push(v);
    });
    for (let n = 1; n <= G.quantidade; n++) {
      lista.push({ tipo: "foto", n: n, legenda: (G.legendas && G.legendas[n]) || "" });
      (vids[n] || []).forEach((v) =>
        lista.push({ tipo: "video", src: v.src, capa: v.capa, legenda: v.legenda || "" })
      );
    }
    return lista;
  }
  const itens = montarLista();

  // Carrega a foto testando jpg, jpeg, png, webp... até achar
  function carregarFoto(img, it, aoFalhar) {
    if (it.src) { img.src = it.src; return; }
    const exts = G.extensoes.slice();
    img.onload = () => { it.src = img.getAttribute("src"); };
    img.onerror = () => {
      if (exts.length) img.src = G.pasta + G.prefixo + it.n + "." + exts.shift();
      else { it.falhou = true; aoFalhar(); }
    };
    img.src = G.pasta + G.prefixo + it.n + "." + exts.shift();
  }

  function marcarVazio(it, thumb, emoji, texto) {
    it.falhou = true;
    if (G.esconderFaltando) { thumb.remove(); return; }
    thumb.innerHTML = "";
    thumb.classList.add("vazio");
    const p = placeholder(texto);
    p.querySelector("b").textContent = emoji;
    thumb.appendChild(p);
  }

  itens.forEach((it, idx) => {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "thumb";
    thumb.style.animationDelay = (idx % 12) * 40 + "ms";
    thumb.setAttribute("aria-label", it.legenda || (it.tipo === "video" ? "Vídeo" : "Foto " + it.n));

    if (it.tipo === "foto") {
      const img = document.createElement("img");
      img.alt = it.legenda || "Foto nossa";
      img.loading = "lazy";
      thumb.appendChild(img);
      carregarFoto(img, it, () =>
        marcarVazio(it, thumb, "📷", "Coloque sua foto aqui<br>" + G.prefixo + it.n)
      );
    } else {
      const v = document.createElement("video");
      v.muted = true;
      v.playsInline = true;
      v.preload = "metadata";
      if (it.capa) v.poster = it.capa;
      v.src = it.src + (it.capa ? "" : "#t=0.1");
      v.addEventListener("error", () =>
        marcarVazio(it, thumb, "🎥", "Coloque seu vídeo aqui<br>" + it.src)
      );
      thumb.appendChild(v);
      const play = document.createElement("span");
      play.className = "play";
      play.textContent = "▶";
      thumb.appendChild(play);
    }

    thumb.addEventListener("click", () => { if (!it.falhou) abrirLb(it); });
    it.el = thumb;
    galeriaEl.appendChild(thumb);
  });

  // ---------- Visualizador em tela cheia ----------
  let lista = [];
  let atual = -1;

  function limparPalco() {
    const v = palco.querySelector("video");
    if (v) v.pause();
    palco.innerHTML = "";
  }

  function mostrar() {
    limparPalco();
    const it = lista[atual];
    if (!it) return;

    if (it.tipo === "foto") {
      const img = document.createElement("img");
      img.alt = it.legenda || "Foto nossa";
      palco.appendChild(img);
      carregarFoto(img, it, () => {
        palco.innerHTML = "";
        palco.appendChild(placeholder("Foto não encontrada<br>" + G.prefixo + it.n));
      });
    } else {
      const v = document.createElement("video");
      v.controls = true;
      v.playsInline = true;
      v.autoplay = true;
      if (it.capa) v.poster = it.capa;
      v.src = it.src;
      v.addEventListener("play", () => { if (tocando) audio.pause(); });
      v.addEventListener("pause", () => { if (tocando) audio.play().catch(() => {}); });
      v.addEventListener("error", () => {
        palco.innerHTML = "";
        palco.appendChild(placeholder("Vídeo não encontrado<br>" + it.src));
      });
      palco.appendChild(v);
    }
    $("lbLegenda").textContent = it.legenda || "";
    $("lbContador").textContent = atual + 1 + " / " + lista.length;
  }

  function abrirLb(it) {
    lista = itens.filter((x) => !x.falhou);
    atual = lista.indexOf(it);
    mostrar();
    lb.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function fecharLb() {
    limparPalco();
    lb.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function mover(d) {
    if (!lista.length) return;
    atual = (atual + d + lista.length) % lista.length;
    mostrar();
  }

  $("lbFechar").addEventListener("click", fecharLb);
  $("lbPrev").addEventListener("click", () => mover(-1));
  $("lbNext").addEventListener("click", () => mover(1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target === palco) fecharLb(); });

  document.addEventListener("keydown", (e) => {
    if (lb.classList.contains("hidden")) return;
    if (e.key === "Escape") fecharLb();
    else if (e.key === "ArrowLeft") mover(-1);
    else if (e.key === "ArrowRight") mover(1);
  });

  // Deslizar para os lados no celular
  let tx = 0, ty = 0, tIgnorar = false;
  lb.addEventListener("touchstart", (e) => {
    tx = e.touches[0].clientX;
    ty = e.touches[0].clientY;
    tIgnorar = e.target.tagName === "VIDEO"; // não atrapalha a barra do vídeo
  }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (tIgnorar) return;
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) mover(dx < 0 ? 1 : -1);
  }, { passive: true });

  // ---------- Motivos ----------
  CONFIG.motivos.forEach((m) => {
    const li = document.createElement("li");
    li.className = "reveal";
    li.textContent = m;
    $("motivos").appendChild(li);
  });

  // ---------- Revelar ao rolar ----------
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal, .bloco .titulo, .contador, .carta").forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });

  // ---------- Contador ----------
  const inicio = new Date(CONFIG.inicioNamoro);
  function atualizar() {
    const agora = new Date();
    let anos = agora.getFullYear() - inicio.getFullYear();
    let meses = agora.getMonth() - inicio.getMonth();
    let dias = agora.getDate() - inicio.getDate();
    let horas = agora.getHours() - inicio.getHours();
    let min = agora.getMinutes() - inicio.getMinutes();
    let seg = agora.getSeconds() - inicio.getSeconds();
    if (seg < 0) { seg += 60; min--; }
    if (min < 0) { min += 60; horas--; }
    if (horas < 0) { horas += 24; dias--; }
    if (dias < 0) {
      const mesAnterior = new Date(agora.getFullYear(), agora.getMonth(), 0).getDate();
      dias += mesAnterior; meses--;
    }
    if (meses < 0) { meses += 12; anos--; }
    $("cAnos").textContent = Math.max(anos, 0);
    $("cMeses").textContent = Math.max(meses, 0);
    $("cDias").textContent = Math.max(dias, 0);
    $("cHoras").textContent = Math.max(horas, 0);
    $("cMin").textContent = Math.max(min, 0);
    $("cSeg").textContent = Math.max(seg, 0);
  }
  atualizar();
  setInterval(atualizar, 1000);

  // ---------- Corações flutuando ----------
  const emojis = ["❤", "💖", "💗", "💕", "🌹", "💘"];
  function coracao() {
    const h = document.createElement("span");
    h.className = "heart-float";
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 14 + Math.random() * 26 + "px";
    const dur = 7 + Math.random() * 8;
    h.style.animationDuration = dur + "s";
    $("hearts").appendChild(h);
    setTimeout(() => h.remove(), dur * 1000);
  }
  setInterval(coracao, 700);

  // ---------- Música ----------
  const audio = $("audio");
  let tocando = false;
  if (CONFIG.musica) {
    audio.src = CONFIG.musica;
    $("btnMusica").classList.remove("hidden");
  }
  $("btnMusica").addEventListener("click", () => {
    if (tocando) { audio.pause(); tocando = false; $("btnMusica").classList.remove("tocando"); }
    else { audio.play().catch(() => {}); tocando = true; $("btnMusica").classList.add("tocando"); }
  });

  // ---------- Abrir o presente ----------
  function abrir() {
    $("intro").classList.add("saindo");
    setTimeout(() => $("intro").classList.add("hidden"), 800);
    $("site").classList.remove("hidden");
    $("site").classList.add("aparecendo");
    window.scrollTo(0, 0);
    explosao(window.innerWidth / 2, window.innerHeight / 2, 18);
    if (CONFIG.musica) {
      audio.play().then(() => { tocando = true; $("btnMusica").classList.add("tocando"); }).catch(() => {});
    }
  }
  $("btnAbrir").addEventListener("click", abrir);
  $("envelope").addEventListener("click", abrir);

  // ---------- Explosão de corações ----------
  function explosao(x, y, n) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = "burst";
      s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      s.style.left = x + "px";
      s.style.top = y + "px";
      const ang = Math.random() * Math.PI * 2;
      const dist = 90 + Math.random() * 160;
      s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      s.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      s.style.setProperty("--rot", Math.random() * 120 - 60 + "deg");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1500);
    }
  }

  // ---------- Botão final ----------
  $("btnAmor").addEventListener("click", (e) => {
    $("respostaAmor").textContent = CONFIG.respostaFinal;
    const r = e.target.getBoundingClientRect();
    explosao(r.left + r.width / 2, r.top + r.height / 2, 30);
  });
})();
