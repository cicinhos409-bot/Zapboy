// Conversa de exemplo: uma campanha sai, é entregue, é lida e recebe resposta.
// A animação roda uma vez ao carregar e respeita "reduzir movimento".

function Ticks() {
  return (
    <span className="ticks inline-flex items-center" aria-hidden="true">
      <svg width="18" height="11" viewBox="0 0 18 11" fill="none">
        <path d="M1 6l3.2 3.2L11 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path className="tick-second" d="M7.5 8.4l.8.8L15.5 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function ChatDemo() {
  return (
    <figure
      className="w-full max-w-[400px] overflow-hidden rounded-[28px] border border-ink/15 bg-white shadow-[0_30px_60px_-30px_rgba(18,48,45,0.45)]"
      aria-label="Exemplo de campanha: a mensagem é entregue, lida e a cliente responde"
    >
      <div className="flex items-center gap-3 bg-ink px-5 py-3.5 text-paper">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-marker font-bold text-ink">C</div>
        <div className="leading-tight">
          <p className="font-bold">Carla Menezes</p>
          <p className="text-sm text-paper/70">cliente desde março</p>
        </div>
      </div>

      <div className="chat-wall flex flex-col gap-3 px-4 py-5">
        <div className="bubble-out ml-auto w-[86%] p-1.5 shadow-sm">
          <div className="grid aspect-[16/10] place-items-center rounded-[10px] bg-[#f5d9c7]">
            <svg width="88" height="64" viewBox="0 0 88 64" fill="none" aria-hidden="true">
              <path d="M30 6l-22 10 6 14 8-3v31h44V27l8 3 6-14-22-10c-2 6-8 10-14 10S32 12 30 6z" fill="#e8846b" />
              <path d="M30 6c2 6 8 10 14 10s12-4 14-10" stroke="#c45f47" strokeWidth="2" />
            </svg>
          </div>
          <p className="px-2 pt-2 text-[15px] leading-snug">
            Oi, Carla! A coleção de verão chegou e separei a camiseta coral no seu tamanho. Quer que eu reserve até sexta?
          </p>
          <div className="mt-2 grid grid-cols-2 gap-1.5 px-1">
            <span className="rounded-lg bg-white/70 py-1.5 text-center text-sm font-bold text-tick-deep">Quero reservar</span>
            <span className="rounded-lg bg-white/70 py-1.5 text-center text-sm font-bold text-tick-deep">Ver outras cores</span>
          </div>
          <p className="flex items-center justify-end gap-1 px-2 pt-1 text-xs text-ink-soft">
            09:00 <Ticks />
          </p>
        </div>

        <div className="grid">
        <div className="typing bubble-in [grid-area:1/1] h-fit w-fit px-4 py-2.5 text-sm text-ink-soft shadow-sm" aria-hidden="true">
          digitando…
        </div>

        <div className="reply bubble-in [grid-area:1/1] w-[70%] px-3 py-2 shadow-sm">
          <p className="text-[15px] leading-snug">Quero! Pode reservar o M pra mim 😍</p>
          <p className="pt-0.5 text-right text-xs text-ink-soft">09:04</p>
        </div>
        </div>
      </div>

      <figcaption className="grid grid-cols-4 border-t border-ink/10 bg-paper px-3 py-3 text-center text-[13px] font-bold">
        <span className="status-step" data-step="1">Enviada</span>
        <span className="status-step" data-step="2">Entregue</span>
        <span className="status-step" data-step="3">Lida</span>
        <span className="status-step" data-step="4">Respondeu</span>
      </figcaption>
    </figure>
  );
}
