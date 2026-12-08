import { ChatDemo } from "@/components/ChatDemo";
import { faqs, plans, site } from "@/config/site";

const nav = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#recursos", label: "Recursos" },
  { href: "#planos", label: "Planos" },
  { href: "#perguntas", label: "Perguntas" },
];

const comparison: { topic: string; old: string; ours: string }[] = [
  {
    topic: "De onde vêm os contatos",
    old: "Números puxados de grupos de outras pessoas.",
    ours: "Gente que se inscreveu na sua lista ou já é sua cliente.",
  },
  {
    topic: "Como o número fica ativo",
    old: "Chip aquecido, proxy e torcida.",
    ours: "Conta oficial do WhatsApp, verificada pela Meta.",
  },
  {
    topic: "O que acontece com quem não quer",
    old: "Recebe de novo e denuncia.",
    ours: "Toca em “Sair” e sai da lista na hora.",
  },
  {
    topic: "O que você descobre depois",
    old: "Se o número ainda está de pé.",
    ours: "Quem recebeu, quem leu, quem respondeu e quem saiu.",
  },
];

const steps = [
  {
    title: "Conecte seu número",
    body: "Você liga um número ao WhatsApp oficial em poucos cliques, com a aula mostrando cada tela. A Meta confirma e sua conta fica pronta para enviar.",
  },
  {
    title: "Monte sua lista",
    body: "Importe a planilha dos clientes que aceitaram receber mensagens, ou divulgue a página de inscrição e o QR code que o Zapboy cria para você.",
  },
  {
    title: "Envie e acompanhe",
    body: "Escreva a mensagem, anexe foto, vídeo ou PDF, coloque botões e escolha o horário. Depois veja quem leu e responda direto pelo painel.",
  },
];

const features = [
  { title: "Página e QR code de inscrição", body: "Coloque na bio, no balcão ou na embalagem. Quem se inscreve entra direto na lista certa." },
  { title: "Nome de cada cliente na mensagem", body: "“Oi, Carla” em vez de “Oi, cliente”. Você usa os campos da sua planilha no texto." },
  { title: "Foto, vídeo, áudio e PDF", body: "Mande o catálogo, o vídeo do produto ou o cardápio junto com a oferta." },
  { title: "Botões de resposta", body: "A cliente toca em “Quero reservar” em vez de digitar. Você sabe na hora quem tem interesse." },
  { title: "Envio agendado", body: "Prepare a campanha no domingo e deixe sair na segunda às 9h." },
  { title: "Relatório da campanha", body: "Enviadas, entregues, lidas, respondidas e quantas pessoas saíram da lista." },
  { title: "Caixa de respostas", body: "Todas as respostas num lugar só, com etiquetas como “quer comprar” e “pediu desconto”." },
  { title: "Saída com um toque", body: "Toda mensagem leva o jeito de sair. Quem sai não recebe mais, sem você precisar lembrar." },
];

