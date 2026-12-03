// Vitrine: produtos com fotos e botões para comprar no TikTok Shop / Shopee.
// O varejo é vendido só nos apps (TikTok Shop e Shopee).
(function (G) {
  var m = G.marketplaces;

  function amostras(p) {
    if (!p.cores || !p.corHex) return "";
    return '<div class="amostras" aria-label="Cores disponíveis">' + p.cores.map(function (c) {
      return '<span class="amostra" title="' + c + '" style="background:' + p.corHex[c] + '"></span>';
    }).join("") + '<small translate="no">' + p.cores.join(" · ") + "</small></div>";
  }

  function cartao(p) {
    var fotos = p.fotos.map(function (f, i) {
      return '<img src="fotos/' + f + '.jpg" alt="' + p.nome + (i ? " (foto " + (i + 1) + ")" : "") + '" loading="lazy">';
    }).join("");
    return '<article class="produto revela" id="p-' + (p.id || "extra") + '">' +
      '<div><div class="galeria" tabindex="0" aria-label="Fotos de ' + p.nome + '">' + fotos + "</div>" +
      (p.fotos.length > 1 ? '<p class="dica-galeria">Deslize para ver mais fotos →</p>' : "") + "</div>" +
      '<div class="info"><span class="rotulo">' + (p.id === "infantil" ? "Infantil" : p.id === "duna" ? "Coleção Verão" : "Kit especial") + "</span>" +
      "<h3>" + p.nome + "</h3><p>" + p.resumo + "</p>" +
      (p.detalhes ? "<ul>" + p.detalhes.map(function (d) { return "<li>" + d + "</li>"; }).join("") + "</ul>" : "") +
      amostras(p) +
      '<div class="botoes">' +
      '<a class="btn tiktok" href="' + m[p.varejo] + '" target="_blank" rel="noopener">Comprar no TikTok Shop</a>' +
      '<a class="btn shopee" href="' + m.shopee + '" target="_blank" rel="noopener">Comprar na Shopee</a>' +
      (p.faixas ? '<a class="btn atacado" href="atacado.html">Atacado a partir de ' + G.atacado.brl(p.faixas[p.faixas.length - 1].preco) + "</a>" : "") +
      "</div></div></article>";
  }

  function cartaoCor(p, c, i) {
    return '<a class="cor-card revela" style="--i:' + i + '" href="' + m[p.varejo] + '" target="_blank" rel="noopener" aria-label="Comprar ' + p.nome + " " + c + ' no TikTok Shop">' +
      '<img src="fotos/' + p.fotoCor[c] + '.jpg" alt="Vestido curto de duna ' + c.toLowerCase() + '" loading="lazy">' +
      '<span class="ver">Comprar</span>' +
      '<span class="cor-num">0' + (i + 1) + '</span>' +
      '<span class="cor-nome" translate="no"><span class="amostra" style="background:' + p.corHex[c] + '"></span>' + c + "</span></a>";
  }

  // Animação suave ao rolar a página
  function revelar() {
    var itens = document.querySelectorAll(".revela");
    if (!("IntersectionObserver" in window)) { itens.forEach(function (e) { e.classList.add("visivel"); }); return; }
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    itens.forEach(function (e) { obs.observe(e); });
  }

  function montar() {
    var duna = G.produtos[0];
    var cores = document.getElementById("cores");
    if (cores) cores.innerHTML = duna.cores.map(function (c, i) { return cartaoCor(duna, c, i); }).join("");
    var caixa = document.getElementById("produtos");
    if (caixa) caixa.innerHTML = G.produtos.map(cartao).join("") + cartao(G.vitrineExtra);
    document.querySelectorAll("[data-tiktok]").forEach(function (a) { a.href = m[a.getAttribute("data-tiktok")]; });
    document.querySelectorAll("[data-shopee]").forEach(function (a) { a.href = m.shopee; });
    revelar();
    // Topo fica sólido depois de rolar um pouco
    var topo = document.querySelector("header.topo");
    if (topo) {
      var marcar = function () { topo.classList.toggle("rolou", window.scrollY > 40); };
      window.addEventListener("scroll", marcar, { passive: true });
      marcar();
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar); else montar();
})(window.GECELI);
