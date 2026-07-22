import { Product, Testimonial, FaqItem } from '../types';

import imgMora from '../assets/images/batido_mora_1784751960037.jpg';
import imgFresa from '../assets/images/batido_fresa_1784751983045.jpg';
import imgMelon from '../assets/images/batido_melon_1784752024573.jpg';
import imgGuanabana from '../assets/images/batido_guanabana_1784751995535.jpg';
import imgTortilla from '../assets/images/tortilla_cafe_1784752008990.jpg';
import imgTostada from '../assets/images/tostada_queso_mortadela_1784752156617.jpg';
import imgEmprendedora from '../assets/images/mujer_emprendedora_jhoana_1784752502393.jpg';
import imgFondoFrutas from '../assets/images/fondo_frutas_frescas_1784752604619.jpg';

export { imgMora, imgFresa, imgMelon, imgGuanabana, imgTortilla, imgTostada, imgEmprendedora, imgFondoFrutas };

export const HERO_DATA = {
  headlineMain: "¿Cansado de gastar de más en comida que ni siquiera sabe bien?",
  headlineSub: "Come rico, fresco y casero... ¡desde $1.00!",
  subheadlineText: "Descubre la opción de alimentación que miles de estudiantes y trabajadores ya eligieron: batidos naturales cremosos y tortillas caseras recién hechas, preparadas con amor y listas en minutos — sin sacrificar tu bolsillo ni tu salud.",
};

export const PROBLEM_DATA = {
  title: "Seamos honestos por un momento...",
  paragraphs: [
    "Cada día te enfrentas al mismo dilema: tienes hambre, tienes prisa y tienes que cuidar el dinero. Y cuando buscas algo que comer, las opciones que encuentras son siempre las mismas:",
    "La comida rápida de la esquina que te deja con el estómago pesado y la billetera vacía. Los paquetes procesados del supermercado, llenos de conservantes que tú mismo no puedes pronunciar. El restaurante que promete \"comida casera\" pero te cobra como si fuera un banquete.",
    "Y lo peor de todo: terminas comiendo algo que ni te nutre, ni te satisface, ni te alcanza el presupuesto."
  ],
  questions: [
    "¿Te suena familiar llegar a clase o al trabajo con el estómago gruñendo porque no tuviste tiempo de desayunar bien?",
    "¿O gastar en comida chatarra solo porque era lo más rápido disponible?",
    "¿O sentir esa culpa de saber que tu cuerpo merece algo mejor, pero no encontrar una opción accesible?"
  ],
  conclusion: "No es tu culpa. El problema es que nadie te había ofrecido la combinación correcta: comida de verdad, hecha con ingredientes frescos, al precio que tú puedes pagar. Hasta ahora."
};

