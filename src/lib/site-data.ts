// Todo o conteúdo do site. Edite aqui sem tocar nos componentes.
// Itens marcados como [PENDENTE] aguardam dados reais.
import fachadaImg from "@/assets/img/fachada.jpg";
import privativaImg from "@/assets/img/sala-privativa.jpg";
import reuniaoImg from "@/assets/img/sala-reuniao.jpg";
import videoImg from "@/assets/img/sala-videoconferencia.jpg";
import loungeImg from "@/assets/img/lounge.jpg";
import recepcaoImg from "@/assets/img/recepcao.jpg";
import logoImg from "@/assets/img/sedep-coworking-logo.svg";
import logoWhiteImg from "@/assets/img/sedep-coworking-logo-branco.svg";

export const logo = { src: logoImg, width: 1024, height: 519 };
export const logoWhite = { src: logoWhiteImg, width: 1024, height: 519 };

export const PENDENTE = "[PENDENTE]";

export type Price = { label: string; hours: number; price: number };
export type Room = { id: string; name: string; capacity: string; prices: Price[] };
export type Plan = {
  id: string;
  name: string;
  price: number;
  featured: boolean;
  tagline: string;
  items: string[];
};

export const site = {
  name: "Sedep Coworking",
  legalLabel: "Espaço Sedep Coworking e Escritórios Virtuais",
  url: "https://sedep.com.br",
  address: {
    street: "Rua da Paz, 17",
    district: "Jardim dos Estados",
    city: "Campo Grande",
    state: "MS",
    zip: "79002-190",
    reference: "Em frente ao Fórum Heitor Medeiros",
    full: "Rua da Paz, 17, Jardim dos Estados, Campo Grande/MS, CEP 79002-190",
    lat: -20.459327,
    lng: -54.604805,
  },
  whatsapp: { display: "(67) 99839-3633", number: "5567998393633" },
  phone: { display: "(67) 3213-0810", number: "+556732130810" },
  email: "contato@sedep.com.br",
  hours: "Segunda a sexta, das 7h30 às 17h30",
  weekendHours: "Sábado e domingo: fechado",
  openingHours: "Mo-Fr 07:30-17:30",
  instagram: "https://www.instagram.com/sedepcoworking/",
  cnpj: "10.538.000/0001-01",
  companyName: "Sedep Coworking e Serviços LTDA",
  parking: PENDENTE,
  showTestimonials: false,
  testimonials: [] as { name: string; role: string; quote: string }[],
};

export const plans: Plan[] = [
  {
    id: "basico",
    name: "Plano Básico",
    price: 170,
    featured: false,
    tagline: "Endereço profissional para divulgar seu trabalho.",
    items: [
      "Endereço profissional para divulgação",
      "Central de recados",
      "Gestão de correspondências",
      "3 horas gratuitas em salas privativas",
    ],
  },
  {
    id: "empreendedor",
    name: "Plano Empreendedor",
    price: 270,
    featured: true,
    tagline: "Tudo do Básico, com endereço fiscal para abrir sua empresa.",
    items: [
      "Tudo do Plano Básico",
      "Endereço fiscal para abertura de empresa",
      "Central de recados",
      "Gestão de correspondências",
      "3 horas gratuitas em salas privativas",
    ],
  },
];

export const workstations = {
  title: "Estações de trabalho",
  items: [
    { label: "Estação de trabalho, meio período", price: 500 },
    { label: "Estação de trabalho, período integral", price: 1000 },
  ],
  note: "Valores mensais.",
};

export const rooms: Room[] = [
  {
    id: "reuniao",
    name: "Sala de Reunião",
    capacity: "6 lugares",
    prices: [
      { label: "1 hora", hours: 1, price: 60 },
      { label: "4 horas (meio período)", hours: 4, price: 140 },
      { label: "8 horas (diária)", hours: 8, price: 350 },
    ],
  },
  {
    id: "video",
    name: "Sala de Videoconferência",
    capacity: "12 lugares",
    prices: [
      { label: "1 hora", hours: 1, price: 100 },
      { label: "4 horas", hours: 4, price: 210 },
      { label: "8 horas", hours: 8, price: 525 },
    ],
  },
  {
    id: "privativa",
    name: "Salas Privativas",
    capacity: "Atendimento individual",
    prices: [
      { label: "1 hora", hours: 1, price: 60 },
      { label: "Pacote 4 horas", hours: 4, price: 200 },
      { label: "Pacote 8 horas", hours: 8, price: 350 },
      { label: "Pacote 15 horas", hours: 15, price: 525 },
    ],
  },
];

