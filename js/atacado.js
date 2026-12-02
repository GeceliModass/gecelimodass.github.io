// Calculadora de atacado + tela de pedido (atacado.html).
(function (G) {
  function brl(v) {
    var p = v.toFixed(2).split(".");
    return "R$ " + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + p[1];
  }

  function faixaPara(prod, qtd) {
    var f = prod.faixas[0];
    prod.faixas.forEach(function (x) { if (qtd >= x.de) f = x; });
    return f;
  }

  // pedido = { duna: {"Vermelho": 10, ...}, infantil: {"Rosa|4": 3, ...} }
  // A faixa de preço é por modelo; o pedido mínimo conta o total (pode misturar).
  function calcular(pedido) {
    var linhas = [], totalPecas = 0, total = 0;
    G.produtos.forEach(function (p) {
      var itens = pedido[p.id] || {}, qtd = 0;
      Object.keys(itens).forEach(function (k) { qtd += Math.max(0, parseInt(itens[k], 10) || 0); });
      if (!qtd) return;
      var f = faixaPara(p, qtd), sub = Math.round(qtd * f.preco * 100) / 100;
      linhas.push({ produto: p, qtd: qtd, preco: f.preco, subtotal: sub, itens: itens });
      totalPecas += qtd;
      total += sub;
    });
    total = Math.round(total * 100) / 100;
    return { linhas: linhas, totalPecas: totalPecas, total: total, ok: totalPecas >= G.pedidoMinimo };
  }

  function mensagem(res, cli) {
    var t = ["Olá, GeceliModass! Quero fazer um pedido de *ATACADO*:", ""];
    res.linhas.forEach(function (l) {
      t.push("*" + l.produto.nome + "*: " + l.qtd + " peças × " + brl(l.preco) + " = " + brl(l.subtotal));
      Object.keys(l.itens).forEach(function (k) {
        var q = parseInt(l.itens[k], 10) || 0;
        if (q > 0) t.push("• " + k.replace("|", " · tam. ") + ": " + q);
      });
      t.push("");
    });
    t.push("*TOTAL: " + res.totalPecas + " peças · " + brl(res.total) + "*", "");
    t.push("Nome: " + (cli.nome || ""));
    if (cli.doc) t.push("CNPJ/CPF: " + cli.doc);
    t.push("Cidade/UF: " + (cli.cidade || ""));
    t.push("Entrega: " + (cli.entrega || ""));
    t.push("", "Aguardo a confirmação do estoque, do frete e o Pix. Obrigada!");
    return t.join("\n");
  }

  // Link do WhatsApp com a mensagem pronta.
  function linkWhatsApp(texto) {
    var n = (G.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(texto);
  }

  // Número formatado: 5511921139237 -> (11) 92113-9237
  function numeroVisivel() {
    var n = (G.whatsapp || "").replace(/\D/g, "").replace(/^55/, "");
    return n.length === 11 ? "(" + n.slice(0, 2) + ") " + n.slice(2, 7) + "-" + n.slice(7) : n;
  }

  G.atacado = { brl: brl, faixaPara: faixaPara, calcular: calcular, mensagem: mensagem, linkWhatsApp: linkWhatsApp, numeroVisivel: numeroVisivel };

  // Preenche os links e o número do WhatsApp do atacado em todas as páginas.
  function preencherWhatsApp() {
    var msg = "Olá, GeceliModass! Quero informações sobre o atacado.";
    document.querySelectorAll("[data-zap]").forEach(function (a) {
      a.href = linkWhatsApp(msg);
      a.target = "_blank";
      a.rel = "noopener";
    });
    document.querySelectorAll("[data-zap-num]").forEach(function (s) { s.textContent = numeroVisivel(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", preencherWhatsApp); else preencherWhatsApp();

  // ---------- Tela ----------
  function selo(chave) {
    var e = (G.estoque || {})[chave];
    if (e === "poucas") return ' <span class="selo poucas">últimas peças</span>';
    if (e === "encomenda") return ' <span class="selo enc">sob encomenda</span>';
    return "";
  }

  function campo(p, chave, rotulo) {
    return '<input type="number" min="0" step="1" inputmode="numeric" value="0" aria-label="' + rotulo +
      '" data-p="' + p.id + '" data-k="' + chave + '">';
  }

  function montar() {
    var caixa = document.getElementById("itens");
    if (!caixa) return;
    G.produtos.forEach(function (p) {
      var h = '<section class="bloco"><div class="bloco-cab"><img src="fotos/' + p.fotos[0] + '.jpg" alt="' + p.nome +
        '" loading="lazy"><div><h3>' + p.nome + '</h3><p class="mini">' + p.detalhes[0] + '</p></div></div><ul class="faixas">' +
        p.faixas.map(function (f, i) {
          var prox = p.faixas[i + 1];
          return "<li><span>" + f.de + (prox ? "–" + (prox.de - 1) : "+") + " peças</span><b>" + brl(f.preco) + "</b></li>";
        }).join("") + "</ul>";
      if (!p.tamanhos) {
        h += '<div class="grade">';
        p.cores.forEach(function (c) {
          h += '<label class="linha"><span>' + c + selo(p.id + "|" + c) + "</span>" + campo(p, c, p.nome + " " + c) + "</label>";
        });
        h += "</div>";
      } else {
        h += '<div class="rolagem"><table class="grade-tam"><thead><tr><th>Cor / Tam.</th>' +
          p.tamanhos.map(function (t) { return "<th>" + t + "</th>"; }).join("") + "</tr></thead><tbody>";
        p.cores.forEach(function (c) {
          h += "<tr><th>" + c + "</th>" + p.tamanhos.map(function (t) {
            return "<td>" + campo(p, c + "|" + t, p.nome + " " + c + " tamanho " + t) + selo(p.id + "|" + c + "|" + t) + "</td>";
          }).join("") + "</tr>";
        });
        h += "</tbody></table></div>";
      }
      caixa.insertAdjacentHTML("beforeend", h + "</section>");
    });

    var form = document.getElementById("form-pedido");
    function lerPedido() {
      var ped = {};
      caixa.querySelectorAll("input[data-p]").forEach(function (i) {
        var q = parseInt(i.value, 10) || 0;
        if (q < 0) { q = 0; i.value = 0; }
        (ped[i.dataset.p] = ped[i.dataset.p] || {})[i.dataset.k] = q;
      });
      return ped;
    }
    function atualizar() {
      var r = calcular(lerPedido()), res = document.getElementById("resumo");
      res.innerHTML = (r.linhas.length ? r.linhas.map(function (l) {
        return '<div class="r-linha"><span>' + l.produto.nome + ": " + l.qtd + " × " + brl(l.preco) + "</span><b>" + brl(l.subtotal) + "</b></div>";
      }).join("") : '<div class="r-linha"><span>Escolha as quantidades acima.</span></div>') +
        '<div class="r-total"><span><b id="total-pecas">' + r.totalPecas + '</b> peças</span><b id="total-valor">' + brl(r.total) + "</b></div>" +
        (r.ok ? "" : '<div class="aviso">Pedido mínimo: ' + G.pedidoMinimo + " peças (pode misturar cores e modelos).</div>");
      document.getElementById("enviar").disabled = !r.ok;
      return r;
    }
    caixa.addEventListener("input", atualizar);
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var r = atualizar();
      if (!r.ok) return;
      var fd = new FormData(form);
      var txt = mensagem(r, { nome: fd.get("nome"), doc: fd.get("doc"), cidade: fd.get("cidade"), entrega: fd.get("entrega") });
      window.open(linkWhatsApp(txt), "_blank", "noopener");
    });
    atualizar();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar); else montar();
})(window.GECELI);