function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className={`display flex items-center gap-2 text-2xl font-extrabold ${inverted ? "text-paper" : "text-ink"}`}>
      <svg width="30" height="20" viewBox="0 0 18 11" fill="none" aria-hidden="true">
        <path d="M1 6l3.2 3.2L11 1.5" stroke="var(--color-tick)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.5 8.4l.8.8L15.5 1.5" stroke="var(--color-tick)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {site.name}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
          <a href="#" aria-label={`${site.name}, início`}>
            <Logo />
          </a>
          <nav aria-label="Seções" className="hidden md:block">
            <ul className="flex gap-7 text-[15px] font-bold text-ink-soft">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-ink">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a href={site.appUrl} className="rounded-full px-4 py-2 text-[15px] font-bold text-ink-soft hover:text-ink">
              Entrar
            </a>
            <a href="#planos" className="rounded-full bg-ink px-5 py-2.5 text-[15px] font-bold text-paper hover:bg-ink-soft">
              Ver planos
            </a>
          </div>
        </div>
      </header>

      <main id="conteudo">
        {/* Topo */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 md:grid-cols-[1.15fr_1fr] md:pt-20">
          <div>
            <h1 className="display text-[clamp(2.6rem,6.2vw,4.9rem)] font-extrabold">
              Sua oferta no WhatsApp de quem pediu para receber.
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg text-ink-soft md:text-xl">
              O {site.name} monta sua lista de clientes, envia campanhas com foto, vídeo e botão, e mostra quem leu e quem respondeu. Tudo pela API oficial do WhatsApp, sem chip aquecido e sem proxy.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#planos" className="rounded-full bg-tick px-7 py-4 text-lg font-bold text-white shadow-[0_10px_24px_-12px_rgba(43,143,214,0.9)] hover:bg-tick-deep">
                Escolher meu plano
              </a>
              <a href="#como-funciona" className="rounded-full border-2 border-ink/20 px-7 py-[14px] text-lg font-bold hover:border-ink">
                Ver como funciona
              </a>
            </div>
            <p className="mt-5 text-[15px] text-ink-soft">Acesso na hora. Funciona no navegador do computador e do celular.</p>
          </div>
          <div className="flex justify-center md:justify-end">
            <ChatDemo />
          </div>
        </section>

        {/* Comparação */}
        <section aria-labelledby="comparacao" className="border-y border-line bg-paper-deep">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 id="comparacao" className="display max-w-3xl text-[clamp(2rem,4vw,3.1rem)] font-extrabold">
              Disparador comum ou campanha oficial: a diferença aparece no segundo envio.
            </h2>
            <div className="mt-12 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="text-[15px] text-ink-soft">
                    <th scope="col" className="w-[24%] pb-4 pr-6 font-bold"><span className="sr-only">Tema</span></th>
                    <th scope="col" className="w-[38%] pb-4 pr-6 font-bold">Disparador comum</th>
                    <th scope="col" className="w-[38%] pb-4 font-bold text-ink">{site.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.topic} className="border-t border-ink/15 align-top">
                      <th scope="row" className="py-5 pr-6 font-bold">{row.topic}</th>
                      <td className="py-5 pr-6 text-ink-soft line-through decoration-ink/25">{row.old}</td>
                      <td className="py-5 text-lg font-bold">{row.ours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section id="como-funciona" aria-labelledby="como-funciona-t" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
          <h2 id="como-funciona-t" className="display text-[clamp(2rem,4vw,3.1rem)] font-extrabold">
            Do cadastro à primeira campanha em uma tarde.
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="relative border-t-4 border-ink pt-6">
                <span className="display block text-6xl font-extrabold text-tick" aria-hidden="true">{i + 1}</span>
                <h3 className="display mt-3 text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 max-w-[30rem] text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Recursos */}
        <section id="recursos" aria-labelledby="recursos-t" className="scroll-mt-24 bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
              <div>
                <h2 id="recursos-t" className="display text-[clamp(2rem,4vw,3.1rem)] font-extrabold">
                  O que vem no painel.
                </h2>
                <p className="mt-5 max-w-sm text-paper/75">
                  Cada recurso cuida de uma parte da venda, desde a pessoa entrar na lista até ela responder “quero”.
                </p>
                <p className="mt-8 max-w-sm rounded-2xl bg-marker px-5 py-4 font-bold text-ink">
                  Inclui 6 aulas em vídeo, da conexão do número até a primeira campanha.
                </p>
              </div>
              <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
                {features.map((f) => (
                  <div key={f.title} className="border-l-2 border-tick pl-5">
                    <dt className="display text-xl font-bold">{f.title}</dt>
                    <dd className="mt-2 text-paper/75">{f.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Planos */}
        <section id="planos" aria-labelledby="planos-t" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
          <h2 id="planos-t" className="display text-[clamp(2rem,4vw,3.1rem)] font-extrabold">
            Escolha seu plano.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink-soft">Quanto maior o período, menor o valor por mês. Cancele quando quiser.</p>

          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
            {plans.map((p) => {
              const dark = p.highlight;
              return (
                <article
                  key={p.id}
                  aria-labelledby={`plano-${p.id}`}
                  className={`flex flex-col rounded-[24px] p-8 ${dark ? "bg-ink text-paper lg:-my-4 lg:py-12" : "border-2 border-line bg-white"}`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 id={`plano-${p.id}`} className="display text-3xl font-extrabold">{p.name}</h3>
                    <span className={`text-[15px] font-bold ${dark ? "text-paper/70" : "text-ink-soft"}`}>{p.period}</span>
                  </div>
                  <p className={`mt-2 ${dark ? "text-paper/75" : "text-ink-soft"}`}>{p.audience}</p>
                  {dark && (
                    <p className="mt-4 w-fit rounded-full bg-marker px-3 py-1 text-sm font-bold text-ink">Melhor valor</p>
                  )}
                  <p className="display mt-6 flex items-baseline gap-1">
                    <span className="text-xl font-bold">R$</span>
                    <span className="text-6xl font-extrabold">{p.price}</span>
                    <span className={`text-lg ${dark ? "text-paper/70" : "text-ink-soft"}`}>{p.priceNote}</span>
                  </p>
                  <p className={`mt-1 text-[15px] ${dark ? "text-paper/70" : "text-ink-soft"}`}>{p.billing}</p>

                  <ul className={`mt-7 flex-1 space-y-3 border-t pt-6 ${dark ? "border-paper/15" : "border-line"}`}>
                    <li className="font-bold">{p.numbers === 1 ? "1 número de WhatsApp" : `${p.numbers} números de WhatsApp`}</li>
                    <li className="font-bold">{p.campaigns}</li>
                    <li className="font-bold">{p.contacts}</li>
                    {p.extras.map((e) => (
                      <li key={e} className={dark ? "text-paper/80" : "text-ink-soft"}>{e}</li>
                    ))}
                  </ul>

                  <a
                    href={p.checkoutUrl}
                    className={`mt-8 rounded-full px-6 py-4 text-center text-lg font-bold ${dark ? "bg-tick text-white hover:bg-tick-deep" : "bg-ink text-paper hover:bg-ink-soft"}`}
                  >
                    {p.cta}
                  </a>
                </article>
              );
            })}
          </div>

          <p className="mt-10 max-w-3xl text-[15px] text-ink-soft">
            Pagamento no cartão, Pix ou boleto. A Meta cobra à parte por mensagem de marketing enviada pela API oficial, direto na sua conta da Meta. O painel mostra a estimativa antes de cada envio.
          </p>
        </section>

        {/* Perguntas */}
        <section id="perguntas" aria-labelledby="perguntas-t" className="scroll-mt-24 border-t border-line bg-paper-deep">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[1fr_1.7fr]">
            <h2 id="perguntas-t" className="display text-[clamp(2rem,4vw,3.1rem)] font-extrabold">
              Perguntas frequentes
            </h2>
            <div className="divide-y divide-ink/15 border-y border-ink/15">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex items-start justify-between gap-6 text-lg font-bold">
                    {f.q}
                    <span className="faq-sign display mt-0.5 text-2xl leading-none text-tick" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 max-w-[38rem] text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Chamada final */}
        <section className="mx-auto max-w-6xl px-5 py-24">
          <div className="rounded-[32px] bg-tick px-8 py-16 text-white md:px-16">
            <h2 className="display max-w-3xl text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold">
              Seus clientes já estão no WhatsApp. Fale com eles do jeito certo.
            </h2>
            <a href="#planos" className="mt-9 inline-block rounded-full bg-white px-8 py-4 text-lg font-bold text-ink hover:bg-paper">
              Escolher meu plano
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo />
            <p className="mt-2 max-w-sm text-[15px] text-ink-soft">{site.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-6 text-[15px] font-bold text-ink-soft">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-ink">{n.label}</a>
            ))}
            <a href={site.supportWhatsApp} className="hover:text-ink">Suporte</a>
          </div>
        </div>
        <p className="mx-auto max-w-6xl px-5 pb-10 text-sm text-ink-soft">
          © 2026 {site.name}. WhatsApp é marca da Meta Platforms, Inc. O {site.name} não é afiliado à Meta.
        </p>
      </footer>
    </>
  );
}
