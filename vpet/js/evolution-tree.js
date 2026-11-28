window.CREATURE_TREE = {
  slime: {
    id: "slime",
    name: "1. SLIME",
    stage: "ESTAGIO I",
    img: "imagens/slime.png",
    evolvesTo: ["anemona", "minhoca", "pepinodomar"]
  },

  anemona: {
    id: "anemona",
    name: "2. ANEMONA",
    stage: "ESTAGIO II",
    img: "imagens/anemona.png",
    minLevel: 2,
    costBits: 40,
    evolvesTo: ["coral", "anemona2", "aguaviva"]
  },
  coral: { id: "coral", name: "3. CORAL", stage: "ESTAGIO III", img: "imagens/coral.png", minLevel: 4, costBits: 80, evolvesTo: [] },
  anemona2: { id: "anemona2", name: "4. ANEMONA 2", stage: "ESTAGIO III", img: "imagens/anemona2.png", minLevel: 4, costBits: 80, evolvesTo: [] },
  aguaviva: { id: "aguaviva", name: "5. AGUA VIVA", stage: "ESTAGIO III", img: "imagens/aguaviva.png", minLevel: 4, costBits: 80, evolvesTo: [] },

  minhoca: {
    id: "minhoca",
    name: "6. MINHOCA",
    stage: "ESTAGIO II",
    img: "imagens/minhoca.png",
    minLevel: 2,
    costBits: 40,
    evolvesTo: ["minhoca2", "tardigrado"]
  },
  minhoca2: {
    id: "minhoca2",
    name: "7. MINHOCA 2",
    stage: "ESTAGIO III",
    img: "imagens/minhoca2.png",
    minLevel: 3,
    costBits: 70,
    evolvesTo: ["minhoca3", "molusco"]
  },
  minhoca3: { id: "minhoca3", name: "8. MINHOCA 3", stage: "ESTAGIO IV", img: "imagens/minhoca3.png", minLevel: 5, costBits: 110, evolvesTo: ["planaria", "minhoca4"] },
  planaria: { id: "planaria", name: "9. PLANARIA", stage: "ESTAGIO IV", img: "imagens/planaria.png", minLevel: 5, costBits: 110, evolvesTo: [] },
  minhoca4: { id: "minhoca4", name: "10. MINHOCA 4", stage: "ESTAGIO IV", img: "imagens/minhoca4.png", minLevel: 5, costBits: 110, evolvesTo: [] },

  molusco: {
    id: "molusco",
    name: "11. MOLUSCO",
    stage: "ESTAGIO III",
    img: "imagens/molusco.png",
    minLevel: 4,
    costBits: 85,
    evolvesTo: ["caracol", "amonita"]
  },
  caracol: {
    id: "caracol",
    name: "12. CARACOL",
    stage: "ESTAGIO IV",
    img: "imagens/caracol.png",
    minLevel: 6,
    costBits: 120,
    evolvesTo: ["lesma", "caracol2"]
  },
  lesma: { id: "lesma", name: "13. LESMA", stage: "ESTAGIO V", img: "imagens/lesma.png", minLevel: 8, costBits: 160, evolvesTo: [] },
  caracol2: { id: "caracol2", name: "14. CARACOL 2", stage: "ESTAGIO V", img: "imagens/caracol2.png", minLevel: 8, costBits: 160, evolvesTo: [] },
  amonita: {
    id: "amonita",
    name: "15. AMONITA",
    stage: "ESTAGIO IV",
    img: "imagens/amonita.png",
    minLevel: 6,
    costBits: 120,
    evolvesTo: ["amonita2", "polvo"]
  },
  amonita2: { id: "amonita2", name: "16. AMONITA 2", stage: "ESTAGIO V", img: "imagens/amonita2.png", minLevel: 8, costBits: 160, evolvesTo: [] },
  polvo: { id: "polvo", name: "17. POLVO", stage: "ESTAGIO IV", img: "imagens/polvo.png", minLevel: 6, costBits: 120, evolvesTo: [] },

  tardigrado: {
    id: "tardigrado",
    name: "18. TARDIGRADO",
    stage: "ESTAGIO III",
    img: "imagens/tardigrado.png",
    minLevel: 3,
    costBits: 75,
    evolvesTo: ["tardigrado2", "artropode"]
  },
  tardigrado2: { id: "tardigrado2", name: "19. TARDIGRADO 2", stage: "ESTAGIO IV", img: "imagens/tardigrado2.png", minLevel: 5, costBits: 110, evolvesTo: [] },

  artropode: {
    id: "artropode",
    name: "20. ARTROPODE",
    stage: "ESTAGIO III",
    img: "imagens/artropode.png",
    minLevel: 4,
    costBits: 90,
    evolvesTo: ["aranha", "crustaceo"]
  },
  aranha: {
    id: "aranha",
    name: "21. ARANHA",
    stage: "ESTAGIO IV",
    img: "imagens/aranha.png",
    minLevel: 6,
    costBits: 130,
    evolvesTo: ["aranha2", "escorpiao"]
  },
  aranha2: { id: "aranha2", name: "22. ARANHA 2", stage: "ESTAGIO V", img: "imagens/aranha2.png", minLevel: 8, costBits: 170, evolvesTo: [] },
  escorpiao: { id: "escorpiao", name: "23. ESCORPIAO", stage: "ESTAGIO V", img: "imagens/escorpiao.png", minLevel: 8, costBits: 170, evolvesTo: [] },

  crustaceo: {
    id: "crustaceo",
    name: "24. CRUSTACEO",
    stage: "ESTAGIO IV",
    img: "imagens/crustaceo.png",
    minLevel: 6,
    costBits: 130,
    evolvesTo: ["insetoalado", "camarao"]
  },
  insetoalado: {
    id: "insetoalado",
    name: "25. INSETO ALADO",
    stage: "ESTAGIO V",
    img: "imagens/inseto.png",
    minLevel: 8,
    costBits: 170,
    evolvesTo: ["besouro", "mariposa", "formiga", "abelha", "libelula"]
  },
  besouro: { id: "besouro", name: "26. BESOURO", stage: "ESTAGIO VI", img: "imagens/besouro.png", minLevel: 10, costBits: 200, evolvesTo: [] },
  mariposa: { id: "mariposa", name: "27. MARIPOSA", stage: "ESTAGIO VI", img: "imagens/mariposa.png", minLevel: 10, costBits: 200, evolvesTo: [] },
  formiga: { id: "formiga", name: "28. FORMIGA", stage: "ESTAGIO VI", img: "imagens/formiga.png", minLevel: 10, costBits: 200, evolvesTo: [] },
  abelha: { id: "abelha", name: "29. ABELHA", stage: "ESTAGIO VI", img: "imagens/abelha.png", minLevel: 10, costBits: 200, evolvesTo: [] },
  libelula: { id: "libelula", name: "30. LIBELULA", stage: "ESTAGIO VI", img: "imagens/libelula.png", minLevel: 10, costBits: 200, evolvesTo: [] },

  camarao: {
    id: "camarao",
    name: "31. CAMARAO",
    stage: "ESTAGIO V",
    img: "imagens/camarao.png",
    minLevel: 8,
    costBits: 170,
    evolvesTo: ["caranguejo", "lagosta"]
  },
  caranguejo: { id: "caranguejo", name: "32. CARANGUEJO", stage: "ESTAGIO VI", img: "imagens/caranguejo.png", minLevel: 10, costBits: 200, evolvesTo: [] },
  lagosta: { id: "lagosta", name: "33. LAGOSTA", stage: "ESTAGIO VI", img: "imagens/lagosta.png", minLevel: 10, costBits: 200, evolvesTo: [] },

  pepinodomar: {
    id: "pepinodomar",
    name: "34. PEPINO DO MAR",
    stage: "ESTAGIO II",
    img: "imagens/pepinodomar.png",
    minLevel: 2,
    costBits: 45,
    evolvesTo: ["pepinodomar2", "peixe", "salamandra"]
  },
  pepinodomar2: {
    id: "pepinodomar2",
    name: "35. PEPINO DO MAR 2",
    stage: "ESTAGIO III",
    img: "imagens/pepinodomar2.png",
    minLevel: 4,
    costBits: 85,
    evolvesTo: ["pepinodomar3", "estreladomar", "ouricodomar"]
  },
  pepinodomar3: { id: "pepinodomar3", name: "36. PEPINO DO MAR 3", stage: "ESTAGIO IV", img: "imagens/pepinodomar3.png", minLevel: 6, costBits: 125, evolvesTo: [] },
  estreladomar: { id: "estreladomar", name: "37. ESTRELA DO MAR", stage: "ESTAGIO IV", img: "imagens/estreladomar.png", minLevel: 6, costBits: 125, evolvesTo: [] },
  ouricodomar: { id: "ouricodomar", name: "38. OURICO DO MAR", stage: "ESTAGIO IV", img: "imagens/ouricodomar.png", minLevel: 6, costBits: 125, evolvesTo: [] },

  peixe: {
    id: "peixe",
    name: "39. PEIXE",
    stage: "ESTAGIO III",
    img: "imagens/peixeraiado.png",
    minLevel: 3,
    costBits: 80,
    evolvesTo: ["peixeraiado", "tubarao"]
  },
  peixeraiado: {
    id: "peixeraiado",
    name: "40. PEIXE RAIADO",
    stage: "ESTAGIO IV",
    img: "imagens/peixeraiado.png",
    minLevel: 5,
    costBits: 120,
    evolvesTo: ["cavalomarinho", "baiacu", "piranha"]
  },
  cavalomarinho: { id: "cavalomarinho", name: "41. CAVALO MARINHO", stage: "ESTAGIO V", img: "imagens/cavalomarinho.png", minLevel: 7, costBits: 160, evolvesTo: [] },
  baiacu: { id: "baiacu", name: "42. BAIACU", stage: "ESTAGIO V", img: "imagens/baiacu.png", minLevel: 7, costBits: 160, evolvesTo: [] },
  piranha: { id: "piranha", name: "43. PIRANHA", stage: "ESTAGIO V", img: "imagens/piranha.png", minLevel: 7, costBits: 160, evolvesTo: [] },

  tubarao: {
    id: "tubarao",
    name: "44. TUBARAO",
    stage: "ESTAGIO IV",
    img: "imagens/tubarao.png",
    minLevel: 5,
    costBits: 120,
    evolvesTo: ["tubarao2", "raia"]
  },
  tubarao2: { id: "tubarao2", name: "45. TUBARAO 2", stage: "ESTAGIO V", img: "imagens/tubarao2.png", minLevel: 7, costBits: 160, evolvesTo: [] },
  raia: { id: "raia", name: "46. RAIA", stage: "ESTAGIO V", img: "imagens/raia.png", minLevel: 7, costBits: 160, evolvesTo: [] },

  salamandra: {
    id: "salamandra",
    name: "47. SALAMANDRA",
    stage: "ESTAGIO III",
    img: "imagens/salamandra.png",
    minLevel: 3,
    costBits: 85,
    evolvesTo: ["salamandra2", "lagarto", "cinodonte"]
  },
  salamandra2: {
    id: "salamandra2",
    name: "48. SALAMANDRA 2",
    stage: "ESTAGIO IV",
    img: "imagens/salamandra2.png",
    minLevel: 5,
    costBits: 125,
    evolvesTo: ["salamandra3", "cobracega", "sapo"]
  },
  salamandra3: { id: "salamandra3", name: "49. SALAMANDRA 3", stage: "ESTAGIO V", img: "imagens/salamandra3.png", minLevel: 7, costBits: 165, evolvesTo: [] },
  cobracega: { id: "cobracega", name: "50. COBRA-CEGA", stage: "ESTAGIO V", img: "imagens/cobracega.png", minLevel: 7, costBits: 165, evolvesTo: [] },
  sapo: { id: "sapo", name: "51. SAPO", stage: "ESTAGIO V", img: "imagens/sapo.png", minLevel: 7, costBits: 165, evolvesTo: [] },

  lagarto: {
    id: "lagarto",
    name: "52. LAGARTO",
    stage: "ESTAGIO IV",
    img: "imagens/lagarto.png",
    minLevel: 5,
    costBits: 130,
    evolvesTo: ["lagarto2", "serpente", "tartaruga", "arcossauro"]
  },
  lagarto2: { id: "lagarto2", name: "53. LAGARTO 2", stage: "ESTAGIO V", img: "imagens/lagarto2.png", minLevel: 7, costBits: 170, evolvesTo: [] },
  serpente: { id: "serpente", name: "54. SERPENTE", stage: "ESTAGIO V", img: "imagens/serpente.png", minLevel: 7, costBits: 170, evolvesTo: [] },
  tartaruga: { id: "tartaruga", name: "55. TARTARUGA", stage: "ESTAGIO V", img: "imagens/tartaruga.png", minLevel: 7, costBits: 170, evolvesTo: [] },

  arcossauro: {
    id: "arcossauro",
    name: "56. ARCOSSAURO",
    stage: "ESTAGIO V",
    img: "imagens/arcossauro.png",
    minLevel: 7,
    costBits: 180,
    evolvesTo: ["pterossauro", "crocodilo", "dinossauro"]
  },
  pterossauro: { id: "pterossauro", name: "57. PTEROSSAURO", stage: "ESTAGIO VI", img: "imagens/pterossauro.png", minLevel: 9, costBits: 220, evolvesTo: [] },
  crocodilo: { id: "crocodilo", name: "58. CROCODILO", stage: "ESTAGIO VI", img: "imagens/crocodilo.png", minLevel: 9, costBits: 220, evolvesTo: [] },
  dinossauro: {
    id: "dinossauro",
    name: "59. DINOSSAURO",
    stage: "ESTAGIO VI",
    img: "imagens/dinossauro.png",
    minLevel: 9,
    costBits: 220,
    evolvesTo: ["ave", "sauropode", "parassaurolofo", "triceratops", "estegossauro", "paquicefalossauro", "tiranossauro"]
  },
  ave: { id: "ave", name: "60. AVE", stage: "ESTAGIO VII", img: "imagens/ave.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  sauropode: { id: "sauropode", name: "61. SAUROPODE", stage: "ESTAGIO VII", img: "imagens/sauropode.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  parassaurolofo: { id: "parassaurolofo", name: "62. PARASSAUROLOFO", stage: "ESTAGIO VII", img: "imagens/dinossauro.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  triceratops: { id: "triceratops", name: "63. TRICERATOPS", stage: "ESTAGIO VII", img: "imagens/triceratops.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  estegossauro: { id: "estegossauro", name: "64. ESTEGOSSAURO", stage: "ESTAGIO VII", img: "imagens/estegossauro.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  paquicefalossauro: { id: "paquicefalossauro", name: "65. PAQUICEFALOSSAURO", stage: "ESTAGIO VII", img: "imagens/paquicefalossauro.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  tiranossauro: { id: "tiranossauro", name: "66. TIRANOSSAURO", stage: "ESTAGIO VII", img: "imagens/tiranossauro.png", minLevel: 11, costBits: 260, evolvesTo: [] },

  cinodonte: {
    id: "cinodonte",
    name: "67. CINODONTE",
    stage: "ESTAGIO IV",
    img: "imagens/cinodonte.png",
    minLevel: 5,
    costBits: 130,
    evolvesTo: ["mamifero", "cinodonte2"]
  },
  mamifero: {
    id: "mamifero",
    name: "68. MAMIFERO",
    stage: "ESTAGIO V",
    img: "imagens/mamifero.png",
    minLevel: 7,
    costBits: 180,
    evolvesTo: ["ornitorrinco", "marsupial", "placentario"]
  },
  ornitorrinco: {
    id: "ornitorrinco",
    name: "69. ORNITORRINCO",
    stage: "ESTAGIO VI",
    img: "imagens/ornitorrinco.png",
    minLevel: 9,
    costBits: 220,
    evolvesTo: ["ornitorrinco2", "equidna"]
  },
  ornitorrinco2: { id: "ornitorrinco2", name: "70. ORNITORRINCO 2", stage: "ESTAGIO VII", img: "imagens/ornitorrinco2.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  equidna: { id: "equidna", name: "71. EQUIDNA", stage: "ESTAGIO VII", img: "imagens/equidna.png", minLevel: 11, costBits: 260, evolvesTo: [] },

  marsupial: {
    id: "marsupial",
    name: "72. MARSUPIAL",
    stage: "ESTAGIO VI",
    img: "imagens/marsupial.png",
    minLevel: 9,
    costBits: 220,
    evolvesTo: ["vombatecoala", "diabodatasmania", "canguru"]
  },
  vombatecoala: { id: "vombatecoala", name: "73. VOMBATE / COALA", stage: "ESTAGIO VII", img: "imagens/vombate.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  diabodatasmania: { id: "diabodatasmania", name: "74. DIABO DA TASMANIA", stage: "ESTAGIO VII", img: "imagens/diabodatasmania.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  canguru: { id: "canguru", name: "75. CANGURU", stage: "ESTAGIO VII", img: "imagens/canguru.png", minLevel: 11, costBits: 260, evolvesTo: [] },

  placentario: {
    id: "placentario",
    name: "76. PLACENTARIO",
    stage: "ESTAGIO VI",
    img: "imagens/placentario.png",
    minLevel: 9,
    costBits: 220,
    evolvesTo: ["cavalo", "baleia", "morcego", "cachorro", "gato", "rato"]
  },
  cavalo: { id: "cavalo", name: "77. CAVALO", stage: "ESTAGIO VII", img: "imagens/cavalo.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  baleia: { id: "baleia", name: "78. BALEIA", stage: "ESTAGIO VII", img: "imagens/baleia.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  morcego: { id: "morcego", name: "79. MORCEGO", stage: "ESTAGIO VII", img: "imagens/morcego.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  cachorro: { id: "cachorro", name: "80. CACHORRO", stage: "ESTAGIO VII", img: "imagens/cachorro.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  gato: { id: "gato", name: "81. GATO", stage: "ESTAGIO VII", img: "imagens/gato.png", minLevel: 11, costBits: 260, evolvesTo: [] },
  rato: { id: "rato", name: "82. RATO", stage: "ESTAGIO VII", img: "imagens/rato.png", minLevel: 11, costBits: 260, evolvesTo: [] },

  cinodonte2: { id: "cinodonte2", name: "83. CINODONTE 2", stage: "ESTAGIO V", img: "imagens/cindonte2.png", minLevel: 7, costBits: 170, evolvesTo: [] }
};
