// Dados editáveis da página de vendas.
// Preços e links de checkout são provisórios: troque pelos valores reais
// antes de publicar. Os links vêm de variáveis de ambiente (veja .env.example).

export const site = {
  name: "Zapboy",
  tagline: "Campanhas de WhatsApp pela API oficial, para quem pediu para receber.",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "#",
  supportWhatsApp: process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP ?? "#",
};

export type Plan = {
  id: "start" | "pro" | "black";
  name: string;
  period: string;
  audience: string;
  price: string;
  priceNote: string;
  billing: string;
  numbers: number;
  campaigns: string;
  contacts: string;
  extras: string[];
  checkoutUrl: string;
  cta: string;
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    id: "start",
    name: "Start",
    period: "Mensal",
    audience: "Para fazer as primeiras campanhas.",
    price: "97",
    priceNote: "/mês",
    billing: "Cobrado todo mês.",
    numbers: 1,
    campaigns: "2 campanhas por mês",
    contacts: "Até 2.000 contatos",
    extras: [
      "Página e QR code de inscrição",
      "Imagem, vídeo, áudio e PDF",
      "Relatório de entrega e leitura",
    ],
    checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_START ?? "#",
    cta: "Assinar o Start",
  },
  {
    id: "pro",
    name: "Pro",
    period: "Trimestral",
    audience: "Para quem já vende e quer ritmo.",
    price: "49",
    priceNote: "/mês",
    billing: "R$ 147 a cada 3 meses.",
    numbers: 2,
    campaigns: "Campanhas ilimitadas",
    contacts: "Até 10.000 contatos",
    extras: [
      "Tudo do Start",
      "Agendamento e envio em lotes",
      "Caixa de respostas com etiquetas",
    ],
    checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_PRO ?? "#",
    cta: "Assinar o Pro",
  },
  {
    id: "black",
    name: "Black",
    period: "Anual",
    audience: "Menor valor por mês.",
    price: "24,75",
    priceNote: "/mês",
    billing: "R$ 297 por ano.",
    numbers: 5,
    campaigns: "Campanhas ilimitadas",
    contacts: "Contatos ilimitados",
    extras: [
      "Tudo do Pro",
      "Botões de resposta rápida",
      "Equipe com até 5 pessoas",
    ],
    checkoutUrl: process.env.NEXT_PUBLIC_CHECKOUT_BLACK ?? "#",
    cta: "Assinar o Black",
    highlight: true,
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Meu número pode ser bloqueado?",
    a: "O Zapboy usa a API oficial do WhatsApp e só envia para quem se inscreveu na sua lista. Isso segue as regras do WhatsApp, mas o bloqueio ainda pode acontecer se muita gente denunciar suas mensagens. Por isso todo envio leva um jeito simples de sair da lista.",
  },
  {
    q: "De onde vêm os contatos?",
    a: "Da sua própria base. Você importa clientes que aceitaram receber mensagens, ou capta novos com a página de inscrição, o QR code e o link do WhatsApp que o Zapboy gera. Não puxamos números de grupos.",
  },
  {
    q: "O WhatsApp cobra alguma coisa?",
    a: "Sim. A Meta cobra por mensagem de marketing enviada pela API oficial, e esse valor vem à parte, direto na sua conta da Meta. No painel você vê a estimativa antes de disparar.",
  },
  {
    q: "Preciso de um número novo?",
    a: "Você precisa de um número que não esteja em uso no aplicativo do WhatsApp comum. Pode ser um chip novo ou um número fixo. A aula de configuração mostra o passo a passo.",
  },
  {
    q: "Funciona no celular?",
    a: "O painel abre no navegador do computador e do celular. Não precisa instalar nada.",
  },
  {
    q: "Quais formas de pagamento?",
    a: "Cartão, Pix ou boleto. O acesso é liberado assim que o pagamento é confirmado.",
  },
  {
    q: "Posso cancelar?",
    a: "Pode, a qualquer momento, pelo próprio painel. Você tem 7 dias de garantia para pedir o dinheiro de volta.",
  },
];
