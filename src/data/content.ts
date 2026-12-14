import heroCumpleanosImg from '../assets/images/hero_cumpleanos_globos_1797261117789.jpg';
import galeriaMosaicoImg from '../assets/images/galeria_mosaico_globos_1797261119695.jpg';
import galeriaCandyBarImg from '../assets/images/galeria_candy_bar_1797261121287.jpg';
import galeriaSafariImg from '../assets/images/galeria_cumpleanos_safari_1797261122242.jpg';
import galeriaArcoirisImg from '../assets/images/galeria_cumpleanos_arcoiris_1797261122104.jpg';
import galeriaIntegralImg from '../assets/images/galeria_escenografia_integral_1797261123236.jpg';

export type ProposalId = 'pastel' | 'editorial' | 'jardin';

export interface StyleProposal {
  id: ProposalId;
  name: string;
  summary: string;
  fontsLabel: string;
  swatches: [string, string, string];
}

export const STYLE_PROPOSALS: StyleProposal[] = [
  {
    id: 'pastel',
    name: '1. Fiesta Pastel',
    summary: 'Cercana, dulce y luminosa con tipografía redondeada',
    fontsLabel: 'Fredoka + Nunito',
    swatches: ['#FFFDF9', '#DF3F77', '#F4B740'],
  },
  {
    id: 'editorial',
    name: '2. Taller Editorial',
    summary: 'Elegante y artesanal con aires de revista de eventos',
    fontsLabel: 'Fraunces + Plus Jakarta',
    swatches: ['#FAF8F5', '#D23B6C', '#E59B4C'],
  },
  {
    id: 'jardin',
    name: '3. Jardín de Globos',
    summary: 'Fresca, viva y moderna con acentos menta y rosa',
    fontsLabel: 'Bricolage + DM Sans',
    swatches: ['#FFFFFF', '#D93878', '#3FA68A'],
  },
];

export interface ServicePackage {
  id: 'basico' | 'tematico' | 'integral';
  number: string;
  name: string;
  price: number;
  priceFormatted: string;
  audience: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export const SERVICES: ServicePackage[] = [
  {
    id: 'basico',
    number: '01',
    name: 'Básico',
    price: 150,
    priceFormatted: '150 €',
    audience: 'Ideal para celebraciones íntimas en casa o merienda familiar',
    description:
      'Decoración focal (arco o guirnalda orgánica principal + centro de mesa o backdrop sencillo) y montaje básico, con o sin recogida según acuerdo.',
    highlights: [
      'Arco o guirnalda orgánica principal en la paleta elegida',
      'Centro de mesa coordinado o backdrop sencillo',
      'Montaje básico en el espacio de la fiesta',
      'Opción con o sin recogida según acuerdo',
    ],
  },
  {
    id: 'tematico',
    number: '02',
    name: 'Temático',
    price: 300,
    priceFormatted: '300 €',
    audience: 'Pensado para unos 15–20 asistentes · El más solicitado',
    description:
      'Decoración temática coordinada + candy bar de tamaño medio (para unos 15–20 asistentes) + soportes/mobiliario auxiliar + papelería básica + montaje/recogida.',
    highlights: [
      'Decoración temática coordinada con globos y elementos a juego',
      'Candy bar de tamaño medio preparado para 15–20 asistentes',
      'Soportes y mobiliario auxiliar incluidos en préstamo',
      'Papelería básica personalizada (guirnalda, cartel y toppers)',
      'Montaje completo y recogida al finalizar el evento',
    ],
    featured: true,
  },
  {
    id: 'integral',
    number: '03',
    name: 'Integral',
    price: 500,
    priceFormatted: '500 €',
    audience: 'Celebraciones completas a medida sin preocuparte por nada',
    description:
      'Escenografía más amplia, candy bar ampliado, mobiliario/paneles a medida, papelería completa, montaje y desmontaje y posible coordinación con animación, tarta o merienda.',
    highlights: [
      'Escenografía amplia con mosaico o gran instalación orgánica de globos',
      'Candy bar ampliado y mesas infantiles vestidas al detalle',
      'Mobiliario y paneles curvos pintados a medida de la temática',
      'Papelería completa personalizada para toda la fiesta',
      'Montaje, desmontaje y posible coordinación con animación, tarta o merienda',
    ],
  },
];

export type GalleryCategory = 'todos' | 'mosaicos' | 'tematicos' | 'candybar';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'todos'>;
  categoryLabel: string;
  packRef: string;
  caption: string;
  image: string;
  alt: string;
  featuredSpan?: boolean;
}

