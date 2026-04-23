// ============================================================
// Conteúdo centralizado do site Coopstar Express
// Edite apenas este arquivo para atualizar textos/dados
// ============================================================

export const COMPANY = {
  name: 'Coopstar Express',
  tagline: 'Sua Entrega, No Tempo Certo.',
  taglineSub: 'Especialistas em moto frete há mais de 9 anos em São Paulo e Grande SP.',
  phone1: '(11) 5052-3563',
  phone2: '(11) 5051-4442',
  email: 'coopstar_express@hotmail.com',
  address: 'Av. Jurucê, 898 — Moema, São Paulo - SP',
  googleMapsUrl: 'https://www.google.com/maps/search/Av.+Juruc%C3%AA,+898,+Moema,+S%C3%A3o+Paulo',
  copyright: `© ${new Date().getFullYear()} Coopstar Express. Todos os direitos reservados.`,
};

export const NAV_LINKS = [
  { label: 'Início',        href: '#inicio' },
  { label: 'Quem Somos',   href: '#quem-somos' },
  { label: 'Serviços',     href: '#servicos' },
  { label: 'Como Funciona',href: '#como-funciona' },
  { label: 'FAQ',          href: '#faq' },
  { label: 'Contato',      href: '#contato' },
];

export const STATS = [
  { value: '9+',    label: 'Anos de Mercado' },
  { value: '24/7',  label: 'Disponibilidade' },
  { value: '100%',  label: 'Dedicação ao Cliente' },
  { value: 'SP+',   label: 'Capital & Grande SP' },
];

export const ABOUT_TEXT = [
  'A Coopstar Express é uma empresa especializada no serviço de entregas e coletas, com mais de nove anos de experiência consolidada no mercado paulistano.',
  'Oferecemos serviços ágeis e confiáveis, desempenhando um papel estratégico para nossos clientes: acelerar processos e garantir que cada entrega chegue no prazo, sem complicações.',
  'Atendemos São Paulo Capital e toda a Grande São Paulo com uma equipe treinada para suprir cada necessidade e garantir o êxito do seu negócio. Funcionamos 24 horas, de segunda a segunda-feira.',
];

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
  hasPriceTable?: boolean;
}

export const SERVICES: Service[] = [
  {
    id: 'moto-frete',
    icon: 'Bike',
    title: 'Moto Frete Express',
    description:
      'Entregas rápidas de documentos e pequenos volumes de um ponto a outro da cidade. Inclui serviços bancários, cartórios, despachos e retiradas em aeroportos.',
    tags: ['Documentos', 'Bancário', 'Cartório', 'Aeroporto'],
  },
  {
    id: 'delivery',
    icon: 'PackageCheck',
    title: 'Delivery Empresarial',
    description:
      'Para empresas com grande volume de documentos ou encomendas leves, implantamos um serviço de delivery dedicado com o melhor custo-benefício do mercado.',
    tags: ['Farmácias', 'Pizzarias', 'Restaurantes', 'Auto Peças'],
  },
  {
    id: 'fora-capital',
    icon: 'MapPinned',
    title: 'Grande São Paulo',
    description:
      'Cobertura completa na Região Metropolitana de São Paulo. Consulte nossa tabela de preços para serviços fora da capital e região.',
    tags: ['RMSP', 'Tabela de Preços', 'Agendamento'],
    hasPriceTable: true,
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    icon: 'PhoneCall',
    title: 'Solicite',
    description: 'Entre em contato por telefone ou pelo formulário online e informe os dados da coleta e entrega.',
  },
  {
    step: '02',
    icon: 'MapPin',
    title: 'Coleta',
    description: 'Nosso entregador vai até o endereço de origem no menor tempo possível para retirar o item.',
  },
  {
    step: '03',
    icon: 'Bike',
    title: 'Transporte',
    description: 'A entrega é realizada com agilidade e segurança, seguindo a rota mais eficiente.',
  },
  {
    step: '04',
    icon: 'CheckCircle2',
    title: 'Confirmação',
    description: 'Entrega concluída! Você recebe a confirmação e tem total rastreabilidade do serviço.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Qual é o horário de funcionamento?',
    answer:
      'Funcionamos 24 horas por dia, 7 dias por semana — de segunda a segunda-feira. Também realizamos agendamentos com hora marcada conforme sua necessidade.',
  },
  {
    question: 'Quais regiões são atendidas?',
    answer:
      'Atendemos São Paulo Capital e toda a Região Metropolitana de São Paulo (Grande SP). Para regiões específicas fora da capital, temos tabela de preços diferenciada — consulte-nos.',
  },
  {
    question: 'Como faço para solicitar uma entrega?',
    answer:
      'Você pode ligar diretamente para (11) 5052-3563 ou (11) 5051-4442, ou preencher o formulário de contato em nosso site. Respondemos rapidamente!',
  },
  {
    question: 'Que tipos de itens podem ser transportados?',
    answer:
      'Transportamos documentos, encomendas leves, itens bancários, correspondências, pequenas peças e produtos para delivery de estabelecimentos comerciais.',
  },
  {
    question: 'Como é calculado o valor do frete?',
    answer:
      'O valor é calculado com base na distância e no tipo de serviço. Para entregas dentro da capital, consulte nosso atendente. Para a Grande SP, temos uma tabela de preços disponível.',
  },
  {
    question: 'É possível fazer entregas recorrentes (delivery fixo)?',
    answer:
      'Sim! Implantamos serviços de delivery fixo para farmácias, restaurantes, pizzarias, auto peças e outros estabelecimentos com grande volume de entregas.',
  },
];

export const PRICE_TABLE_ROWS = [
  { regiao: 'SP Capital',         prazo: 'Imediato',  valor: 'Consulte' },
  { regiao: 'Grande SP (até 30km)', prazo: '2-4h',    valor: 'Consulte' },
  { regiao: 'Grande SP (+ 30km)',  prazo: 'Acordado', valor: 'Consulte' },
];
