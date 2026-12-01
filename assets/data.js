/* ==========================================================================
   QUIOSQUE DO CORAÇÃO — DADOS DA LOJA
   Edite este arquivo para atualizar cardápio, preços, contato e horários.

   ✅ = informação tirada do perfil @quiosque_do_coracao
   ✏️ = exemplo — confirme/ajuste antes de publicar
   ========================================================================== */

window.STORE = {
  name: "Quiosque do Coração",                                   // ✅
  bio: [                                                         // ✅
    "Quiosque na Praça do Coração",
    "Caldos feitos na hora",
    "Cerveja gelada",
    "Bom atendimento",
  ],
  place: "Praça do Coração",                                     // ✅
  city: "Santa Cruz Cabrália – BA",                              // ✅ (cartaz de evento)
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a+do+Cora%C3%A7%C3%A3o+Santa+Cruz+Cabr%C3%A1lia+BA",
  instagram: "https://www.instagram.com/quiosque_do_coracao",    // ✅
  handle: "@quiosque_do_coracao",                                // ✅
  // Número no formato internacional, só dígitos (55 + DDD + número)
  whatsapp: "5500000000000",                                     // ✏️ trocar pelo número real
  deliveryFee: 5.0,                                              // ✏️
  freeDeliveryFrom: 60.0,                                        // ✏️
  etaMinutes: "25–40",                                           // ✏️
  hours: [
    { days: "Todos os dias", time: "a partir das 17h" },        // ✅ ("a partir das 17h")
    { days: "Pôr do sol", time: "com música ao vivo" },          // ✅ (eventos)
  ],
  payment: ["Pix", "Cartão na entrega", "Dinheiro"],             // ✏️
};

/* Tamanhos dos caldos: `add` = valor somado ao preço base */   // ✏️
window.SIZES = [
  { id: "p", label: "Copo", note: "300 ml", add: 0 },
  { id: "m", label: "Cumbuca", note: "500 ml", add: 6 },
  { id: "g", label: "Família", note: "1 litro", add: 15 },
];

/* Acompanhamentos dos caldos */                                 // ✏️
window.EXTRAS = [
  { id: "torradas", label: "Torradinhas de alho", price: 3 },
  { id: "queijo", label: "Queijo ralado", price: 3 },
  { id: "bacon", label: "Bacon crocante", price: 4 },
  { id: "codorna", label: "Ovos de codorna (4 un.)", price: 4 },
  { id: "cheiro", label: "Cheiro-verde", price: 0 },
  { id: "pimenta", label: "Pimenta da casa", price: 0 },
];

window.CATEGORIES = [
  { id: "all", label: "Tudo" },
  { id: "caldos", label: "Caldos" },
  { id: "cervejas", label: "Cerveja gelada" },
];

/* Cardápio
   kind "caldo"  → tigela ilustrada (broth = cores do caldo, garnish = ingredientes)
   kind "bebida" → garrafa ilustrada (glass = vidro, liquid = líquido, label = rótulo) */
window.MENU = [
  {
    id: "vaca-atolada",                                          // ✅ destaque "Hoje é dia"
    kind: "caldo", cat: "caldos",
    name: "Caldo de Vaca Atolada",
    desc: "Costela macia desmanchando no creme de aipim. O clássico da casa, feito na hora.",
    price: 15,                                                   // ✅ (destaque mostra 15)
    tag: "Hoje é dia",
    broth: ["#f2d79a", "#d9a95a"],
    garnish: ["#7a3418", "#3d7a2e"],
  },
  {
    id: "aipim-carne-seca", kind: "caldo", cat: "caldos",        // ✏️
    name: "Aipim com Carne Seca",
    desc: "Creme de aipim com carne seca desfiada e cebola dourada.",
    price: 15,
    broth: ["#f5e2a8", "#e0be6a"],
    garnish: ["#8a3b22", "#3d7a2e"],
  },
  {
    id: "frango", kind: "caldo", cat: "caldos",                  // ✏️
    name: "Caldo de Frango",
    desc: "Frango desfiado, legumes e cheiro-verde. Leve e reconfortante.",
    price: 13,
    broth: ["#f5d48a", "#e0a94a"],
    garnish: ["#f3ead2", "#3d7a2e"],
  },
  {
    id: "feijao", kind: "caldo", cat: "caldos",                  // ✏️
    name: "Caldo de Feijão",
    desc: "Feijão batido com bacon, calabresa e alho dourado.",
    price: 13,
    broth: ["#7a4a33", "#4a2a1c"],
    garnish: ["#e8c07a", "#3d7a2e"],
  },
  {
    id: "sururu", kind: "caldo", cat: "caldos",                  // ✏️
    name: "Caldo de Sururu",
    desc: "Sabor da Bahia: sururu no leite de coco, dendê e coentro.",
    price: 18,
    broth: ["#f2b45c", "#d9822e"],
    garnish: ["#4a3a2a", "#3d7a2e"],
  },
  {
    id: "camarao", kind: "caldo", cat: "caldos",                 // ✏️
    name: "Caldo de Camarão",
    desc: "Camarão, tomate, leite de coco e um toque de pimenta.",
    price: 18,
    broth: ["#f0a060", "#d0602e"],
    garnish: ["#ffb08a", "#3d7a2e"],
  },
  {
    id: "promo-heineken", kind: "bebida", cat: "cervejas",       // ✅ destaque PROMOÇÕES
    name: "Promoção Heineken",
    desc: "Estupidamente gelada. De R$ 60,00 por R$ 45,00.",
    price: 45, was: 60,
    tag: "Promoção",
    pack: 3,
    glass: "#1f6b2c", liquid: "#2c8a3a", label: "#f4f1e6", accent: "#c8102e",
  },
  {
    id: "heineken", kind: "bebida", cat: "cervejas",             // ✏️ preço
    name: "Heineken Long Neck",
    desc: "Só geladíssima. Direto do freezer pra sua mão.",
    price: 10,
    glass: "#1f6b2c", liquid: "#2c8a3a", label: "#f4f1e6", accent: "#c8102e",
  },
  {
    id: "corona", kind: "bebida", cat: "cervejas",               // ✏️ preço
    name: "Corona Extra Long Neck",
    desc: "Com limão, como manda o pôr do sol na praça.",
    price: 11,
    lime: true,
    glass: "#e9dfb8", liquid: "#f3cf5a", label: "#f7f3e8", accent: "#1d4e9e",
  },
];

/* Agenda da Praça do Coração (dos cartazes do perfil) */        // ✅
window.EVENTS = [
  {
    date: "2026-11-20", time: "17h30",
    title: "Os Timbaleiros",
    desc: "Percussão e muita energia nos Quiosques da Praça do Coração.",
    hue: ["#ffd60a", "#34c759", "#ff3b30"],
  },
  {
    date: "2026-10-10", time: "18h",
    title: "Ariane Reis — Show ao vivo",
    desc: "Sábado de voz e violão na Praça do Coração.",
    hue: ["#c9a46a", "#5a4632", "#1d1d1f"],
  },
  {
    date: null, time: "a partir das 17h",
    title: "Pôr do sol com a gente",
    desc: "Todo fim de tarde: música, caldo quentinho e cerveja gelada de frente pro mar.",
    hue: ["#ff9f0a", "#ff3b30", "#5e2a84"],
  },
];
