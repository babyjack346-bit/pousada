export interface RoomPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  detail: string;
  orientation?: 'landscape' | 'portrait' | 'square';
  kind?: 'image' | 'video';
  poster?: string;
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

/** Fotos atualizadas da fachada e áreas internas comuns (Página 2) */
export const HOUSE_PHOTOS: RoomPhoto[] = [
  {
    id: 'house-facade',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.25_a60be95b.jpeg',
    alt: 'Fachada atualizada da Pousada Estrela do Mar número 433 na Rua 226 em Meia Praia, Itapema SC',
    title: 'Fachada — Rua 226, 433',
    detail: 'Prédio com fácil acesso para excursões, vans e famílias na Meia Praia, Itapema SC.',
    orientation: 'landscape',
  },
  {
    id: 'house-hall',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.18_923ec879.jpeg',
    alt: 'Salão e refeitório amplo com mesas longas brancas, bancos, cadeiras e escada para o piso superior',
    title: 'Salão e refeitório amplo',
    detail: 'Área ampla e coberta com mesas longas, bancos, cadeiras e acesso interno aos andares.',
    orientation: 'landscape',
  },
  {
    id: 'house-stove',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.14__1__a8be27ed.jpeg',
    alt: 'Cozinha equipada com fogão industrial, bancada em granito, chaleira e pia de inox',
    title: 'Cozinha com fogão industrial',
    detail: 'Fogão industrial, bancada em granito e pia ampla em inox para preparar refeições de grupos.',
    orientation: 'landscape',
  },
  {
    id: 'house-fridges',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.14_bb80891c.jpeg',
    alt: 'Cozinha com freezer horizontal aberto, duas geladeiras Consul, mesas brancas e ventilador',
    title: 'Freezer e geladeiras',
    detail: 'Freezer horizontal e duas geladeiras amplas para atender turmas grandes com comodidade.',
    orientation: 'landscape',
  },
  {
    id: 'house-dining',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.17__1__1d50515e.jpeg',
    alt: 'Dois ângulos do refeitório com mesas longas brancas, bancos e cadeiras para grupos',
    title: 'Mesas e bancos do refeitório',
    detail: 'Espaço planejado para reunir excursões e famílias durante cafés da manhã e refeições.',
    orientation: 'landscape',
  },
  {
    id: 'house-bbq',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.15__3__ce231a42.jpeg',
    alt: 'Área da churrasqueira interna com bancada em granito, pia e bebedouro elétrico',
    title: 'Área da churrasqueira',
    detail: 'Churrasqueira integrada ao refeitório com bancada em granito, pia e bebedouro.',
    orientation: 'landscape',
  },
  {
    id: 'house-counter',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.15__1__5062403a.jpeg',
    alt: 'Bancada de apoio em granito com pia, bebedouro elétrico de galão e geladeira',
    title: 'Pia, bebedouro e apoio',
    detail: 'Bancada extra com água gelada e geladeira de apoio próxima à área de convivência.',
    orientation: 'landscape',
  },
  {
    id: 'house-cupboard',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.12_cfaeb931.jpeg',
    alt: 'Copa e cozinha com mesas brancas, cristaleira branca, estante e dois ventiladores de coluna',
    title: 'Copa e cristaleira',
    detail: 'Ambiente ventilado com mesas de apoio, prateleiras e cristaleira branca.',
    orientation: 'landscape',
  },
  {
    id: 'house-pantry',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.13_b1ac525f.jpeg',
    alt: 'Vista do salão com mesas e acesso à despensa organizada com panelas grandes e utensílios',
    title: 'Despensa e utensílios',
    detail: 'Despensa equipada com panelas e utensílios práticos para o dia a dia da turma.',
    orientation: 'landscape',
  },
  {
    id: 'house-corridor',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.17__3__3fedc884.jpeg',
    alt: 'Corredor interno amplo com micro-ondas, espelho e acesso para a área externa coberta',
    title: 'Corredor com micro-ondas',
    detail: 'Acesso prático aos quartos com micro-ondas disponível, espelho e saída para o pátio.',
    orientation: 'landscape',
  },
  {
    id: 'house-patio',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.19_238f0941.jpeg',
    alt: 'Área externa coberta com bancos brancos de madeira e acesso ao banheiro social',
    title: 'Área externa coberta',
    detail: 'Pátio coberto com bancos brancos para descanso após a praia e banheiro de apoio.',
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

/** 3 fotos atualizadas de destaque da seção "Conforto e tranquilidade pertinho do mar." */
export const COLLAGE_PHOTOS = {
  main: {
    id: 'collage-main',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.24__3__91b11c01.jpeg',
    alt: 'Quarto ensolarado da Pousada Estrela do Mar com beliche, duas camas de solteiro, ar-condicionado split, ventilador de teto e prateleiras brancas',
    title: 'Quarto amplo e climatizado',
    detail: 'Luz natural, beliche firme, camas de solteiro, ar-condicionado split e ventilador de teto.',
    orientation: 'landscape' as const,
  },
  topRight: {
    id: 'collage-top-right',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.24__4__5ee943f8.jpeg',
    alt: 'Quarto família iluminado com cama de casal e camas de solteiro próximas à janela',
    title: 'Quarto família iluminado',
    detail: 'Cama de casal e camas de solteiro junto à janela com ventilação natural.',
    orientation: 'landscape' as const,
  },
  bottomRight: {
    id: 'collage-bottom-right',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.18__1__3b189ce4.jpeg',
    alt: 'Quarto coletivo ensolarado com dois beliches, camas de solteiro, ar-condicionado e ventilador',
    title: 'Dormitório coletivo com ar',
    detail: 'Dois beliches, camas de solteiro, ar-condicionado split e ventilador para turmas grandes.',
    orientation: 'landscape' as const,
  },
};

/** TODAS as 36 fotos atualizadas de quartos (carrossel "Espaço de verdade pra turma descansar.") */
export const GALLERY_PHOTOS: RoomPhoto[] = [
  {
    id: 'room-01',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.24__3__91b11c01.jpeg',
    alt: 'Quarto ensolarado com beliche, duas camas de solteiro, ar-condicionado e prateleiras brancas',
    title: 'Quarto 01 — Ensolarado com ar',
    detail: 'Beliche, duas camas de solteiro, ar-condicionado split, ventilador de teto e prateleiras.',
    orientation: 'landscape',
  },
  {
    id: 'room-02',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.24__4__5ee943f8.jpeg',
    alt: 'Quarto família com cama de casal e camas de solteiro junto à janela',
    title: 'Quarto 02 — Família casal e solteiro',
    detail: 'Cama de casal e camas de solteiro com iluminação natural e cortinas.',
    orientation: 'landscape',
  },
  {
    id: 'room-03',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.24_acc81599.jpeg',
    alt: 'Quarto amplo com sol da manhã, beliche em madeira e três camas de solteiro',
    title: 'Quarto 03 — Sol da manhã',
    detail: 'Três camas de solteiro, beliche reforçado, janela grande e ventilador de teto.',
    orientation: 'landscape',
  },
  {
    id: 'room-04',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.24__1__dd2cb3e0.jpeg',
    alt: 'Quarto de casal aconchegante com roupa de cama azul clara',
    title: 'Quarto 04 — Suíte de casal',
    detail: 'Ambiente reservado e aconchegante com cama de casal e roupa de cama limpa.',
    orientation: 'landscape',
  },
  {
    id: 'room-05',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.23_2074aa20.jpeg',
    alt: 'Quarto com cama de casal, beliche escuro, ventilador de teto e janela',
    title: 'Quarto 05 — Casal e beliche',
    detail: 'Boa circulação com cama de casal, beliche em madeira escura e ventilador de teto.',
    orientation: 'landscape',
  },
  {
    id: 'room-06',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.15__2__587055ad.jpeg',
    alt: 'Quarto com cama de casal e porta aberta para o banheiro privativo',
    title: 'Quarto 06 — Casal com banheiro',
    detail: 'Acesso direto ao banheiro privativo com piso claro e ventilação.',
    orientation: 'landscape',
  },
  {
    id: 'room-07',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.15_07fce10b.jpeg',
    alt: 'Quarto com duas camas de solteiro, ar-condicionado split, ventilador de teto e porta veneziana',
    title: 'Quarto 07 — Duas camas de solteiro',
    detail: 'Climatização dupla com ar-condicionado split e ventilador de teto.',
    orientation: 'landscape',
  },
  {
    id: 'room-08',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.16__3__597b92de.jpeg',
    alt: 'Quarto família com cama de casal e cama de solteiro junto à janela com cortina',
    title: 'Quarto 08 — Casal e solteiro',
    detail: 'Quarto arejado com janela ampla, cama de casal e cama de solteiro.',
    orientation: 'landscape',
  },
  {
    id: 'room-09',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.16_6c7410cf.jpeg',
    alt: 'Quarto família com ar-condicionado split, cama de casal, solteiro e janela ampla',
    title: 'Quarto 09 — Climatizado família',
    detail: 'Ar-condicionado split, cama de casal, cama de solteiro e janela com cortina.',
    orientation: 'landscape',
  },
  {
    id: 'room-10',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.17__2__7fffacfd.jpeg',
    alt: 'Quarto com beliche em madeira escura, cama de casal e prateleiras brancas',
    title: 'Quarto 10 — Beliche e casal',
    detail: 'Beliche de madeira maciça, cama de casal e prateleiras para bagagens.',
    orientation: 'landscape',
  },
  {
    id: 'room-11',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.20__1__e81c6927.jpeg',
    alt: 'Quarto de casal arejado com ventilador de coluna e porta veneziana',
    title: 'Quarto 11 — Casal arejado',
    detail: 'Ambiente claro e silencioso com ventilador de coluna e porta veneziana.',
    orientation: 'landscape',
  },
  {
    id: 'room-12',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.18__1__3b189ce4.jpeg',
    alt: 'Quarto coletivo ensolarado com dois beliches, camas de solteiro, ar-condicionado e ventilador',
    title: 'Quarto 12 — Coletivo ensolarado',
    detail: 'Dois beliches, camas de solteiro, ar-condicionado split e ventilador de coluna.',
    orientation: 'landscape',
  },
  {
    id: 'room-13',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.18__3__832e83b0.jpeg',
    alt: 'Quarto com duas camas de solteiro, prateleira e saída para área de serviço',
    title: 'Quarto 13 — Solteiro com apoio',
    detail: 'Duas camas de solteiro, prateleira em madeira e acesso prático à área externa.',
    orientation: 'landscape',
  },
  {
    id: 'room-14',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.21_ef0d4045.jpeg',
    alt: 'Quarto com beliche, camas de solteiro, ventilador de teto e banheiro privativo',
    title: 'Quarto 14 — Suíte coletiva',
    detail: 'Banheiro privativo interno, beliche reforçado, camas de solteiro e ventilador de teto.',
    orientation: 'landscape',
  },
  {
    id: 'room-15',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.19__1__891619d3.jpeg',
    alt: 'Quarto de casal com parede revestida e prateleiras em madeira',
    title: 'Quarto 15 — Casal prático',
    detail: 'Parede revestida, cama de casal e prateleiras em madeira para organização.',
    orientation: 'landscape',
  },
  {
    id: 'room-16',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.19__2__ee820e30.jpeg',
    alt: 'Dormitório amplo com dois beliches, camas de solteiro, ar-condicionado e ventilador de teto',
    title: 'Quarto 16 — Dormitório amplo',
    detail: 'Dois beliches e camas extras com ar-condicionado split e ventiladores.',
    orientation: 'landscape',
  },
  {
    id: 'room-17',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.20__3__7e56b0ce.jpeg',
    alt: 'Quarto com beliche, camas de solteiro, prateleiras e porta do banheiro privativo',
    title: 'Quarto 17 — Banheiro interno',
    detail: 'Acesso direto ao banheiro privativo, beliche, cama de solteiro e prateleiras.',
    orientation: 'landscape',
  },
  {
    id: 'room-18',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.21__1__97fa7882.jpeg',
    alt: 'Quarto ensolarado com beliche em madeira escura, três camas de solteiro e cômoda',
    title: 'Quarto 18 — Grupo até 5 pessoas',
    detail: 'Sol da manhã, três camas de solteiro, beliche firme e cômoda organizadora.',
    orientation: 'landscape',
  },
  {
    id: 'room-19',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.21__3__64c257ba.jpeg',
    alt: 'Quarto de casal junto à janela com cortina e grade de segurança',
    title: 'Quarto 19 — Casal junto à janela',
    detail: 'Espaço reservado com janela ventilada, cortina e cama de casal confortável.',
    orientation: 'landscape',
  },
  {
    id: 'room-20',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.21__2__646d8883.jpeg',
    alt: 'Quarto com beliche, cama de solteiro, prateleiras brancas e janela ampla',
    title: 'Quarto 20 — Beliche e prateleiras',
    detail: 'Janela ampla, beliche reforçado, cama de solteiro e prateleiras brancas.',
    orientation: 'landscape',
  },
  {
    id: 'room-21',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.22__1__1de67434.jpeg',
    alt: 'Quarto com cama de solteiro, prateleiras organizadoras e tomada acessível',
    title: 'Quarto 21 — Organização e apoio',
    detail: 'Prateleiras amplas na parede, tomada acessível e ambiente bem arejado.',
    orientation: 'landscape',
  },
  {
    id: 'room-22',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.22__2__4e1c8321.jpeg',
    alt: 'Quarto com beliche em madeira escura, prateleiras e porta veneziana',
    title: 'Quarto 22 — Beliche reforçado',
    detail: 'Beliche de madeira maciça, prateleiras práticas e porta veneziana ventilada.',
    orientation: 'landscape',
  },
  {
    id: 'room-23',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.19__3__268e7a3e.jpeg',
    alt: 'Dormitório iluminado com dois beliches, camas de solteiro, prateleiras e ar-condicionado',
    title: 'Quarto 23 — Ideal para excursões',
    detail: 'Ampla capacidade com dois beliches, camas de solteiro e ar-condicionado split.',
    orientation: 'landscape',
  },
  {
    id: 'room-24',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.22__3__e810a5b3.jpeg',
    alt: 'Quarto de casal climatizado com ar-condicionado split, ventilador de teto e janela',
    title: 'Quarto 24 — Casal climatizado',
    detail: 'Ar-condicionado split, ventilador de teto e janela ampla com cortina.',
    orientation: 'landscape',
  },
  {
    id: 'room-25',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.22_840888ed.jpeg',
    alt: 'Quarto com beliche de madeira maciça e duas camas de solteiro',
    title: 'Quarto 25 — Beliche e solteiro',
    detail: 'Configuração prática em madeira maciça com quatro acomodações confortáveis.',
    orientation: 'landscape',
  },
  {
    id: 'room-26',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.23__2__635640ad.jpeg',
    alt: 'Quarto iluminado com beliche em madeira, camas de solteiro e prateleiras',
    title: 'Quarto 26 — Luz natural',
    detail: 'Ambiente claro e ventilado com beliche, camas de solteiro e prateleiras brancas.',
    orientation: 'landscape',
  },
  {
    id: 'room-27',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.20__2__6ea5fda2.jpeg',
    alt: 'Dormitório amplo revestido com dois beliches, camas de solteiro e prateleiras',
    title: 'Quarto 27 — Grande capacidade',
    detail: 'Dois beliches em madeira, camas extras e paredes revestidas de fácil limpeza.',
    orientation: 'landscape',
  },
  {
    id: 'room-28',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.18__2__ca653482.jpeg',
    alt: 'Visão em três ângulos do quarto coletivo revestido com dois beliches e banheiro privativo',
    title: 'Quarto 28 — Visão completa coletivo',
    detail: 'Três ângulos mostrando beliches, camas de solteiro e acesso ao banheiro privativo.',
    orientation: 'landscape',
  },
  {
    id: 'room-29',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.23__1__beb3d4d9.jpeg',
    alt: 'Vista dupla do quarto com cama de casal, beliche, cama de solteiro e ar-condicionado',
    title: 'Quarto 29 — Duplo ângulo família',
    detail: 'Visão completa com cama de casal, beliche, cama de solteiro e ar-condicionado.',
    orientation: 'square',
  },
  {
    id: 'room-30',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.23__3__14c2ff73.jpeg',
    alt: 'Vista dupla do quarto de casal climatizado com janela ampla e prateleira',
    title: 'Quarto 30 — Casal com ar-condicionado',
    detail: 'Climatização dupla, janela ampla e prateleira lateral de apoio.',
    orientation: 'square',
  },
  {
    id: 'room-31',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.16__1__5080d9eb.jpeg',
    alt: 'Vista dupla do quarto revestido com beliche, cama de casal e ventiladores de teto',
    title: 'Quarto 31 — Casal e beliche amplo',
    detail: 'Dois ângulos mostrando cama de casal, beliche e ventiladores de teto.',
    orientation: 'square',
  },
  {
    id: 'room-32',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.16__2__3349b51a.jpeg',
    alt: 'Vista dupla do quarto de casal amplo com ventiladores de teto e ventilador de coluna',
    title: 'Quarto 32 — Casal ventilado',
    detail: 'Ventilador de teto e de coluna garantindo conforto em todas as noites.',
    orientation: 'square',
  },
  {
    id: 'room-33',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.18__4__c6f783fc.jpeg',
    alt: 'Vista dupla do quarto família com cama de casal, cama de solteiro, ar-condicionado e ventiladores',
    title: 'Quarto 33 — Visão dupla família',
    detail: 'Cama de casal, cama de solteiro, ar-condicionado split e boa circulação.',
    orientation: 'square',
  },
  {
    id: 'room-34',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.24__2__296c4700.jpeg',
    alt: 'Quarto com cama de casal, beliche em madeira escura e ventilador de teto',
    title: 'Quarto 34 — Casal e beliche',
    detail: 'Cama de casal junto à janela, beliche reforçado e ventilador de teto.',
    orientation: 'portrait',
  },
  {
    id: 'room-35',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.17_6a60c1bc.jpeg',
    alt: 'Quarto com duas camas de solteiro e acesso direto ao banheiro privativo',
    title: 'Quarto 35 — Duplo solteiro',
    detail: 'Duas camas de solteiro com acesso imediato ao banheiro privativo.',
    orientation: 'portrait',
  },
  {
    id: 'room-36',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_19.55.20_082ae2d6.jpeg',
    alt: 'Quarto de casal revestido com prateleiras em madeira',
    title: 'Quarto 36 — Casal revestido',
    detail: 'Ambiente claro, piso cerâmico e prateleiras em madeira para organização.',
    orientation: 'portrait',
  },
];

/** Fotos e vídeos atualizados da Meia Praia e Píer de Itapema SC */
export const BEACH_PHOTOS: RoomPhoto[] = [
  {
    id: 'beach-pier-day',
    src: '/assets/aistudio/SaveClip.App_958296521_1330421712553311_4306326882859849267_n_67769804.png',
    alt: 'Vista aérea diurna do Píer e da Roda Gigante de Itapema sobre o mar azul esverdeado',
    title: 'Píer e Roda Gigante de dia',
    detail: 'Um dos principais cartões-postais de Itapema, com lazer e gastronomia sobre o mar.',
    orientation: 'portrait',
    kind: 'image',
  },
  {
    id: 'beach-video-night',
    src: '/assets/aistudio/SaveClip.App_AQP2Tbhncc8wGIEELmRp5VwJcOEMHulgXMrFPyd_tVbevIC8LM4l98eAzQPYH34noSMEgrVIU5CGqT4ArzoTHiJXhFUO-xdQ58OTDaQ_1ddeee5a.mp4',
    poster: '/assets/extracted/beach-video-poster-night.jpg',
    alt: 'Vídeo aéreo noturno da Roda Gigante e do Píer de Itapema iluminados na beira-mar',
    title: 'Roda Gigante e Píer à noite',
    detail: 'Show de luzes na orla de Itapema com restaurantes, música e vista para o mar.',
    orientation: 'portrait',
    kind: 'video',
  },
  {
    id: 'beach-video-sunny',
    src: '/assets/aistudio/SaveClip.App_AQMMSrp-0hGsSc8QmxPA8KpAjO8CmKMwMsoleElT8fQSgbDmGw0tTNK1A-gh28ktpmINbddZADBQtR8x40EBknJb0R1wX-UKNFYHzwQ_46a8737d.mp4',
    poster: '/assets/extracted/beach-video-poster-sunny.jpg',
    alt: 'Vídeo ensolarado da faixa de areia e das ondas tranquilas da Meia Praia em Itapema SC',
    title: 'Beira-mar de Meia Praia ao sol',
    detail: 'Águas tranquilas, céu azul e caminhada agradável a apenas 600 metros da pousada.',
    orientation: 'portrait',
    kind: 'video',
  },
  {
    id: 'beach-video-aerial',
    src: '/assets/aistudio/SaveClip.App_AQPMK_GyQ2_FRJgeKU1SObqLL3edoksnAK5qyUI6j9gDRXwgt-53lK7bE56V0gQk9hIU6gjeA4D9bkWQZMrD9HoXJfWcgB1CPMSJ4KY_f3a36aae.mp4',
    poster: '/assets/extracted/beach-video-poster-aerial.jpg',
    alt: 'Vídeo aéreo panorâmico mostrando o mar azul cristalino e a praia movimentada de Meia Praia',
    title: 'Meia Praia vista de cima',
    detail: 'Mar cristalino, guarda-sóis coloridos e toda a infraestrutura da orla catarinense.',
    orientation: 'portrait',
    kind: 'video',
  },
];

export const ALL_ROOM_PHOTOS: RoomPhoto[] = [
  ...HOUSE_PHOTOS,
  ...BATHROOM_PHOTOS,
  COLLAGE_PHOTOS.main,
  COLLAGE_PHOTOS.topRight,
  COLLAGE_PHOTOS.bottomRight,
  ...GALLERY_PHOTOS,
  ...BEACH_PHOTOS,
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