export type SiteImage = {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  sizes: string;
};

const colSizes = "(min-width: 1340px) 310px, (min-width: 1024px) 23vw, 78vw";

// Fotos reais do Sedep. Para trocar, crie outra pasta de imagem e altere src. Com src null, entra um bloco com legenda.
export const photos = {
  hero: {
    src: fachadaImg,
    alt: "Fachada do Sedep na Rua da Paz, com letreiro, porta de vidro, palmeiras e calçada em pedra",
    width: 1250,
    height: 833,
    sizes: "100vw",
  },
  privativa: {
    src: privativaImg,
    alt: "Sala privativa com mesa de madeira, duas cadeiras para clientes, mesa redonda de vidro e planta",
    width: 1600,
    height: 1200,
    sizes: colSizes,
  },
  reuniao: {
    src: reuniaoImg,
    alt: "Sala de reunião com mesa longa de madeira, cadeiras estofadas vinho e televisor na parede",
    width: 1600,
    height: 1200,
    sizes: colSizes,
  },
  video: {
    src: videoImg,
    alt: "Sala de videoconferência com mesa de madeira, cadeiras vinho, televisor e equipamento de áudio na mesa",
    width: 1920,
    height: 1440,
    sizes: colSizes,
  },
  videoWide: {
    src: videoImg,
    alt: "Sala de videoconferência do Sedep com mesa longa, cadeiras vinho e televisor na parede ao fundo",
    width: 1920,
    height: 1440,
    sizes: "100vw",
  },
  lounge: {
    src: loungeImg,
    alt: "Lounge com poltronas de couro preto, mesa alta, luminária de cobre e estante de madeira",
    width: 1600,
    height: 1200,
    sizes: colSizes,
  },
  recepcao: {
    src: recepcaoImg,
    alt: "Recepção do Sedep com painel azul e logotipo, balcão e copa ao fundo",
    width: 1920,
    height: 1440,
    sizes: "100vw",
  },
} satisfies Record<string, SiteImage>;

export const nav = [
  { label: "Espaços", href: "/#espacos" },
  { label: "Preços", href: "/#precos" },
  { label: "Localização", href: "/#localizacao" },
  { label: "Dúvidas", href: "/#duvidas" },
];

export const serviceNav = [
  { label: "Escritório Virtual", href: "/escritorio-virtual" },
  { label: "Endereço Fiscal", href: "/endereco-fiscal-campo-grande" },
  { label: "Sala de Reunião", href: "/sala-de-reuniao-campo-grande" },
  { label: "Videoconferência", href: "/sala-de-videoconferencia-audiencias" },
];

export const header = { addressEyebrow: "Rua da Paz, 17", visit: "Agendar visita" };

export const hero = {
  eyebrow: "Em frente ao Fórum Heitor Medeiros",
  titleLines: ["Seu escritório em frente ao", "Fórum de Campo Grande."],
  text: "Escritório virtual a partir de R$ 170,00 por mês. Salas privativas e sala de videoconferência para audiências, por hora.",
  primary: "Ver preços",
  whatsapp: "Falar no WhatsApp",
};

export const facts = [
  { label: "Localização", value: "Em frente ao Fórum Heitor Medeiros" },
  { label: "Escritório virtual", value: "A partir de R$ 170,00 por mês" },
  { label: "Salas por hora", value: "A partir de R$ 60,00" },
  { label: "Audiências por vídeo", value: "Sala para 12 pessoas" },
];

export const manifesto = {
  eyebrow: "O endereço",
  lead: "Um endereço profissional em frente ao Fórum Heitor Medeiros, para atender, reunir e fazer audiências",
  highlight: "com a estrutura que o seu cliente espera.",
  text: "Escritório virtual, endereço fiscal, salas privativas por hora, sala de reunião para 6 pessoas e sala de videoconferência para 12. Você escolhe, fala com a equipe pelo WhatsApp e começa a usar.",
};

export const forense = {
  eyebrow: "Para a advocacia",
  title: "Feito para a rotina forense.",
  text: "Receba o cliente antes da audiência, participe de audiências por vídeo em uma sala equipada e mantenha o endereço do escritório a poucos passos do Fórum.",
};

