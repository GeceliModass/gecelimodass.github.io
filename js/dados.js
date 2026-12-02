// Dados do site GeceliModass.
// Preços de atacado aprovados em 02/12/2026.
window.GECELI = {
  // WhatsApp do atacado (só números: 55 + DDD + número).
  whatsapp: "5511921139237",
  pedidoMinimo: 10,
  marketplaces: {
    // Links dos anúncios (conferidos em 02/12/2026).
    tiktokDuna: "https://www.tiktok.com/view/product/1737404845388498244",
    tiktokInfantil: "https://www.tiktok.com/view/product/1738277636090201412",
    tiktokMaeFilha: "https://www.tiktok.com/view/product/1738837169800054084",
    shopee: "https://shopee.com.br/geceli_modass"
  },
  produtos: [
    {
      id: "duna",
      nome: "Vestido Curto Feminino Elastex Tecido Duna Não Amassa",
      resumo: "Tecido duna premium com elastex no busto e nas costas, alças de amarração com laço e saia com 2 babados. Leve, fresco e pronto para qualquer ocasião.",
      detalhes: ["Tamanho único: veste do 38 ao 46", "Não amassa e não fica transparente", "Elastex no busto e nas costas", "Comprimento acima do joelho"],
      cores: ["Vermelho", "Preto", "Nude", "Vinho", "Azul marinho"],
      corHex: { "Vermelho": "#b3121f", "Preto": "#111111", "Nude": "#d8b79c", "Vinho": "#5c1325", "Azul marinho": "#1b2a4a" },
      fotoCor: { "Vermelho": "duna_vermelho", "Preto": "duna_preto", "Nude": "duna_nude", "Vinho": "duna_vinho", "Azul marinho": "duna_azul_marinho" },
      tamanhos: null,
      fotos: ["duna_5cores", "duna_vermelho", "duna_costas", "duna_preto", "duna_nude", "duna_vinho", "duna_azul_marinho", "duna_detalhe", "duna_kit3", "duna_kit4"],
      varejo: "tiktokDuna",
      faixas: [{ de: 10, preco: 31.90 }, { de: 30, preco: 28.90 }, { de: 60, preco: 26.90 }, { de: 120, preco: 24.90 }],
      revendaSugerida: 49.90
    },
    {
      id: "infantil",
      nome: "Vestido Infantil com Babado e Elastex",
      resumo: "Babado nos ombros, cintura com elastex e saia rodada com babado. Tecido leve e fresquinho para brincar o dia todo.",
      detalhes: ["Tamanhos 4, 6, 8, 10 e 12", "Cintura com elastex franzido: fácil de vestir", "Saia rodada com babado"],
      cores: ["Amarelo", "Azul bebê", "Rosa"],
      corHex: { "Amarelo": "#f3d77a", "Azul bebê": "#a9c8ec", "Rosa": "#f2a7c3" },
      tamanhos: ["4", "6", "8", "10", "12"],
      fotos: ["inf_rosa", "inf_amarelo", "inf_azul", "inf_detalhes", "inf_costas", "inf_rosa_festa"],
      varejo: "tiktokInfantil",
      faixas: [{ de: 10, preco: 27.90 }, { de: 30, preco: 25.90 }, { de: 60, preco: 23.90 }],
      revendaSugerida: 39.90
    }
  ],
  vitrineExtra: { nome: "Kit Mãe e Filha", resumo: "Mãe e filha combinando: 1 vestido curto de duna + 1 vestido infantil. O presente perfeito.", detalhes: ["Vestido adulto do 38 ao 46", "Infantil do 4 ao 12", "Combinações de cores à sua escolha"], fotos: ["mf_estudio", "mf_capa", "mf_marina"], varejo: "tiktokMaeFilha" },
  // Estoque: chave "duna|Vermelho" ou "infantil|Rosa|4"; valores: poucas | encomenda (sem chave = disponível).
  estoque: {}
};
