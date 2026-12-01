/* ==========================================================================
   QUIOSQUE DO CORAÇÃO — DADOS DA LOJA
   Edite este arquivo para atualizar cardápio, preços, contato e horários.
   (Conteúdo inicial é um modelo: substitua pelos dados reais do perfil.)
   ========================================================================== */

window.STORE = {
  name: "Quiosque do Coração",
  tagline: "Caldos feitos com o coração.",
  // Número no formato internacional, só dígitos (55 + DDD + número)
  whatsapp: "5500000000000",
  instagram: "https://www.instagram.com/quiosque_do_coracao",
  deliveryFee: 6.0,
  freeDeliveryFrom: 80.0,
  etaMinutes: "30–45",
  hours: [
    { days: "Terça a Sexta", time: "17h – 23h" },
    { days: "Sábado e Domingo", time: "16h – 00h" },
    { days: "Segunda", time: "Fechado" },
  ],
  payment: ["Pix", "Cartão na entrega", "Dinheiro"],
};

/* Tamanhos: multiplicador sobre o preço base (300 ml) */
window.SIZES = [
  { id: "p", label: "300 ml", note: "Individual", add: 0 },
  { id: "m", label: "500 ml", note: "Bem servido", add: 7 },
  { id: "g", label: "1 litro", note: "Para dividir", add: 18 },
];

/* Acompanhamentos opcionais */
window.EXTRAS = [
  { id: "torradas", label: "Torradinhas de alho", price: 3 },
  { id: "queijo", label: "Queijo parmesão ralado", price: 3 },
  { id: "bacon", label: "Bacon crocante", price: 4 },
  { id: "codorna", label: "Ovos de codorna (4 un.)", price: 4 },
  { id: "cheiro", label: "Cheiro-verde extra", price: 0 },
  { id: "pimenta", label: "Pimenta da casa", price: 0 },
];

/* Categorias do filtro */
window.CATEGORIES = [
  { id: "all", label: "Todos" },
  { id: "classicos", label: "Clássicos" },
  { id: "carnes", label: "Carnes" },
  { id: "mar", label: "Frutos do mar" },
  { id: "leves", label: "Leves" },
];

/* Caldos — `broth` define as cores da tigela ilustrada */
window.MENU = [
  {
    id: "verde",
    name: "Caldo Verde",
    cat: "classicos",
    desc: "Batata cremosa, couve fininha e rodelas de calabresa defumada.",
    price: 18,
    tag: "Mais pedido",
    broth: ["#c9d98a", "#8fa84a"],
    garnish: ["#2f6b2a", "#a8432c"],
  },
  {
    id: "feijao",
    name: "Caldo de Feijão",
    cat: "classicos",
    desc: "Feijão batido com bacon, linguiça e um toque de alho dourado.",
    price: 17,
    broth: ["#7a4a33", "#4a2a1c"],
    garnish: ["#e8c07a", "#3d7a2e"],
  },
  {
    id: "mandioca",
    name: "Mandioca com Carne Seca",
    cat: "carnes",
    desc: "Creme de mandioca com carne seca desfiada e cebola caramelizada.",
    price: 22,
    tag: "Da casa",
    broth: ["#f2dc9b", "#d9b862"],
    garnish: ["#8a3b22", "#3d7a2e"],
  },
  {
    id: "frango",
    name: "Frango com Mandioquinha",
    cat: "leves",
    desc: "Mandioquinha aveludada, frango desfiado e salsinha fresca.",
    price: 19,
    broth: ["#f5d48a", "#e0a94a"],
    garnish: ["#f3ead2", "#3d7a2e"],
  },
  {
    id: "mocoto",
    name: "Caldo de Mocotó",
    cat: "carnes",
    desc: "Receita tradicional, encorpado, cozido lentamente por horas.",
    price: 21,
    broth: ["#c98a4a", "#8a5428"],
    garnish: ["#f0e1c0", "#3d7a2e"],
  },
  {
    id: "camarao",
    name: "Caldo de Camarão",
    cat: "mar",
    desc: "Base de tomate e leite de coco, camarões salteados e coentro.",
    price: 26,
    tag: "Novo",
    broth: ["#f0a060", "#d0602e"],
    garnish: ["#ffb08a", "#3d7a2e"],
  },
  {
    id: "abobora",
    name: "Abóbora com Carne Seca",
    cat: "carnes",
    desc: "Abóbora cabotiá assada, carne seca e um fio de azeite.",
    price: 21,
    broth: ["#f7a93c", "#e07d1a"],
    garnish: ["#8a3b22", "#f5e6c8"],
  },
  {
    id: "ervilha",
    name: "Ervilha com Bacon",
    cat: "classicos",
    desc: "Ervilha seca cremosa, bacon crocante e paio.",
    price: 18,
    broth: ["#b5c86a", "#7d9437"],
    garnish: ["#c4532e", "#f2e2b8"],
  },
  {
    id: "legumes",
    name: "Legumes da Horta",
    cat: "leves",
    desc: "Cenoura, abobrinha, chuchu e batata-doce. 100% vegetal.",
    price: 16,
    tag: "Vegano",
    broth: ["#f0b860", "#c98a30"],
    garnish: ["#e0662a", "#3d7a2e"],
  },
];