export const needs = {
  eyebrow: "Do que você precisa",
  items: [
    {
      title: "Um endereço para a empresa.",
      text: "Endereço profissional, central de recados e gestão de correspondências. Endereço fiscal no Plano Empreendedor.",
      price: "A partir de R$ 170,00 por mês.",
      link: "Ver planos",
      href: "#planos",
    },
    {
      title: "Uma sala para atender.",
      text: "Sala privativa por hora para receber o seu cliente.",
      price: "A partir de R$ 60,00 por hora.",
      link: "Ver preços",
      href: "#precos",
    },
    {
      title: "Uma audiência por vídeo.",
      text: "Sala de videoconferência para até 12 pessoas.",
      price: "A partir de R$ 100,00 por hora.",
      link: "Ver preços",
      href: "#precos",
    },
    {
      title: "Uma reunião com a equipe.",
      text: "Sala de reunião para 6 pessoas, por hora, meio período ou diária.",
      price: "A partir de R$ 60,00 por hora.",
      link: "Ver preços",
      href: "#precos",
    },
  ],
};

export const spacesSection = {
  eyebrow: "Os espaços",
  titleLines: ["Da sala de atendimento", "à sala de audiências."],
  allPrices: "Ver todos os preços",
  reserve: "Reservar pelo WhatsApp",
};

export type Space = {
  name: string;
  use: string;
  photo: keyof typeof photos;
  caption: string;
  price?: { label: string; value: number; roomId: string };
};

export const spaces: Space[] = [
  {
    name: "Salas Privativas",
    use: "Atendimento individual.",
    photo: "privativa",
    caption: "Salas privativas",
    price: { label: "1 hora", value: 60, roomId: "privativa" },
  },
  {
    name: "Sala de Reunião",
    use: "6 lugares.",
    photo: "reuniao",
    caption: "Sala de reunião",
    price: { label: "1 hora", value: 60, roomId: "reuniao" },
  },
  {
    name: "Sala de Videoconferência",
    use: "12 lugares.",
    photo: "video",
    caption: "Videoconferência",
    price: { label: "1 hora", value: 100, roomId: "video" },
  },
  {
    name: "Lounge",
    use: "Recepção com café e pontos de recarga.",
    photo: "lounge",
    caption: "Lounge",
  },
];

export const videoHighlight = {
  eyebrow: "Sala de videoconferência para 12 pessoas",
  title: "A sala de audiências.",
  text: "Preparada para reuniões e videoconferências, com internet de alta velocidade e 12 lugares. Em frente ao Fórum.",
  link: "Reservar a sala",
};

export const plansSection = {
  eyebrow: "Escritório virtual",
  title: "Sua empresa na Rua da Paz, 17.",
  perMonth: "por mês",
  fiscal: "Inclui endereço fiscal",
  cta: "Contratar pelo WhatsApp",
};

export const roomsSection = {
  eyebrow: "Salas por hora",
  title: "Reserve pelo tempo que precisar.",
  sentenceStart: "Quero reservar a",
  sentenceMid: "por",
  roomLabel: "Sala",
  durationLabel: "Duração",
  cta: "Reservar pelo WhatsApp",
  tableTitle: "Tabela de preços",
};

export const locationSection = {
  eyebrow: "Localização",
  title: "Rua da Paz, 17.",
  maps: "Abrir no Google Maps",
  waze: "Abrir no Waze",
  hoursLabel: "Horário",
  whatsappLabel: "WhatsApp",
};

export const faqSection = { eyebrow: "Dúvidas", title: "Antes de contratar." };

export const testimonialsSection = { eyebrow: "Depoimentos" };

export const finalCta = {
  titleLines: ["Venha conhecer", "o espaço."],
  text: "Agende uma visita ou fale com a equipe pelo WhatsApp.",
  visit: "Agendar visita",
  whatsapp: "WhatsApp",
};

export const footer = {
  brand: "Sedep Coworking",
  navTitle: "Navegar",
  servicesTitle: "Serviços",
  contactTitle: "Contato",
  privacy: "Política de Privacidade",
};

export const sticky = { whatsapp: "WhatsApp", prices: "Ver preços" };