export const STORY_DATA = {
  title: "Jhoana Bravo lo vivió en carne propia",
  paragraphs: [
    "Como tantas personas, hubo un tiempo en que empezar el día sin un desayuno decente era la norma. Entre las prisas de la mañana, el transporte, los compromisos del día, comer bien se convertía en un lujo que no siempre se podía permitir.",
    "Y un día, mientras preparaba en casa sus batidos de siempre y sus tortillas de toda la vida — esas recetas que aprendió con paciencia y que nunca fallan — pensó algo muy sencillo pero poderoso:",
    "\"¿Por qué no compartir esto con las personas que, como yo, necesitan una opción real?\"",
    "No un producto industrial. No algo calentado en microondas. Sino algo preparado con los mismos ingredientes frescos que ella usa para su familia. Con la misma dedicación de siempre. Con el precio que cualquier estudiante o trabajador puede pagar sin pensarlo dos veces.",
    "Así nació lo que hoy miles de personas en su comunidad ya conocen como su desayuno favorito: los Batidos y Tortillas de Jhoana.",
    "Porque detrás de cada vaso y cada tortilla hay una historia de alguien que entendió lo que significa necesitar algo bueno, rápido y honesto."
  ]
};

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'tortilla-cafe',
    name: "Tortilla Casera con Café",
    price: 1.00,
    description: "La combinación clásica que nunca decepciona: masa preparada con receta propia, cocinada al instante frente a ti, acompañada de un café caliente recién preparado.",
    tag: "Más Económica",
    features: [
      "Masa artesanal con receta propia",
      "Cocinada al instante frente a ti",
      "Acompañada de café caliente recién pasado",
      "Ingredientes frescos del día",
      "Suficiente para una merienda o desayuno completo"
    ]
  },
  {
    id: 'tostada-queso-mortadela',
    name: "Tostada de Queso con Mortadela",
    price: 1.00,
    description: "Crujiente tostada dorada a la plancha con generosa capa de queso derretido y mortadela seleccionada, preparada al segundo para ti.",
    tag: "¡Novedad Riquísima!",
    features: [
      "Queso derretido de alta calidad",
      "Mortadela sabrosa y fresca",
      "Pan crujiente dorado a la plancha",
      "Ideal para combinar con tu batido o café",
      "Sabor casero irresistible por solo $1.00"
    ]
  },
  {
    id: 'batido-natural',
    name: "Batido Natural Fresco",
    price: 2.00,
    description: "Preparados al momento con frutas frescas seleccionadas, sin conservantes, sin colorantes artificiales y sin complicaciones. Cremosos, nutritivos y con sabor casero.",
    tag: "Más Popular",
    popular: true,
    features: [
      "Frutas frescas de temporada seleccionadas",
      "Sin azúcar añadida artificial",
      "Textura cremosa y consistente",
      "Tamaño generoso y satisfactorio",
      "Sin conservantes ni colorantes"
    ]
  },
  {
    id: 'desayuno-completo',
    name: "Desayuno Completo Jhoana",
    price: 3.00,
    description: "La combinación perfecta para arrancar el día con el máximo nivel de energía y nutrición real. Incluye Batido Natural + Tortilla Casera + Café Caliente.",
    tag: "Mejor Valor",
    features: [
      "1x Batido Natural cremoso a elección",
      "1x Tortilla Casera caliente recién hecha",
      "1x Café caliente freshly brewed",
      "Ahorro garantizado y nutrición total",
      "El desayuno favorito de estudiantes y trabajadores"
    ]
  }
];

export const BENEFITS_DATA = [
  {
    number: "01",
    title: "Empieza el día con energía real, no con azúcar artificial",
    desc: "Los batidos naturales te dan los nutrientes que tu cuerpo necesita sin los picos y caídas de energía que provocan los productos procesados. Fruta de verdad, vitaminas de verdad."
  },
  {
    number: "02",
    title: "Ahorra dinero sin sacrificar calidad",
    desc: "Por $1.00 tienes una tortilla casera con café, y por $2.00 un batido natural completo. Comparado con cualquier otra opción en la calle, el ahorro es real y mensurable. En un mes, esa diferencia importa."
  },
  {
    number: "03",
    title: "Come tranquilo, sabes exactamente qué estás consumiendo",
    desc: "Sin ingredientes misteriosos, sin aditivos que no conoces. Ingredientes frescos, receta casera, preparación visible. Esa tranquilidad no tiene precio."
  },
  {
    number: "04",
    title: "Listo en minutos, perfecto para tu ritmo de vida",
    desc: "No tienes que esperar ni reorganizar tu día. Los batidos y tortillas se preparan rápidamente para que tú sigas con tu horario sin contratiempos."
  },
  {
    number: "05",
    title: "Un sabor que recuerda a lo hecho en casa",
    desc: "Hay algo que ninguna cadena de comida puede reproducir: el sabor auténtico de lo casero. Ese que te recuerda a la cocina de tu familia, ese que satisface de verdad."
  },
  {
    number: "06",
    title: "Opciones que se adaptan a lo que necesitas en el momento",
    desc: "¿Quieres algo ligero y refrescante? El batido. ¿Algo más contundente para arrancar la mañana? La tortilla con café. Siempre hay una opción para lo que tu cuerpo pide."
  },
  {
    number: "07",
    title: "Apoyas a un emprendimiento local y honesto",
    desc: "Cada compra que haces no va a una corporación. Va directamente a Jhoana, quien prepara todo con sus propias manos. Eso tiene un valor diferente."
  },
  {
    number: "08",
    title: "Próximamente combos y promociones especiales",
    desc: "Al ser cliente frecuente, serás el primero en acceder a combos, descuentos y promociones que harán que tu presupuesto rinda todavía más."
  }
];