export const HERO_IMAGE = {
  src: heroCumpleanosImg,
  alt: 'Decoración de cumpleaños infantil con arco orgánico de globos pastel, panel de madera y mesa dulce iluminada con luz natural',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'mosaico-5',
    title: 'Mosaico de globos número 5',
    category: 'mosaicos',
    categoryLabel: 'Mosaicos de globos',
    packRef: 'Pack Temático',
    caption:
      'Número gigante artesanal relleno de miniglobos en tonos rosa empolvado, crema y champán junto a guirnalda orgánica.',
    image: galeriaMosaicoImg,
    alt: 'Mosaico gigante de globos con forma de número cinco en tonos rosa pastel y crema junto a mesa de cumpleaños',
    featuredSpan: true,
  },
  {
    id: 'candy-bar-olivia',
    title: 'Candy bar jardín romántico',
    category: 'candybar',
    categoryLabel: 'Candy bar',
    packRef: 'Pack Temático',
    caption:
      'Mesa dulce completa para 20 invitados con soportes cerámicos, papelería personalizada y arco orgánico en rosa y eucalipto.',
    image: galeriaCandyBarImg,
    alt: 'Candy bar infantil con tarta de dos pisos, cupcakes, macarons y guirnalda de globos en verde salvia y rosa',
  },
  {
    id: 'safari-natural',
    title: 'Cumpleaños temático Safari',
    category: 'tematicos',
    categoryLabel: 'Cumpleaños temáticos',
    packRef: 'Pack Temático',
    caption:
      'Escenografía cálida de sabana con siluetas de madera, taburetes de ratán y guirnalda orgánica en verdes y tierra.',
    image: galeriaSafariImg,
    alt: 'Cumpleaños temático de safari con jirafa y león de madera, arco de globos verde y arena y mesa de merienda',
  },
  {
    id: 'arcoiris-pastel',
    title: 'Fiesta Arcoíris y nubes',
    category: 'tematicos',
    categoryLabel: 'Cumpleaños temáticos',
    packRef: 'Pack Integral',
    caption:
      'Paneles curvos en pastel, nube de globos multicolor y mesa baja infantil con cojines para una merienda inolvidable.',
    image: galeriaArcoirisImg,
    alt: 'Escenografía de cumpleaños temático arcoíris con paneles pastel, gran arco de globos y mesa baja con cojines para niños',
    featuredSpan: true,
  },
  {
    id: 'pabellon-integral',
    title: 'Escenografía en jardín',
    category: 'candybar',
    categoryLabel: 'Candy bar',
    packRef: 'Pack Integral',
    caption:
      'Montaje integral al aire libre con paneles a medida, gran cascada de globos, zona infantil completa y banderines de papel.',
    image: galeriaIntegralImg,
    alt: 'Celebración infantil integral en pérgola de jardín con paneles pastel, globos orgánicos y mesas infantiles',
  },
  {
    id: 'rincon-organico',
    title: 'Arco orgánico y backdrop de madera',
    category: 'mosaicos',
    categoryLabel: 'Mosaicos de globos',
    packRef: 'Pack Básico',
    caption:
      'Decoración focal en melocotón, arena y rosa claro con panel circular de madera y guirnalda textil artesanal.',
    image: heroCumpleanosImg,
    alt: 'Arco orgánico de globos pastel junto a panel semicircular de madera y mesa de cumpleaños en salón luminoso',
  },
];

export interface GoogleReview {
  id: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  serviceUsed: string;
  text: string;
}

export const GOOGLE_RATING_SUMMARY = {
  score: '4,7',
  totalReviews: 128,
};

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Laura Martínez',
    initials: 'LM',
    rating: 5,
    date: 'Hace 2 semanas',
    serviceUsed: 'Pack Temático · Cumpleaños 5 años',
    text: 'Contratamos el pack Temático para el quinto cumpleaños de Sofía y superó todas nuestras expectativas. El mosaico de globos con el número 5 y el candy bar quedaron de revista. Puntualísimas en el montaje y en la recogida.',
  },
  {
    id: 'rev-2',
    author: 'Carlos y Marta Gómez',
    initials: 'CG',
    rating: 5,
    date: 'Hace 1 mes',
    serviceUsed: 'Pack Integral · Fiesta Safari',
    text: 'No tuvimos que preocuparnos de absolutamente nada. Nos ayudaron hasta a coordinar la tarta y la animación. Los niños alucinaron al entrar y todos los padres nos preguntaron por Mi bella Lola.',
  },
  {
    id: 'rev-3',
    author: 'Beatriz Navarro',
    initials: 'BN',
    rating: 5,
    date: 'Hace 2 meses',
    serviceUsed: 'Pack Básico · 1er cumpleaños',
    text: 'Buscábamos algo bonito pero sin recargar el salón de casa para el primer cumple de Mateo. El arco orgánico en tonos pastel y el centro de mesa transformaron por completo la sala. Trato cercano y diez en detalles.',
  },
];