export const faq: { q: string; a: string }[] = [
  {
    q: "O que é escritório virtual?",
    a: "É um serviço que oferece endereço profissional para divulgação, central de recados, gestão de correspondências e 3 horas gratuitas em salas privativas, sem que você precise alugar uma sala fixa.",
  },
  {
    q: "Qual a diferença entre endereço profissional e endereço fiscal?",
    a: "O endereço profissional serve para divulgação (cartões, site, redes). O endereço fiscal pode ser usado para abertura de empresa e está incluído no Plano Empreendedor.",
  },
  {
    q: "Posso usar o endereço para abrir meu CNPJ?",
    a: "Sim, no Plano Empreendedor (R$ 270,00/mês), que inclui endereço fiscal para abertura de empresa.",
  },
  {
    q: "Como funcionam as 3 horas gratuitas de sala?",
    a: "Os dois planos de escritório virtual incluem 3 horas gratuitas em salas privativas. Regras de uso: [PENDENTE]",
  },
  {
    q: "Como reservo uma sala?",
    a: "Escolha a sala e a duração na seção Salas por hora e toque em “Reservar pelo WhatsApp”. A mensagem já vai com sala, duração e valor.",
  },
  {
    q: "A sala de videoconferência serve para audiências?",
    a: "Sim. A sala de videoconferência tem 12 lugares e é equipada para audiências e apresentações.",
  },
  { q: "Tem estacionamento?", a: PENDENTE },
  { q: "Qual o horário de funcionamento?", a: `${site.hours}. ${site.weekendHours}.` },
];

export function shouldShowTestimonials(enabled: boolean, count: number) {
  return enabled && count >= 3;
}

export type ServicePageData = {
  slug: string;
  serviceType: string;
  title: string;
  h1: string;
  eyebrow: string;
  description: string;
  intro: string;
  planIds?: string[];
  roomIds?: string[];
  faq: { q: string; a: string }[];
  photo: keyof typeof photos;
};

export const serviceUi = {
  pricingEyebrow: "Preços",
  pricingTitle: "Escolha a opção e fale com a equipe.",
  perMonth: "/mês",
  reserve: "Reservar",
  faqEyebrow: "Dúvidas frequentes",
  faqTitle: "Respostas sobre este serviço.",
  ctaEyebrow: "Rua da Paz, 17",
  ctaTitle: "Fale com a Sedep Coworking.",
  ctaButton: "Falar no WhatsApp",
  skip: "Pular para o conteúdo",
};

