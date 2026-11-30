export interface ServiceItem {
  id: string;
  category: 'Cabelos' | 'Maquiagem' | 'Face & Olhar' | 'Unhas & Spa';
  title: string;
  duration: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  service: string;
  date: string;
  rating: number;
  comment: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  layoutClass: string;
  aspectClass: string;
}

export interface DifferentialItem {
  number: string;
  title: string;
  description: string;
}

/**
 * Configurações centrais do Studio de Beleza.
 * Edite este arquivo para atualizar WhatsApp, Instagram, endereço, horários, serviços e mapa.
 */
export const studioConfig = {
  brand: {
    name: 'Studio de Beleza',
    category: 'Salão de Beleza',
    rating: '4,9',
    ratingNumeric: 4.9,
    totalReviews: 97,
    tagline: 'Um espaço pensado para cuidar de você, valorizar sua autoestima e proporcionar momentos únicos de beleza e bem-estar.',
  },
  contact: {
    // Formato internacional sem '+' ou espaços (Ex: 55 + DDD + número)
    whatsappNumber: '5511930699102',
    whatsappDisplay: '+55 11 93069-9102',
    defaultWhatsAppMessage:
      'Olá! Vim pelo site e gostaria de saber mais sobre os serviços e agendar um horário. 😊',
    instagramHandle: '@studiodebeleza',
    instagramUrl: 'https://instagram.com/studiodebeleza',
    addressLine1: 'Rua das Acácias, 240 — Sala 04',
    addressLine2: 'Jardim Europa · CEP 01440-000 (Edite com seu endereço)',
    openingHours: [
      { days: 'Terça a Sexta', hours: '09:00 às 19:00' },
      { days: 'Sábado', hours: '09:00 às 18:00' },
      { days: 'Domingo e Segunda', hours: 'Fechado' },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jardim+Europa+Sao+Paulo',
    // Substitua pelo link "Incorporar um mapa" do Google Maps do seu endereço real
    googleMapsEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-46.6900%2C-23.5800%2C-46.6700%2C-23.5650&layer=mapnik',
  },
  images: {
    hero: '/src/assets/images/hero_beauty_studio_1796044048731.jpg',
    about: '/src/assets/images/about_salon_interior_1796044048951.jpg',
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = studioConfig.contact.whatsappNumber.replace(/\D/g, '');
  const message = encodeURIComponent(
    customMessage || studioConfig.contact.defaultWhatsAppMessage
  );
  return `https://wa.me/${cleanNumber}?text=${message}`;
}

export const serviceCategories = [
  'Todos',
  'Cabelos',
  'Maquiagem',
  'Face & Olhar',
  'Unhas & Spa',
] as const;

export const servicesList: ServiceItem[] = [
  {
    id: 'cabelos-visagismo',
    category: 'Cabelos',
    title: 'Cabelos, Corte & Visagismo',
    duration: '60 a 150 min',
    description:
      'Cortes personalizados, escova modelada, coloração suave e tratamentos de reconstrução capilar pensados para o movimento e saúde dos fios.',
    details: ['Corte & Visagismo', 'Coloração & Mechas', 'Hidratação Profunda'],
    image: '/src/assets/images/service_hair_styling_1796044050567.jpg',
    imageAlt: 'Cabelos castanhos iluminados sendo escovados com cuidado no salão',
  },
  {
    id: 'maquiagem-producao',
    category: 'Maquiagem',
    title: 'Maquiagem Social & Noivas',
    duration: '60 a 90 min',
    description:
      'Produções leves e sofisticadas com acabamento de pele natural, pensadas para valorizar seus traços com durabilidade em eventos especiais.',
    details: ['Maquiagem Social', 'Produção de Noivas', 'Penteados Elegantes'],
    image: '/src/assets/images/service_makeup_beauty_1796044050868.jpg',
    imageAlt: 'Finalização de maquiagem iluminada e natural para eventos e noivas',
  },
  {
    id: 'face-olhar-skincare',
    category: 'Face & Olhar',
    title: 'Estética Facial, Sobrancelhas & Cílios',
    duration: '45 a 75 min',
    description:
      'Design de sobrancelhas com visagismo, lash lifting e rituais faciais calmantes que devolvem luminosidade e frescor à pele.',
    details: ['Design de Sobrancelhas', 'Lash Lifting', 'Limpeza & Revitalização'],
    image: '/src/assets/images/service_skincare_facial_1796044051136.jpg',
    imageAlt: 'Sérum facial e toalhas de linho preparadas para ritual de cuidados com a pele',
  },
  {
    id: 'unhas-spa',
    category: 'Unhas & Spa',
    title: 'Manicure, Pedicure & Spa das Mãos',
    duration: '50 a 90 min',
    description:
      'Cuidado minucioso com cutículas, esmaltação tradicional ou em gel em tons clássicos e esfoliação hidratante relaxante.',
    details: ['Manicure & Pedicure', 'Esmaltação em Gel', 'Spa Hidratante'],
    image: '/src/assets/images/service_manicure_nails_1796044051491.jpg',
    imageAlt: 'Mãos com esmaltação nude clássica sobre tecido de seda e pedra travertino',
  },
];

export const reviewsList: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Camila Ferreira',
    service: 'Corte & Hidratação Capilar',
    date: 'Há 2 semanas',
    rating: 5,
    comment:
      'Ambiente calmo, atendimento sem pressa e muito capricho em cada etapa. Saí com o cabelo leve, brilhoso e exatamente no comprimento que eu queria.',
  },
  {
    id: 'rev-2',
    author: 'Juliana Mendes',
    service: 'Maquiagem Social',
    date: 'Há 1 mês',
    rating: 5,
    comment:
      'Fiz maquiagem e escova para um casamento e me senti muito bem acolhida. A pele ficou natural, confortável e durou a festa inteira.',
  },
  {
    id: 'rev-3',
    author: 'Beatriz Oliveira',
    service: 'Design de Sobrancelhas & Manicure',
    date: 'Há 1 mês',
    rating: 5,
    comment:
      'A atenção aos detalhes faz toda a diferença. Tudo muito limpo, organizado e com profissionais que realmente escutam o que a cliente deseja.',
  },
  {
    id: 'rev-4',
    author: 'Mariana Costa',
    service: 'Ritual Facial & Spa',
    date: 'Há 2 meses',
    rating: 5,
    comment:
      'É o meu momento favorito da semana para desacelerar. Desde a recepção até a finalização, o cuidado com o bem-estar é visível.',
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Luz natural e tranquilidade',
    category: 'Ambiente',
    caption: 'Arquitetura pensada para proporcionar pausas agradáveis durante o seu atendimento.',
    image: '/src/assets/images/about_salon_interior_1796044048951.jpg',
    imageAlt: 'Espelhos em arco com moldura dourada e poltronas claras no Studio de Beleza',
    layoutClass: 'md:col-span-6 lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-2',
    title: 'Movimento e brilho saudável',
    category: 'Cabelos',
    caption: 'Finalizações leves que respeitam a textura natural e a vitalidade dos fios.',
    image: '/src/assets/images/service_hair_styling_1796044050567.jpg',
    imageAlt: 'Ondas castanhas com brilho natural finalizadas no estúdio',
    layoutClass: 'md:col-span-6 lg:col-span-7',
    aspectClass: 'aspect-[4/3] lg:aspect-[16/10]',
  },
  {
    id: 'gal-3',
    title: 'Acabamento de pele iluminada',
    category: 'Maquiagem',
    caption: 'Beleza atemporal para noivas, madrinhas e ocasiões especiais.',
    image: '/src/assets/images/service_makeup_beauty_1796044050868.jpg',
    imageAlt: 'Maquiagem delicada com iluminação suave aplicada com pincel',
    layoutClass: 'md:col-span-6 lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Rituais de cuidado e pausa',
    category: 'Skincare & Spa',
    caption: 'Produtos selecionados e protocolos suaves para renovar a pele.',
    image: '/src/assets/images/service_skincare_facial_1796044051136.jpg',
    imageAlt: 'Sérum em frasco âmbar, gua sha e toalhas de linho para cuidado facial',
    layoutClass: 'md:col-span-6 lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'Delicadeza em tons neutros',
    category: 'Unhas',
    caption: 'Esmaltações clássicas e acabamento impecável no cuidado com as mãos.',
    image: '/src/assets/images/service_manicure_nails_1796044051491.jpg',
    imageAlt: 'Unhas amendoadas com esmalte nude suave sobre seda clara',
    layoutClass: 'md:col-span-6 lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Atendimento sob medida',
    category: 'Experiência',
    caption: 'Horários organizados para que você seja atendida com calma e exclusividade.',
    image: '/src/assets/images/hero_beauty_studio_1796044048731.jpg',
    imageAlt: 'Cliente relaxando junto à janela iluminada do Studio de Beleza',
    layoutClass: 'md:col-span-6 lg:col-span-12',
    aspectClass: 'aspect-[16/9] lg:aspect-[21/9]',
  },
];

export const differentialsList: DifferentialItem[] = [
  {
    number: '01',
    title: 'Atendimento personalizado',
    description:
      'Cada visita começa com uma conversa atenta para entender seu estilo, rotina e expectativas antes de iniciar qualquer procedimento.',
  },
  {
    number: '02',
    title: 'Ambiente acolhedor',
    description:
      'Iluminação suave, mobiliário confortável e uma atmosfera silenciosa pensada para transformar seu horário em um momento de descanso.',
  },
  {
    number: '03',
    title: 'Profissionais dedicados',
    description:
      'Equipe em constante atualização técnica, comprometida com resultados naturais, seguros e alinhados à sua identidade.',
  },
  {
    number: '04',
    title: 'Qualidade e cuidado em cada detalhe',
    description:
      'Seleção criteriosa de cosméticos, higienização rigorosa dos materiais e tempo adequado para executar cada serviço sem pressa.',
  },
  {
    number: '05',
    title: 'Experiência focada no bem-estar e autoestima',
    description:
      'Mais do que estética pontual, cultivamos um cuidado que faz você se olhar no espelho com leveza e confiança.',
  },
];
