// Datos del sitio GeceliModass (Depto 14). Lo mantiene web-catalogo-atacado.
// Precios de atacado APROBADOS por el dueño el 02/12/2026 (DISENO.md §5).
window.GECELI = {
  // Número de WhatsApp de atacado (solo dígitos: 55 + DDD + número). Lo dio el dueño el 02/12/2026 (P2).
  whatsapp: "5511921139237",
  pedidoMinimo: 10,
  marketplaces: {
    // Verificados 02/12/2026 con los links "Compartilhar" del dueño (Kit 3 duna, Kit 2 infantil, tienda Shopee).
    tiktokDuna: "https://www.tiktok.com/view/product/1737404845388498244",
    tiktokInfantil: "https://www.tiktok.com/view/product/1738277636090201412",
    tiktokMaeFilha: "https://www.tiktok.com/view/product/1738837169800054084",
    shopee: "https://shopee.com.br/geceli_modass"
  },
  produtos: [
    {
      id: "duna",
      nome: "Vestido Curto Feminino Elastex Tecido Duna Não Amassa",
      resumo: "Tecido duna premium, elastex no busto e nas costas, alças de amarração com laço e saia com 2 babados.",
      detalhes: ["Tamanho único: veste do 38 ao 46", "Não amassa e não fica transparente", "Comprimento acima do joelho"],
      cores: ["Vermelho", "Preto", "Nude", "Vinho", "Azul marinho"],
      tamanhos: null,
      fotos: ["duna_5cores", "duna_vermelho", "duna_costas", "duna_preto", "duna_nude", "duna_vinho", "duna_azul_marinho", "duna_detalhe", "duna_kit3", "duna_kit4"],
      varejo: "tiktokDuna",
      faixas: [{ de: 10, preco: 31.90 }, { de: 30, preco: 28.90 }, { de: 60, preco: 26.90 }, { de: 120, preco: 24.90 }],
      revendaSugerida: 49.90
    },
    {
      id: "infantil",
      nome: "Vestido infantil",
      resumo: "Babado nos ombros, cintura com elastex e saia rodada com babado. Tecido fresquinho.",
      detalhes: ["Tamanhos 4, 6, 8, 10 e 12", "Cores amarelo, azul bebê e rosa"],
      cores: ["Amarelo", "Azul bebê", "Rosa"],
      tamanhos: ["4", "6", "8", "10", "12"],
      fotos: ["inf_rosa", "inf_amarelo", "inf_azul", "inf_detalhes", "inf_est_02"],
      varejo: "tiktokInfantil",
      // Costo confirmado por el dueño 02/12/2026: R$ 16 (P1). Lucro/peça 9,64 / 7,73 / 5,82.
      faixas: [{ de: 10, preco: 27.90 }, { de: 30, preco: 25.90 }, { de: 60, preco: 23.90 }],
      revendaSugerida: 39.90
    }
  ],
  vitrineExtra: { nome: "Kit Mãe e Filha", resumo: "Mãe e filha combinando: 1 mini vestido duna + 1 vestido infantil.", fotos: ["mf_capa", "mf_arara"], varejo: "tiktokMaeFilha" },
  // Lo genera exportar_estoque.ps1 en la etapa 3. Clave "duna|Vermelho" o "infantil|Rosa|4"; valores: poucas | encomenda (sin clave = disponível).
  estoque: {}
};
