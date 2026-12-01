/* ==========================================================================
   QUIOSQUE DO CORAÇÃO — DADOS DO DELIVERY
   Edite este arquivo para atualizar cardápio, preços, contato e horários.

   ✅ = informação tirada do perfil @quiosque_do_coracao
   ✏️ = exemplo — confirme/ajuste antes de publicar
   ========================================================================== */

window.STORE = {
  name: "Quiosque do Coração",                                   // ✅
  place: "Praça do Coração",                                     // ✅
  city: "Santa Cruz Cabrália – BA",                              // ✅
  instagram: "https://www.instagram.com/quiosque_do_coracao",    // ✅
  handle: "@quiosque_do_coracao",                                // ✅
  // Número no formato internacional, só dígitos (55 + DDD + número)
  whatsapp: "5500000000000",                                     // ✏️ trocar pelo número real
  deliveryFee: 5.0,                                              // ✏️
  freeDeliveryFrom: 60.0,                                        // ✏️
  etaMinutes: "25–40",                                           // ✏️
  hours: "Todos os dias, a partir das 17h",                      // ✅
  payment: ["Pix", "Cartão na entrega", "Dinheiro"],             // ✏️
  featured: "vaca-atolada",                                      // caldo do hero
};

/* Tamanhos: `add` = valor somado ao preço base */              // ✏️
window.SIZES = [
  { id: "p", label: "Copo", note: "300 ml", add: 0 },
  { id: "m", label: "Cumbuca", note: "500 ml", add: 6 },
  { id: "g", label: "Família", note: "1 litro", add: 15 },
];

/* Acompanhamentos */                                            // ✏️
window.EXTRAS = [
  { id: "torradas", label: "Torradinhas de alho", price: 3 },
  { id: "queijo", label: "Queijo ralado", price: 3 },
  { id: "bacon", label: "Bacon crocante", price: 4 },
  { id: "codorna", label: "Ovos de codorna (4 un.)", price: 4 },
  { id: "cheiro", label: "Cheiro-verde", price: 0 },
  { id: "pimenta", label: "Pimenta da casa", price: 0 },
];

/* Cardápio — só caldos. `photo` = foto vista de cima, exibida em círculo. */
window.MENU = [
  {
    id: "vaca-atolada",                                          // ✅ destaque "Hoje é dia"
    name: "Vaca Atolada",
    desc: "Costela macia desmanchando no creme de aipim.",
    price: 15,                                                   // ✅
    tag: "Hoje é dia",
    photo: "assets/img/vaca-atolada.jpg",
  },
  {
    id: "aipim-carne",                                           // ✏️
    name: "Aipim com Carne",
    desc: "Aipim cozido até desmanchar com carne bovina e cheiro-verde.",
    price: 15,
    photo: "assets/img/aipim-carne.jpg",
  },
  {
    id: "caldo-verde",                                           // ✏️
    name: "Caldo Verde",
    desc: "Batata cremosa, couve fininha e calabresa.",
    price: 13,
    photo: "assets/img/caldo-verde.jpg",
  },
  {
    id: "feijao",                                                // ✏️
    name: "Caldo de Feijão",
    desc: "Feijão batido com bacon, calabresa e alho dourado.",
    price: 13,
    photo: "assets/img/feijao.jpg",
  },
  {
    id: "frango",                                                // ✏️
    name: "Caldo de Galinha",
    desc: "Frango desfiado, cenoura e cheiro-verde. Leve e reconfortante.",
    price: 13,
    photo: "assets/img/frango.jpg",
  },
  {
    id: "sururu",                                                // ✏️
    name: "Caldo de Sururu",
    desc: "Sabor da Bahia: sururu no leite de coco, dendê e coentro.",
    price: 18,
    photo: "assets/img/sururu.jpg",
  },
];

/* Créditos das fotos (Wikimedia Commons) — exigidos pelas licenças CC.
   Ao trocar por fotos próprias, remova o crédito correspondente. */
window.PHOTO_CREDITS = [
  { use: "Vaca Atolada", title: "Mandioca com carne bovina em Telêmaco Borba.jpg", page: "https://commons.wikimedia.org/wiki/File:Mandioca_com_carne_bovina_em_Tel%C3%AAmaco_Borba.jpg", artist: "Simplus Menegati", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.pt" },
  { use: "Aipim com Carne", title: "Vaca atolada (6413068449).jpg", page: "https://commons.wikimedia.org/wiki/File:Vaca_atolada_(6413068449).jpg", artist: "Emerson Pardo", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/deed.pt" },
  { use: "Caldo Verde", title: "Caldo verde.jpg", page: "https://commons.wikimedia.org/wiki/File:Caldo_verde.jpg", artist: "Mateus Hidalgo", license: "CC BY-SA 2.5 BR", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/br/deed.pt" },
  { use: "Caldo de Feijão", title: "Black bean soup.jpg", page: "https://commons.wikimedia.org/wiki/File:Black_bean_soup.jpg", artist: "newton64", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/deed.pt" },
  { use: "Caldo de Galinha", title: "Canja de galinha.jpg", page: "https://commons.wikimedia.org/wiki/File:Canja_de_galinha.jpg", artist: "Sebástian Freire", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/deed.pt" },
  { use: "Caldo de Sururu", title: "Caldinho de sururu.jpg", page: "https://commons.wikimedia.org/wiki/File:Caldinho_de_sururu.jpg", artist: "TiagoLubiana", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.pt" },
];