export const EXTRA_GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-4',
    author: 'Elena Ruiz',
    initials: 'ER',
    rating: 5,
    date: 'Hace 3 meses',
    serviceUsed: 'Pack Temático · Arcoíris pastel',
    text: 'Cuidan cada detalle de la papelería y los colores de los globos. Es el segundo año seguido que celebramos el cumple de nuestra hija con ellas y repetiremos seguro.',
  },
  {
    id: 'rev-5',
    author: 'Javier Serrano',
    initials: 'JS',
    rating: 4,
    date: 'Hace 3 meses',
    serviceUsed: 'Pack Básico · Merienda familiar',
    text: 'Muy buena comunicación desde el primer WhatsApp y montaje rapidísimo. Todo quedó precioso y los globos aguantaron intactos días después de la fiesta.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '¿Con cuánta antelación conviene reservar la fecha?',
    answer:
      'Recomendamos reservar al menos con 3 o 4 semanas de antelación, especialmente para fines de semana y meses de primavera. Si tu fecha es más próxima, escríbenos igualmente: siempre intentamos hacer hueco si tenemos disponibilidad.',
  },
  {
    id: 'faq-2',
    question: '¿Podemos elegir cualquier temática y colores para el cumpleaños?',
    answer:
      'Sí, diseñamos cada propuesta a medida según los gustos y la edad del peque: desde safaris, arcoíris, espacio o unicornios hasta temáticas personalizadas con mosaicos de globos de su número o inicial.',
  },
  {
    id: 'faq-3',
    question: '¿Cómo funciona el montaje y la recogida del mobiliario?',
    answer:
      'Llegamos entre 1,5 y 3 horas antes de que empiecen los invitados, según el pack contratado, para dejarlo todo listo. En los packs Temático e Integral volvemos al terminar la fiesta para desmontar y recoger los paneles y soportes; los globos os los podéis quedar si queréis.',
  },
  {
    id: 'faq-4',
    question: '¿En qué zonas trabajáis y tiene coste el desplazamiento?',
    answer:
      'Nos desplazamos a domicilios, locales privados, restaurantes y fincas en Madrid capital y alrededores (hasta 25 km incluidos). Para ubicaciones más alejadas calculamos el kilometraje exacto antes de confirmar la reserva.',
  },
  {
    id: 'faq-5',
    question: '¿Cómo se confirma la reserva y cuáles son las formas de pago?',
    answer:
      'Para bloquear tu fecha solicitamos una señal del 30 % mediante Bizum o transferencia bancaria, y el resto se abona el día del montaje. Si surge un imprevisto médico con el peque, buscamos juntos una nueva fecha sin coste adicional.',
  },
  {
    id: 'faq-6',
    question: '¿Podéis coordinar también la tarta, merienda o animación infantil?',
    answer:
      'Sí. En el pack Integral —y bajo consulta en el pack Temático— colaboramos con obradores artesanales locales (con opciones sin gluten, sin lactosa o sin frutos secos) y animadores de confianza para que tengas todo resuelto con un único contacto.',
  },
];

export const CONTACT_INFO = {
  phoneDisplay: '612 345 678',
  phoneHref: 'tel:+34612345678',
  whatsappHref:
    'https://wa.me/34612345678?text=Hola%20Mi%20bella%20Lola%2C%20me%20gustar%C3%ADa%20consultar%20disponibilidad%20para%20un%20cumplea%C3%B1os',
  email: 'hola@mibellalola.es',
  emailHref: 'mailto:hola@mibellalola.es',
  location: 'Madrid y alrededores (domicilios, salas y jardines)',
  hours: 'Lunes a sábado, de 10:00 a 20:00 h',
  instagram: '@mibellalola.eventos',
};
