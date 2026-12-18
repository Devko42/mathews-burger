export interface MenuItem {
  id: string;
  name: string;
  category: 'hamburguesas' | 'papas' | 'especiales' | 'bebidas';
  price: number;
  description: string;
  image: string;
  badge?: string;
}

export const BUSINESS_INFO = {
  name: "MATHEW'S BURGER",
  displayName: "Mathew's Burger",
  cityShort: "VÉLEZ",
  city: "Vélez, Santander",
  address: "Vélez, Santander (Domicilios y sede local)",
  hoursShort: "Mar–Dom · 5:00 p.m. – 11:00 p.m.",
  hoursDetail: "Martes a Domingo · 5:00 p.m. – 11:00 p.m.",
  hoursSub: "Hamburguesas artesanales, Papas Mathews y domicilios rápidos.",
  motto: "Toda la Gloria es para Dios",
  since: "2018",
  whatsappNumber: "573164555625",
  whatsappDisplay: "+57 316 455 5625",
  instagramHandle: "@mathewsburger_velez",
  instagramUrl: "https://www.instagram.com/mathewsburger_velez/",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mathews+Burger+Velez+Santander",
  mapsEmbedUrl: "https://www.google.com/maps?q=Velez,+Santander,+Colombia&output=embed",
  dcrStudioWhatsapp: "https://wa.me/573000000000?text=Hola%20DCR%20Studio%2C%20me%20interesa%20una%20p%C3%A1gina%20web%20para%20mi%20negocio",
};

export const CATEGORIES = [
  { id: 'todos', label: 'Toda la Carta' },
  { id: 'hamburguesas', label: 'Hamburguesas' },
  { id: 'papas', label: 'Papas Mathews' },
  { id: 'especiales', label: 'Perros & Especiales' },
  { id: 'bebidas', label: 'Bebidas & Extras' },
] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'burger-mathews-real',
    name: "Mathew's Real",
    category: 'hamburguesas',
    price: 22000,
    badge: 'La Favorita',
    description:
      'Carne artesanal 150g a la parrilla, doble queso cheddar fundido, tocineta ahumada crocante, cebolla caramelizada, vegetales frescos y salsa secreta de la casa en pan brioche.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'burger-doble-corona',
    name: 'Doble Corona BBQ',
    category: 'hamburguesas',
    price: 27000,
    badge: 'Doble Carne',
    description:
      '300g de carne artesanal jugosa, doble queso mozzarella y cheddar, aros de cebolla apanados, tocineta glaseada en salsa BBQ ahumada y pan brioche sellado en mantequilla.',
    image:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'burger-clasica-velez',
    name: 'Clásica Artesanal',
    category: 'hamburguesas',
    price: 17000,
    description:
      'Carne 100% res a la parrilla, queso americano, lechuga crespa, tomate fresco, pepinillos y aderezo Mathew’s en pan artesanal dorado.',
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'burger-pollo-crispy',
    name: 'Crispy Chicken Gold',
    category: 'hamburguesas',
    price: 19500,
    description:
      'Pechuga de pollo apanada extra crocante, queso cheddar, ensalada coleslaw fresca, pepinillos y salsa miel mostaza artesanal.',
    image:
      'https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'papas-mathews-clasicas',
    name: 'Papas Mathews Especiales',
    category: 'papas',
    price: 19000,
    badge: 'Imperdible',
    description:
      'Nuestra receta icónica: cama generosa de papas a la francesa bañadas en abundante queso fundido gratinado, trozos de tocineta ahumada, salchicha premium y toque de paprika.',
    image:
      'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'papas-mathews-compartir',
    name: 'Papas Mathews Para Compartir',
    category: 'papas',
    price: 32000,
    badge: 'Para 2-3',
    description:
      'Porción grande con doble capa de queso gratinado derretido, pollo desmechado, carne desmechada en salsa BBQ, tocineta crocante y salsas de la casa.',
    image:
      'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'perro-mathews-suizo',
    name: 'Perro Especial Mathew’s',
    category: 'especiales',
    price: 16500,
    description:
      'Salchicha americana a la parrilla, queso mozzarella gratinado, tocineta picada, ripio de papa, cebolla caramelizada y salsas artesanales.',
    image:
      'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mazorcada-gratinada',
    name: 'Mazorcada Gratinada',
    category: 'especiales',
    price: 23000,
    description:
      'Maíz tierno salteado en mantequilla, pollo y carne desmechada, tocineta, papas fósforo y capa generosa de queso gratinado al horno.',
    image:
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bebida-limonada-cereza',
    name: 'Limonada Cerezada',
    category: 'bebidas',
    price: 7500,
    description:
      'Refrescante limonada natural frappé con cerezas marrasquino, perfecta para acompañar tus hamburguesas.',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bebida-gaseosa-personal',
    name: 'Gaseosa / Soda Personal',
    category: 'bebidas',
    price: 4500,
    description: 'Coca-Cola, Sprite, Premio o agua con gas bien fría.',
    image:
      'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'extra-porcion-papas',
    name: 'Porción de Papas a la Francesa',
    category: 'bebidas',
    price: 7000,
    description: 'Papas doradas y crocantes con sal de ajo y salsa tártara de la casa.',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
  },
];