export const HOW_IT_WORKS_DATA = [
  {
    step: "Paso 1",
    title: "Elige tu opción",
    description: "Decides si quieres un batido natural ($2.00), una tortilla con café ($1.00), o ambos para un desayuno completo ($3.00)."
  },
  {
    step: "Paso 2",
    title: "Se prepara frente a ti",
    description: "Jhoana prepara tu pedido al momento, con los ingredientes frescos del día. Nada está pre-hecho ni calentado de horas antes."
  },
  {
    step: "Paso 3",
    title: "Lo recibes y disfrutas",
    description: "En cuestión de minutos tienes en tus manos algo fresco, caliente (o frío, en el caso del batido) y delicioso, listo para llevar o consumir."
  },
  {
    step: "Paso 4",
    title: "Resuelto si algo no está bien",
    description: "La garantía de frescura y satisfacción aplica desde el primer momento. Sin discusiones ni complicaciones."
  }
];

export const TRANSFORMATION_DATA = {
  before: {
    title: "ANTES de conocer los Batidos y Tortillas de Jhoana:",
    points: [
      "Sales de casa sin desayunar porque no tuviste tiempo.",
      "A media mañana sientes cansancio y hambre acumulada.",
      "Gastas en comida chatarra rápida que cuesta $5-$8 y cae pesada.",
      "Llegas a clase o al trabajo sin la energía que necesitas.",
      "Al final del mes no entiendes en qué se fue tanto dinero en comida."
    ]
  },
  after: {
    title: "DESPUÉS de hacer de esto tu opción habitual:",
    points: [
      "Empiezas el día con algo fresco y nutritivo que tu cuerpo agradece.",
      "Te sientes satisfecho sin ese peso molesto en el estómago.",
      "Tu presupuesto de comida baja notablemente sin bajar la calidad.",
      "Tienes una opción confiable, rápida y siempre deliciosa.",
      "Apoyas a alguien de tu comunidad que prepara todo con genuino cuidado."
    ]
  }
};

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    quote: "Yo desayuno con Jhoana de lunes a viernes. El batido de fruta me tiene lleno hasta el mediodía y cuesta menos que cualquier cosa que pueda comprar en otro sitio. Eso no lo cambio.",
    author: "Carlos M.",
    age: 22,
    role: "Estudiante universitario",
    category: "estudiante",
    rating: 5
  },
  {
    id: '2',
    quote: "Lo que más me gusta es que sé que está hecho fresco. Lo ves, lo sientes. No es algo sacado de un paquete. La tortilla con café es perfecta para empezar a trabajar sin gastar de más.",
    author: "Mariela R.",
    age: 35,
    role: "Trabajadora administrativa",
    category: "trabajador",
    rating: 5
  },
  {
    id: '3',
    quote: "Pasé meses buscando algo que fuera rico, que no me cayera pesado y que no me vaciara la cartera. Los batidos de Jhoana son exactamente eso. Ya se los recomendé a todos mis compañeros.",
    author: "Diego F.",
    age: 19,
    role: "Estudiante de bachillerato",
    category: "estudiante",
    rating: 5
  },
  {
    id: '4',
    quote: "Soy mamá y a veces no tengo tiempo de preparar el desayuno antes de salir. Saber que puedo pasar donde Jhoana y llevarme algo bueno para mí y para mi hijo mayor me da mucha tranquilidad. Y el precio es más que justo.",
    author: "Patricia L.",
    age: 42,
    role: "Docente",
    category: "docente",
    rating: 5
  },
  {
    id: '5',
    quote: "Honestamente no esperaba que algo tan económico fuera tan bueno. Pero el batido estaba cremoso, fresco y con buen sabor. No exagero cuando digo que es mejor que cosas que me han cobrado el triple.",
    author: "Sebastián V.",
    age: 28,
    role: "Técnico de mantenimiento",
    category: "tecnico",
    rating: 5
  }
];

