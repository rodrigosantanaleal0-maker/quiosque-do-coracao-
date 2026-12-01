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
  heroPhoto: "assets/img/hero.jpg",
  featurePhoto: "assets/img/destaque.jpg",
  placePhoto: "assets/img/praca.jpg",                            // ✏️ foto ilustrativa de Coroa Vermelha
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
  { id: "all", label: "Todos" },
  { id: "carnes", label: "Carnes" },
  { id: "classicos", label: "Clássicos" },
  { id: "mar", label: "Frutos do mar" },
];

/* Cardápio de delivery — só caldos.
   photo  → foto em assets/img/ (créditos em window.PHOTO_CREDITS)
   broth/garnish → cores usadas no desenho de reserva, se a foto faltar */
window.MENU = [
  {
    id: "vaca-atolada", cat: "carnes",                           // ✅ destaque "Hoje é dia"
    name: "Caldo de Vaca Atolada",
    desc: "Costela macia desmanchando no creme de aipim. O clássico da casa, feito na hora.",
    price: 15,                                                   // ✅ (destaque mostra 15)
    tag: "Hoje é dia",
    photo: "assets/img/vaca-atolada.jpg",
    broth: ["#f2d79a", "#d9a95a"], garnish: ["#7a3418", "#3d7a2e"],
  },
  {
    id: "aipim-carne", cat: "carnes",                            // ✏️
    name: "Aipim com Carne",
    desc: "Aipim cozido até desmanchar com carne bovina em cubos e cheiro-verde.",
    price: 15,
    photo: "assets/img/aipim-carne.jpg",
    broth: ["#f5e2a8", "#e0be6a"], garnish: ["#8a3b22", "#3d7a2e"],
  },
  {
    id: "caldo-verde", cat: "classicos",                         // ✏️
    name: "Caldo Verde",
    desc: "Batata cremosa, couve fininha e rodelas de calabresa.",
    price: 13,
    photo: "assets/img/caldo-verde.jpg",
    broth: ["#c9d98a", "#8fa84a"], garnish: ["#2f6b2a", "#a8432c"],
  },
  {
    id: "feijao", cat: "classicos",                              // ✏️
    name: "Caldo de Feijão",
    desc: "Feijão batido com bacon, calabresa e alho dourado.",
    price: 13,
    photo: "assets/img/feijao.jpg",
    broth: ["#7a4a33", "#4a2a1c"], garnish: ["#e8c07a", "#3d7a2e"],
  },
  {
    id: "frango", cat: "classicos",                              // ✏️
    name: "Caldo de Galinha",
    desc: "Frango desfiado, cenoura, legumes e cheiro-verde. Leve e reconfortante.",
    price: 13,
    photo: "assets/img/frango.jpg",
    broth: ["#f5d48a", "#e0a94a"], garnish: ["#f3ead2", "#3d7a2e"],
  },
  {
    id: "sururu", cat: "mar",                                    // ✏️
    name: "Caldo de Sururu",
    desc: "Sabor da Bahia: sururu no leite de coco, dendê e coentro.",
    price: 18,
    photo: "assets/img/sururu.jpg",
    broth: ["#f2b45c", "#d9822e"], garnish: ["#4a3a2a", "#3d7a2e"],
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

/* Créditos das fotos (Wikimedia Commons) — gerado automaticamente */
window.PHOTO_CREDITS = [
  {
    "use": "Abertura (caldo sendo servido)",
    "title": "Vaca Atolada.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Vaca_Atolada.jpg",
    "artist": "Márcia Cristina Machado",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  {
    "use": "Caldo de Vaca Atolada",
    "title": "Mandioca com carne bovina em Telêmaco Borba.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Mandioca_com_carne_bovina_em_Tel%C3%AAmaco_Borba.jpg",
    "artist": "Simplus Menegati",
    "license": "CC0",
    "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
  },
  {
    "use": "Destaque Vaca Atolada",
    "title": "Mandioca com carne bovina em Telêmaco Borba.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Mandioca_com_carne_bovina_em_Tel%C3%AAmaco_Borba.jpg",
    "artist": "Simplus Menegati",
    "license": "CC0",
    "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
  },
  {
    "use": "Aipim com Carne",
    "title": "Vaca atolada (6413068449).jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Vaca_atolada_(6413068449).jpg",
    "artist": "Emerson Pardo",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  {
    "use": "Caldo Verde",
    "title": "Caldo verde.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Caldo_verde.jpg",
    "artist": "Mateus Hidalgo",
    "license": "CC BY-SA 2.5 br",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/br/deed.en"
  },
  {
    "use": "Caldo de Feijão",
    "title": "Black bean soup.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Black_bean_soup.jpg",
    "artist": "newton64",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
  },
  {
    "use": "Caldo de Galinha",
    "title": "Canja de galinha.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Canja_de_galinha.jpg",
    "artist": "Sebástian Freire from Rio de Janeiro, Brasil",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
  },
  {
    "use": "Caldo de Sururu",
    "title": "Caldinho de sururu.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Caldinho_de_sururu.jpg",
    "artist": "TiagoLubiana",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  {
    "use": "Onde estamos (Coroa Vermelha, Santa Cruz Cabrália)",
    "title": "Coroa Vermelha BA 02.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Coroa_Vermelha_BA_02.jpg",
    "artist": "luiz maffei prieto fernandes",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  }
];
