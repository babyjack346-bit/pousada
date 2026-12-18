export interface RoomPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  detail: string;
  orientation?: 'landscape' | 'portrait' | 'square';
}

export interface BookingLeadData {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  childrenAges: string;
  tripType: string;
  totalGuests: string;
  roomsDesired: string;
  roomPreference: string;
  hasPet: 'Não' | 'Sim';
  notes: string;
}

export const INITIAL_BOOKING_LEAD: BookingLeadData = {
  name: '',
  phone: '',
  checkIn: '',
  checkOut: '',
  adults: '10',
  children: '0',
  childrenAges: '',
  tripType: 'Excursão',
  totalGuests: '10',
  roomsDesired: '2',
  roomPreference: 'Tanto faz',
  hasPet: 'Não',
  notes: '',
};

export const WHATSAPP_NUMBER = '5547991354877';
export const WHATSAPP_DISPLAY = '(47) 99135-4877';
export const INSTAGRAM_HANDLE = '@pousadaestreladomaritapema';
export const ADDRESS_TEXT = 'Rua 226, 433 · Meia Praia · Itapema SC';

export const TRIP_TYPE_OPTIONS = [
  'Excursão',
  'Família',
  'Escola / Grupo escolar',
  'Amigos',
  'Igreja / Retiro',
  'Evento / Trabalho',
  'Outro',
];

export const ROOM_PREFERENCE_OPTIONS = [
  'Tanto faz',
  'Piso Superior',
  'Piso Térreo',
  'Quartos com cama de casal',
  'Quartos coletivos (solteiro/beliche)',
  'Casa completa para grupo',
];

function formatDateBr(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return 'A definir';
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [y, m, d] = trimmed.split('-');
    return `${d}/${m}/${y}`;
  }
  return trimmed;
}

export function computeTotalGuests(adults: string, children: string, fallback: string): string {
  const a = parseInt(adults, 10);
  const c = parseInt(children, 10);
  if (!Number.isNaN(a) || !Number.isNaN(c)) {
    const sum = (Number.isNaN(a) ? 0 : Math.max(0, a)) + (Number.isNaN(c) ? 0 : Math.max(0, c));
    if (sum > 0) return String(sum);
  }
  return fallback.trim() || 'A definir';
}