export const BONUSES_DATA = [
  {
    title: "Próximamente: Combos especiales",
    description: "Combinaciones de batido + tortilla a un precio especialmente reducido, pensado para que puedas desayunar completo gastando todavía menos."
  },
  {
    title: "Próximamente: Descuentos por fidelidad",
    description: "Para quienes se conviertan en clientes regulares. Tu constancia tendrá recompensa directa en tu bolsillo."
  },
  {
    title: "Próximamente: Promociones sorpresa",
    description: "Anunciadas con anticipación para que puedas aprovecharlas al máximo con tus amigos o compañeros."
  }
];

export const GUARANTEE_DATA = {
  title: "Garantía Total de Frescura, Calidad y Satisfacción",
  subtitle: "Jhoana está tan segura de la calidad de lo que prepara que ofrece una garantía simple y directa:",
  text: "Si tu batido o tu tortilla presenta cualquier problema de calidad — si no está fresco, si no tiene el sabor que promete, si hay cualquier inconformidad justificada — tienes dos opciones: cambio inmediato del producto o devolución completa de tu dinero.",
  points: [
    "Sin preguntas incómodas.",
    "Sin burocracia ni trámites.",
    "Sin pelear por lo que es justo."
  ],
  quote: "Esta garantía existe porque Jhoana sabe lo que entrega y confía en ello. No es un adorno en la página de ventas. Es un compromiso real de alguien que pone su nombre en cada preparación."
};

export const FAQS_DATA: FaqItem[] = [
  {
    question: "¿Con qué frutas se preparan los batidos?",
    answer: "Los batidos se preparan con frutas frescas de temporada, seleccionadas por su calidad y sabor. La disponibilidad puede variar según la temporada, pero siempre son frutas naturales y frescas, nunca procesadas ni de paquete."
  },
  {
    question: "¿Los productos están disponibles todo el día?",
    answer: "La disponibilidad depende de los ingredientes frescos del día. Se recomienda acercarse en horario de mañana para garantizar que encuentres lo que buscas. Una vez que los insumos del día se terminan, no hay más producción hasta el día siguiente."
  },
  {
    question: "¿Puedo pedir para llevar?",
    answer: "Sí, completamente. Los batidos y tortillas son perfectos para llevar. Puedes consumirlos en el camino al trabajo, a clase, o donde lo necesites."
  },
  {
    question: "¿Qué pasa si no me gusta lo que recibí?",
    answer: "La garantía de satisfacción aplica de inmediato. Si hay algún problema de calidad, Jhoana te cambia el producto o te devuelve tu dinero sin complicaciones. Solo necesitas mencionarlo en el momento."
  },
  {
    question: "¿Van a haber combos o descuentos pronto?",
    answer: "Sí. Jhoana está preparando combos y promociones especiales para sus clientes. La mejor manera de enterarte primero es siendo cliente frecuente y estar atento a los anuncios."
  },
  {
    question: "¿Los precios son fijos o pueden cambiar?",
    answer: "Los precios actuales ($2.00 el batido, $1.00 la tortilla con café) se mantienen como parte del compromiso de ofrecer una opción económica accesible. Cualquier cambio o promoción especial se comunicará con anticipación."
  },
  {
    question: "¿Puedo hacer pedidos anticipados para grupos o eventos?",
    answer: "Esto es algo que puede conversarse directamente con Jhoana según disponibilidad. Si tienes una necesidad especial o un grupo, lo mejor es consultarlo directamente para ver qué se puede organizar."
  }
];

