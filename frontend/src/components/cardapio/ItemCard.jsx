import { formatarMoeda } from '../../utils/formatters'
import { Badge } from '../common/Badge'

const ICONES_CATEGORIA = {
  Lanches: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 11h16M5 11a7 7 0 0 1 14 0M5 15h14M6 15a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2" />
    </svg>
  ),
  Porções: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14l-1.5 7.5a2 2 0 0 1-2 1.5h-7a2 2 0 0 1-2-1.5L5 12ZM8 12V6m4 6V4m4 8V7" />
    </svg>
  ),
  Bebidas: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 4h10l-1 14a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2L7 4Zm1 4h8" />
    </svg>
  ),
  Sobremesas: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 19h14M6 19v-5a6 6 0 0 1 12 0v5M12 8V5" />
    </svg>
  ),
}

/**
 * Card individual de um prato/bebida no cardápio público do cliente.
 */
export function ItemCard({ item, quantidadeNoCarrinho = 0, onAdicionar }) {
  const icone = ICONES_CATEGORIA[item.categoria] || (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  )

  return (
    <article className="group bg-white border border-zinc-200/90 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xs hover:shadow-md hover:border-amber-300/90 md:hover:-translate-y-0.5 transition-all duration-200">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Badge variante="amber" className="gap-1.5 py-1 px-2.5">
            {icone}
            <span>{item.categoria}</span>
          </Badge>
          <span className="text-lg font-bold text-zinc-900 tabular-nums tracking-tight whitespace-nowrap">
            {formatarMoeda(item.preco)}
          </span>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold text-zinc-900 leading-snug group-hover:text-amber-700 transition-colors">
            {item.nome}
          </h2>

          {item.descricao && (
            <p className="text-sm text-zinc-600 leading-relaxed mt-1.5">
              {item.descricao}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onAdicionar(item)}
        className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 active:scale-[0.98] ${
          quantidadeNoCarrinho > 0
            ? 'bg-zinc-900 hover:bg-zinc-800 text-white'
            : 'bg-amber-600 hover:bg-amber-700 text-white shadow-xs'
        }`}
      >
        <span>+ Adicionar à comanda</span>
        {quantidadeNoCarrinho > 0 && (
          <span className="px-2 py-0.5 rounded-full bg-amber-500 text-zinc-950 text-xs font-bold tabular-nums">
            {quantidadeNoCarrinho}
          </span>
        )}
      </button>
    </article>
  )
}
