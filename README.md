# Zapboy

Página de vendas do Zapboy, plataforma de campanhas de WhatsApp pela API oficial (WhatsApp Cloud API), para contatos que aceitaram receber mensagens.

## Rodar

```bash
npm install
cp .env.example .env.local   # preencha os links de checkout e do app
npm run dev                  # http://localhost:3000
```

## Onde editar

- `src/config/site.ts`: nome, planos, preços e perguntas frequentes. **Os preços são provisórios.**
- `.env.local`: links da Cakto (`NEXT_PUBLIC_CHECKOUT_*`), do app e do suporte.
- `src/app/page.tsx`: seções da página.
- `src/components/ChatDemo.tsx`: conversa animada do topo.

## Antes de publicar

- Trocar preços e links de checkout pelos reais.
- Criar as páginas de Termos de Uso e Política de Privacidade (LGPD) e linkar no rodapé.
- Conferir se os recursos anunciados já existem no app.

Stack: Next.js (App Router), Tailwind CSS 4, fontes Bricolage Grotesque e Atkinson Hyperlegible (self-hosted via Fontsource).