export function formatWhatsAppLeadMessage(data: BookingLeadData): string {
  const total = computeTotalGuests(data.adults, data.children, data.totalGuests);
  const childrenCount = data.children.trim() || '0';
  const ages =
    parseInt(childrenCount, 10) > 0
      ? data.childrenAges.trim() || 'Não informado'
      : 'Não se aplica';

  return [
    'DADOS DO RESPONSÁVEL',
    `Nome: ${data.name.trim() || 'Não informado'}`,
    `WhatsApp: ${data.phone.trim() || 'Não informado'}`,
    '',
    'DADOS DA VIAGEM',
    `Entrada: ${formatDateBr(data.checkIn)}`,
    `Saída: ${formatDateBr(data.checkOut)}`,
    `Adultos: ${data.adults.trim() || '0'}`,
    `Crianças: ${childrenCount}`,
    `Idades: ${ages}`,
    '',
    'TIPO DE VIAGEM',
    data.tripType.trim() || 'Não informado',
    '',
    'HOSPEDAGEM',
    `Quantidade de pessoas: ${total}`,
    `Quartos desejados: ${data.roomsDesired.trim() || 'A definir'}`,
    `Preferência de quartos: ${data.roomPreference.trim() || 'Tanto faz'}`,
    `Vai levar pet: ${data.hasPet}`,
    '',
    'OBSERVAÇÕES',
    data.notes.trim() || 'Nenhuma observação adicional.',
  ].join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PROPERTY_STATS = [
  { id: 'guests', value: '49', label: 'hóspedes no total' },
  { id: 'rooms', value: '13', label: 'quartos com banheiro' },
  { id: 'area', value: '450', label: 'm² de estrutura' },
  { id: 'beach', value: '600', label: 'metros da praia' },
];

export const ACCOMMODATION_AMENITIES = [
  { id: 'guests', label: 'Casa para 49 hóspedes' },
  { id: 'rooms', label: 'Total de 13 Quartos' },
  { id: 'tv-room', label: 'Sala de TV' },
  { id: 'wifi', label: 'Wi-Fi' },
  { id: 'cable', label: 'TV a cabo' },
  { id: 'bbq', label: 'Refeitório com churrasqueira' },
  { id: 'dryer', label: 'Centrífuga de roupa' },
  { id: 'microwave', label: 'Microondas' },
  { id: 'freezer', label: 'Freezer' },
  { id: 'fridge', label: 'Geladeira' },
  { id: 'kitchen', label: 'Cozinha completa fechada' },
];

export const UPPER_FLOOR_ROOMS = [
  { room: 'Quarto 1', beds: '7 camas de solteiro' },
  { room: 'Quarto 2', beds: '7 camas de solteiro' },
  { room: 'Quarto 3', beds: '1 cama de casal' },
  { room: 'Quarto 4', beds: '1 cama de casal + 2 de solteiro' },
  { room: 'Quarto 5', beds: '1 cama de casal + 2 de solteiro' },
  { room: 'Quarto 6', beds: '1 cama de casal + 2 de solteiro' },
  { room: 'Quarto 7', beds: '1 cama de casal + 2 de solteiro' },
];

export const GROUND_FLOOR_ROOMS = [
  { room: 'Quarto 8', beds: '2 camas de solteiro (motoristas)' },
  { room: 'Quarto 9', beds: '6 camas de solteiro' },
  { room: 'Quarto 10', beds: '1 cama de casal + 1 de solteiro' },
  { room: 'Quarto 11', beds: '1 cama de casal' },
  { room: 'Quarto 12', beds: '1 cama de casal' },
  { room: 'Quarto 13', beds: '1 cama de casal' },
];

export const HERO_VIDEO_SRC =
  '/assets/aistudio/Requesting_image_animation_via_d__17841f3c_8d309dfe.mp4';
export const HERO_POSTER_SRC = '/assets/extracted/hero-video-poster.jpg';
export const PALM_LEAF_SRC = '/assets/extracted/palm-leaf.png';
export const BANNER_BEACH_SRC = '/assets/extracted/banner-beach-right.jpg';
export const FOOTER_STARFISH_SRC = '/assets/extracted/footer-starfish.png';

export const NAV_LINKS = [
  { label: 'A pousada', href: '#estrutura' },
  { label: 'O ano todo', href: '#o-ano-todo' },
  { label: 'Quartos', href: '#quartos' },
  { label: 'Acomodações', href: '#acomodacoes' },
  { label: 'Como reservar', href: '#como-reservar' },
  { label: 'Contato', href: '#contato' },
];

/** Fotos originais da fachada e áreas internas comuns (Página 2) */
export const HOUSE_PHOTOS: RoomPhoto[] = [
  {
    id: 'house-01',
    src: '/assets/aistudio/01_6d375f5a.jpg',
    alt: 'Fachada da Pousada Estrela do Mar número 433 na Rua 226 em Meia Praia, Itapema SC',
    title: 'Fachada — Rua 226, 433',
    detail: 'Fácil acesso para excursões, vans e famílias na Meia Praia, Itapema SC.',
    orientation: 'landscape',
  },
  {
    id: 'house-02',
    src: '/assets/aistudio/02_49e39fa7.jpg',
    alt: 'Salão amplo interno da Pousada Estrela do Mar com mesas e ventiladores de teto',
    title: 'Salão de convivência e refeições',
    detail: 'Área ampla e coberta com mesas, ventiladores de teto e acesso interno aos andares.',
    orientation: 'landscape',
  },
  {
    id: 'house-04',
    src: '/assets/aistudio/04_99c8f3b2.jpg',
    alt: 'Cozinha equipada com fogão comum, fogão industrial, bancada, freezer e geladeira',
    title: 'Cozinha equipada para grupos',
    detail: 'Fogão convencional, fogão industrial, pia em inox, freezer horizontal e geladeira.',
    orientation: 'landscape',
  },
  {
    id: 'house-03',
    src: '/assets/aistudio/03_ae403dce.jpg',
    alt: 'Outra vista da cozinha ampla com freezer, duas geladeiras e cristaleira de madeira',
    title: 'Área de preparo e geladeiras',
    detail: 'Freezer horizontal, geladeiras extras e cristaleira para atender turmas grandes.',
    orientation: 'landscape',
  },
];

/** Fotos dos banheiros enviadas pelo usuário (carrossel vertical na Página 2) */
export const BATHROOM_PHOTOS: RoomPhoto[] = [
  {
    id: 'bath-30',
    src: '/assets/aistudio/30_ce87dfc8.jpg',
    alt: 'Banheiro revestido em cerâmica cinza com box de vidro, chuveiro e espelho',
    title: 'Banheiro 01 — Box de vidro',
    detail: 'Revestimento claro, box de vidro, ventilação natural e chuveiro elétrico.',
    orientation: 'portrait',
  },
  {
    id: 'bath-31',
    src: '/assets/aistudio/31_caf80847.jpg',
    alt: 'Banheiro amplo com box de canto, janela e espelho triplo',
    title: 'Banheiro 02 — Amplo',
    detail: 'Espaço confortável com box de canto, janela de ventilação e pia com espelho.',
    orientation: 'portrait',
  },
  {
    id: 'bath-32',
    src: '/assets/aistudio/32_72d1b32e.jpg',
    alt: 'Banheiro claro com box fechado, vaso com caixa acoplada e lavatório',
    title: 'Banheiro 03 — Prático',
    detail: 'Acabamento claro, box fechado, espelho e janela para arejamento.',
    orientation: 'portrait',
  },
  {
    id: 'bath-33',
    src: '/assets/aistudio/33_3ef2d68d.jpg',
    alt: 'Banheiro em tom bege claro com box de correr, chuveiro e janela',
    title: 'Banheiro 04 — Tom claro',
    detail: 'Ambiente higienizado em cerâmica clara com box de correr e janela basculante.',
    orientation: 'portrait',
  },
  {
    id: 'bath-34',
    src: '/assets/aistudio/34_f9cd239f.jpg',
    alt: 'Banheiro revestido em cinza claro com box amplo, chuveiro e espelho',
    title: 'Banheiro 05 — Revestimento cinza',
    detail: 'Paredes totalmente revestidas, box com porta de correr e ótimo espaço interno.',
    orientation: 'portrait',
  },
  {
    id: 'bath-35',
    src: '/assets/aistudio/35_5f29261a.jpg',
    alt: 'Banheiro espaçoso com box de canto, revestimento marmorizado e espelho',
    title: 'Banheiro 06 — Marmorizado',
    detail: 'Banheiro amplo com box de canto, chuveiro elétrico e janela alta ventilada.',
    orientation: 'portrait',
  },
];

/** Fotos recortadas originais da seção "Conforto e tranquilidade pertinho do mar." */
export const COLLAGE_PHOTOS = {
  main: {
    id: 'collage-main',
    src: '/assets/extracted/room-collage-main.jpg',
    alt: 'Quarto amplo para excursões e famílias na Pousada Estrela do Mar com camas de casal, solteiro, beliche, ar-condicionado e ventilador de teto',
    title: 'Quarto amplo para grupos',
    detail: 'Cama de casal, cama de solteiro, beliches, ar-condicionado e ventilador de teto.',
    orientation: 'landscape' as const,
  },
  topRight: {
    id: 'collage-top-right',
    src: '/assets/extracted/room-collage-top-right.jpg',
    alt: 'Quarto iluminado da Pousada Estrela do Mar com camas confortáveis e janela ampla',
    title: 'Acomodação iluminada',
    detail: 'Ambiente ventilado com luz natural, cortinas e camas preparadas para famílias e turmas.',
    orientation: 'landscape' as const,
  },
  bottomRight: {
    id: 'collage-bottom-right',
    src: '/assets/extracted/room-collage-bottom-right.jpg',
    alt: 'Quarto familiar com cama de casal, solteiro, beliche e ar-condicionado na Pousada Estrela do Mar',
    title: 'Quarto família com beliche',
    detail: 'Espaço prático para acomodar grupos inteiros juntos com ar-condicionado.',
    orientation: 'landscape' as const,
  },
};

/** TODAS as 19 fotos de quartos enviadas pelo usuário (carrossel "Espaço de verdade pra turma descansar.") */
export const GALLERY_PHOTOS: RoomPhoto[] = [
  {
    id: 'room-10',
    src: '/assets/aistudio/10_cc8da0d8.jpg',
    alt: 'Quarto com beliche de madeira maciça e duas camas de solteiro',
    title: 'Quarto 01 — Beliche e solteiro',
    detail: 'Beliche em madeira maciça e camas de solteiro com roupa de cama limpa.',
    orientation: 'landscape',
  },
  {
    id: 'room-11',
    src: '/assets/aistudio/11_64d92da1.jpg',
    alt: 'Quarto iluminado com janela, beliche em madeira e camas de solteiro',
    title: 'Quarto 02 — Luz natural',
    detail: 'Quarto arejado com janela ampla, prateleiras e acomodações para grupos.',
    orientation: 'landscape',
  },
  {
    id: 'room-12',
    src: '/assets/aistudio/12_18accae3.jpg',
    alt: 'Quarto família com cama de casal e camas de solteiro próximas à janela',
    title: 'Quarto 03 — Casal e solteiro',
    detail: 'Configuração prática com cama de casal, camas de solteiro e janela ventilada.',
    orientation: 'landscape',
  },
  {
    id: 'room-13',
    src: '/assets/aistudio/13_a3c0a1ba.jpg',
    alt: 'Quarto amplo com ar-condicionado split, ventilador de teto, beliche e camas de solteiro',
    title: 'Quarto 04 — Completo com ar-condicionado',
    detail: 'Ar-condicionado split, ventilador de teto, beliche e camas de solteiro.',
    orientation: 'landscape',
  },
  {
    id: 'room-14',
    src: '/assets/aistudio/14_6dc92e50.jpg',
    alt: 'Vista dupla do quarto com cama de casal, ar-condicionado, beliche e cama de solteiro',
    title: 'Quarto 05 — Visão completa',
    detail: 'Ambiente amplo com cama de casal, beliche, cama de solteiro e climatização.',
    orientation: 'square',
  },
  {
    id: 'room-15',
    src: '/assets/aistudio/15_d2354a10.jpg',
    alt: 'Quarto com beliche, cama de solteiro, janela e prateleiras de apoio',
    title: 'Quarto 06 — Beliche e apoio',
    detail: 'Prateleiras de apoio, beliche firme, cama de solteiro e janela ampla.',
    orientation: 'landscape',
  },
  {
    id: 'room-16',
    src: '/assets/aistudio/16_210cad8a.jpg',
    alt: 'Espaço interno do quarto com cama de solteiro e prateleiras organizadoras',
    title: 'Quarto 07 — Prateleiras e conforto',
    detail: 'Organização prática com prateleiras na parede e tomadas acessíveis.',
    orientation: 'landscape',
  },
  {
    id: 'room-17',
    src: '/assets/aistudio/17_78f46921.jpg',
    alt: 'Quarto de casal com ar-condicionado split, ventilador de teto e janelas com cortinas',
    title: 'Quarto 08 — Área de casal',
    detail: 'Cama de casal confortável com ar-condicionado split e ventilador de teto.',
    orientation: 'square',
  },
  {
    id: 'room-18',
    src: '/assets/aistudio/18_bb079927.jpg',
    alt: 'Quarto com cama de casal, beliche em madeira escura e ventilador de teto',
    title: 'Quarto 09 — Casal com beliche',
    detail: 'Boa circulação com cama de casal, beliche em madeira e ventilador de teto.',
    orientation: 'portrait',
  },
  {
    id: 'room-19',
    src: '/assets/aistudio/19_6fa770c7.jpg',
    alt: 'Cama de casal abaixo de janela ampla com ar-condicionado split e ventilador de teto',
    title: 'Quarto 10 — Casal climatizado',
    detail: 'Climatização dupla com ar-condicionado split e ventilador de teto.',
    orientation: 'landscape',
  },
  {
    id: 'room-20',
    src: '/assets/aistudio/20_16c93426.jpg',
    alt: 'Beliche em madeira escura próximo a prateleiras brancas e porta veneziana',
    title: 'Quarto 11 — Beliche reforçado',
    detail: 'Beliche de madeira maciça, prateleiras amplas e porta veneziana ventilada.',
    orientation: 'landscape',
  },
  {
    id: 'room-21',
    src: '/assets/aistudio/21_5bc15e19.jpg',
    alt: 'Quarto arejado com cama de casal junto à janela e beliche de madeira',
    title: 'Quarto 12 — Família e amigos',
    detail: 'Espaço reservado e confortável para casais ou pequenos grupos.',
    orientation: 'landscape',
  },
  {
    id: 'room-22',
    src: '/assets/aistudio/22_2181d4f4.jpg',
    alt: 'Quarto ensolarado com três camas de solteiro e beliche em madeira escura',
    title: 'Quarto 13 — Três solteiros e beliche',
    detail: 'Sol da manhã, janela grande e cinco acomodações confortáveis no mesmo quarto.',
    orientation: 'landscape',
  },
  {
    id: 'room-23',
    src: '/assets/aistudio/23_cccb5731.jpg',
    alt: 'Quarto coletivo ensolarado com ar-condicionado, ventilador de teto, beliche e três camas',
    title: 'Quarto 14 — Dormitório ensolarado',
    detail: 'Ar-condicionado split, ventilador de teto, beliche e camas de solteiro.',
    orientation: 'landscape',
  },
  {
    id: 'room-24',
    src: '/assets/aistudio/24_1b08ed64.jpg',
    alt: 'Quarto amplo com beliche, camas de solteiro, ventilador de teto e acesso ao banheiro privativo',
    title: 'Quarto 15 — Suíte coletiva',
    detail: 'Banheiro privativo dentro do quarto, beliche reforçado e ventilador de teto.',
    orientation: 'landscape',
  },
  {
    id: 'room-25',
    src: '/assets/aistudio/25_cac6ada9.jpg',
    alt: 'Vista do quarto com acesso ao banheiro interno, beliche, cama de solteiro e prateleiras',
    title: 'Quarto 16 — Com banheiro interno',
    detail: 'Acesso direto ao banheiro privativo e prateleiras práticas para bagagens.',
    orientation: 'landscape',
  },
  {
    id: 'room-26',
    src: '/assets/aistudio/26_d8394c6a.jpg',
    alt: 'Quarto coletivo com dois beliches, camas de solteiro, ventilador de teto e ar-condicionado',
    title: 'Quarto 17 — Grande capacidade',
    detail: 'Dois beliches e camas extras com ar-condicionado split e ventilador.',
    orientation: 'landscape',
  },
  {
    id: 'room-27',
    src: '/assets/aistudio/27_2a6b5c90.jpg',
    alt: 'Quarto amplo para excursões com dois beliches, camas de solteiro e ar-condicionado',
    title: 'Quarto 18 — Ideal para excursões',
    detail: 'Ampla capacidade com beliches, camas de solteiro, ventilação natural e ar-condicionado.',
    orientation: 'landscape',
  },
  {
    id: 'room-28',
    src: '/assets/aistudio/28_63027190.jpg',
    alt: 'Dormitório amplo ensolarado com dois beliches, duas camas de solteiro e ar-condicionado',
    title: 'Quarto 19 — Dormitório ensolarado',
    detail: 'Janela lateral ampla, dois beliches, camas de solteiro e ar-condicionado split.',
    orientation: 'landscape',
  },
];

export const ALL_ROOM_PHOTOS: RoomPhoto[] = [
  ...HOUSE_PHOTOS,
  ...BATHROOM_PHOTOS,
  COLLAGE_PHOTOS.main,
  COLLAGE_PHOTOS.topRight,
  COLLAGE_PHOTOS.bottomRight,
  ...GALLERY_PHOTOS,
];

export const SEASON_ITEMS = [
  {
    id: 'verao',
    title: 'Verão e Réveillon',
    description: 'A temporada que todo mundo quer, com a turma reunida na praia.',
  },
  {
    id: 'excursoes',
    title: 'Excursões e escolas',
    description: 'Grupos que viajam o ano todo e precisam de uma base acolhedora.',
  },
  {
    id: 'feriados',
    title: 'Feriados do ano',
    description: 'Páscoa, Tiradentes, Corpus Christi e muito mais.',
  },
  {
    id: 'baixa',
    title: 'Baixa temporada',
    description: 'Praia tranquila, caminhada na areia e descanso de verdade.',
  },
];

export const AUDIENCE_ITEMS = [
  { id: 'excursoes', label: 'Excursões' },
  { id: 'familias', label: 'Famílias' },
  { id: 'escolas', label: 'Escolas' },
  { id: 'amigos', label: 'Amigos' },
];