export const servicePages: ServicePageData[] = [
  {
    slug: "escritorio-virtual",
    photo: "recepcao",
    serviceType: "Escritório virtual",
    title: "Escritório Virtual em Campo Grande | Sedep Coworking",
    h1: "Escritório virtual em Campo Grande",
    eyebrow: "Escritório virtual em frente ao Fórum",
    description:
      "Escritório virtual em Campo Grande a partir de R$ 170,00/mês, com endereço profissional, recados, correspondências e 3 horas em salas privativas.",
    intro:
      "Os planos Básico e Empreendedor incluem endereço profissional para divulgação, central de recados, gestão de correspondências e 3 horas gratuitas em salas privativas. O Plano Empreendedor também inclui endereço fiscal para abertura de empresa.",
    planIds: ["basico", "empreendedor"],
    faq: [
      {
        q: "O que está incluído no escritório virtual?",
        a: "Os dois planos incluem endereço profissional para divulgação, central de recados, gestão de correspondências e 3 horas gratuitas em salas privativas.",
      },
      {
        q: "Qual plano inclui endereço fiscal?",
        a: "O Plano Empreendedor, por R$ 270,00/mês, inclui endereço fiscal para abertura de empresa e todos os itens do Plano Básico.",
      },
      {
        q: "Como funcionam as 3 horas gratuitas de sala?",
        a: "Os dois planos incluem 3 horas gratuitas em salas privativas. Regras de uso: [PENDENTE]",
      },
      {
        q: "Onde fica o Sedep Coworking?",
        a: "Na Rua da Paz, 17, no Jardim dos Estados, em Campo Grande/MS, em frente ao Fórum Heitor Medeiros.",
      },
    ],
  },
  {
    slug: "endereco-fiscal-campo-grande",
    photo: "hero",
    serviceType: "Endereço fiscal para abertura de empresa",
    title: "Endereço Fiscal em Campo Grande | Sedep Coworking",
    h1: "Endereço fiscal em Campo Grande",
    eyebrow: "Endereço fiscal no Plano Empreendedor",
    description:
      "Endereço fiscal em Campo Grande por R$ 270,00/mês no Plano Empreendedor, com endereço profissional, recados e gestão de correspondências.",
    intro:
      "O Plano Empreendedor reúne endereço fiscal para abertura de empresa e todos os itens do Plano Básico, na Rua da Paz, 17, em frente ao Fórum Heitor Medeiros.",
    planIds: ["empreendedor"],
    faq: [
      {
        q: "Posso usar o endereço para abrir meu CNPJ?",
        a: "Sim. O Plano Empreendedor inclui endereço fiscal para abertura de empresa.",
      },
      {
        q: "Qual a diferença entre endereço profissional e endereço fiscal?",
        a: "O endereço profissional serve para divulgação em cartões, site e redes. O endereço fiscal pode ser usado para abertura de empresa.",
      },
      {
        q: "Qual é o valor do plano com endereço fiscal?",
        a: "O Plano Empreendedor custa R$ 270,00 por mês.",
      },
      {
        q: "O plano inclui correspondências e recados?",
        a: "Sim. O Plano Empreendedor inclui central de recados, gestão de correspondências e todos os itens do Plano Básico.",
      },
    ],
  },
  {
    slug: "sala-de-reuniao-campo-grande",
    photo: "reuniao",
    serviceType: "Aluguel de sala de reunião por hora",
    title: "Sala de Reunião em Campo Grande | Sedep Coworking",
    h1: "Sala de reunião em Campo Grande",
    eyebrow: "Sala para 6 pessoas em frente ao Fórum",
    description:
      "Sala de reunião para 6 pessoas em Campo Grande, a partir de R$ 60,00 por hora, em frente ao Fórum Heitor Medeiros. Reserve pelo WhatsApp.",
    intro:
      "A sala de reunião tem 6 lugares e atende reuniões de equipe e com clientes. Escolha 1 hora, meio período ou diária e consulte os horários disponíveis pelo WhatsApp.",
    roomIds: ["reuniao"],
    faq: [
      { q: "Quantas pessoas cabem na sala de reunião?", a: "A sala de reunião tem 6 lugares." },
      {
        q: "Quais são os valores?",
        a: "1 hora custa R$ 60,00; 4 horas, R$ 140,00; e 8 horas, R$ 350,00.",
      },
      {
        q: "Como reservo a sala?",
        a: "Escolha a duração nesta página e clique em Reservar. O WhatsApp abre com sala, duração e valor na mensagem; a equipe informa os horários disponíveis.",
      },
      {
        q: "Onde fica a sala?",
        a: "Na Rua da Paz, 17, no Jardim dos Estados, em Campo Grande/MS, em frente ao Fórum Heitor Medeiros.",
      },
    ],
  },
  {
    slug: "sala-de-videoconferencia-audiencias",
    photo: "videoWide",
    serviceType: "Sala de videoconferência para audiências",
    title: "Videoconferência para Audiências | Sedep Campo Grande",
    h1: "Sala de videoconferência para audiências em Campo Grande",
    eyebrow: "Estrutura para audiências em frente ao Fórum",
    description:
      "Sala de videoconferência para audiências em Campo Grande, com 12 lugares e internet de alta velocidade, a partir de R$ 100,00 por hora.",
    intro:
      "A sala tem 12 lugares, é equipada para audiências e apresentações e conta com internet de alta velocidade. Escolha a duração e consulte os horários disponíveis pelo WhatsApp.",
    roomIds: ["video"],
    faq: [
      {
        q: "A sala serve para audiências?",
        a: "Sim. A sala de videoconferência é equipada para audiências e apresentações.",
      },
      { q: "Quantas pessoas cabem na sala?", a: "A sala de videoconferência tem 12 lugares." },
      { q: "A sala tem internet?", a: "Sim. O espaço conta com internet de alta velocidade." },
      {
        q: "Quais são os valores e como reservo?",
        a: "1 hora custa R$ 100,00; 4 horas, R$ 210,00; e 8 horas, R$ 525,00. Escolha a duração e clique em Reservar para consultar os horários pelo WhatsApp.",
      },
    ],
  },
];