export const ABOUT_CREATOR = {
  title: "Jhoana Bravo no es una empresa. Es una persona real con un propósito claro.",
  paragraphs: [
    "Jhoana conoce de primera mano lo que significa querer comer bien sin poder gastar mucho. Conoce el valor de los ingredientes frescos porque los elige ella misma. Conoce sus recetas porque las ha preparado incontables veces, perfeccionándolas con el tiempo.",
    "Lo que Jhoana ofrece no viene de un manual corporativo ni de una cocina industrial. Viene de años de experiencia preparando comida de verdad, del tipo que se aprende en casa y se perfecciona con práctica y cuidado.",
    "Cada batido y cada tortilla que sale de sus manos lleva el estándar que ella misma aplica cuando cocina para su propia familia. Ese es su filtro de calidad más exigente, y es el mismo que aplica contigo.",
    "Cuando le compras a Jhoana, no eres un número de pedido. Eres alguien a quien ella quiere ver bien atendido, satisfecho y que quiera volver mañana. Ese es su negocio y ese es su compromiso."
  ]
};

export const LOCATION_DATA = {
  city: "Shushufindi",
  address: "Vía Atahualpa, salida al cementerio",
  hours: "Atención lunes a viernes desde las 7am a 10pm",
  fullAddress: "Shushufindi — Vía Atahualpa, salida al cementerio (Atención: Lun a Vie 7am - 10pm)",
  phone: "0980414262",
  whatsappNumber: "593980414262",
  displayPhone: "0980414262",
  slogan: "¡Ven, toma el buen batido de Shushufindi!"
};

export const MENU_ITEMS = [
  {
    id: 'batido-mora',
    name: 'Batido de Mora',
    category: 'batido',
    price: 2.00,
    description: 'Preparado al instante con mora silvestre seleccionada, cremoso y lleno de antioxidantes.',
    image: imgMora,
    tag: 'Súper Popular'
  },
  {
    id: 'batido-fresa',
    name: 'Batido de Fresa',
    category: 'batido',
    price: 2.00,
    description: 'Fresas maduras recién batidas con textura suave y sabor dulce 100% natural.',
    image: imgFresa,
    tag: 'El Favorito'
  },
  {
    id: 'batido-melon',
    name: 'Batido de Melón',
    category: 'batido',
    price: 2.00,
    description: 'Melón aromático, dulce, frío y altamente hidratante para empezar tu jornada con energía.',
    image: imgMelon,
    tag: 'Súper Refrescante'
  },
  {
    id: 'batido-guanabana',
    name: 'Batido de Guanábana',
    category: 'batido',
    price: 2.00,
    description: 'Pulpa de guanábana exótica y cremosísima, una delicia nutritiva hecha al momento.',
    image: imgGuanabana,
    tag: 'Especial de la Casa'
  },
  {
    id: 'tortilla-cafe',
    name: 'Tortilla Casera con Café',
    category: 'tortilla',
    price: 1.00,
    description: 'Masa casera doradita en la plancha al instante frente a ti, servida con café pasado caliente.',
    image: imgTortilla,
    tag: 'Insuperable $1.00'
  },
  {
    id: 'tostada-queso-mortadela',
    name: 'Tostada de Queso con Mortadela',
    category: 'tostada',
    price: 1.00,
    description: 'Tostada crujiente doradita al instante a la plancha con queso derretido y mortadela especial.',
    image: imgTostada,
    tag: '¡Novedad Riquísima! $1.00'
  }
];

export const FRUIT_OPTIONS = [
  "Mora fresca",
  "Fresa natural",
  "Melón dulce",
  "Guanábana cremosa"
];
