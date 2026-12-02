// Vitrine: produtos com fotos e botões para comprar no TikTok Shop / Shopee.
// O varejo é vendido só nos apps (TikTok Shop e Shopee).
(function (G) {
  function cartao(p) {
    var m = G.marketplaces;
    var fotos = p.fotos.map(function (f, i) {
      return '<img src="fotos/' + f + '.jpg" alt="' + p.nome + (i ? " foto " + (i + 1) : "") + '" loading="' + (i ? "lazy" : "eager") + '">';
    }).join("");
    return '<article class="produto" id="p-' + (p.id || "extra") + '">' +
      '<div class="galeria" tabindex="0" aria-label="Fotos de ' + p.nome + '">' + fotos + "</div>" +
      '<div class="info"><h3>' + p.nome + "</h3><p>" + p.resumo + "</p>" +
      (p.detalhes ? "<ul>" + p.detalhes.map(function (d) { return "<li>" + d + "</li>"; }).join("") + "</ul>" : "") +
      (p.cores ? '<p class="cores">' + p.cores.join(" · ") + "</p>" : "") +
      '<div class="botoes">' +
      '<a class="btn tiktok" href="' + m[p.varejo] + '" target="_blank" rel="noopener">Comprar no TikTok Shop</a>' +
      '<a class="btn shopee" href="' + m.shopee + '" target="_blank" rel="noopener">Comprar na Shopee</a>' +
      (p.faixas ? '<a class="btn atacado" href="atacado.html">Atacado a partir de ' + G.atacado.brl(p.faixas[p.faixas.length - 1].preco) + "</a>" : "") +
      "</div></div></article>";
  }
  function montar() {
    var caixa = document.getElementById("produtos");
    if (!caixa) return;
    caixa.innerHTML = G.produtos.map(cartao).join("") + cartao(G.vitrineExtra);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar); else montar();
})(window.GECELI);
