import { formatarMoeda } from '../../utils/formatters'
import { Badge } from '../common/Badge'

/**
 * Card individual de um prato/bebida no cardápio público do cliente.
 */
export function ItemCard({ item, quantidadeNoCarrinho = 0, onAdicionar }) {
  return (
    <article className="bg-white border border-zinc-200 rounded-2xl p-4 flex flex-col justify-between gap-4 shadow-xs hover:border-amber-300 transition-colors">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <Badge variante="amber">{item.categoria}</Badge>
          <span className="text-lg font-bold text-zinc-900 whitespace-nowrap">
            {formatarMoeda(item.preco)}
          </span>
        </div>

        <h2 className="text-base font-bold text-zinc-900 leading-snug">
          {item.nome}
        </h2>

        {item.descricao && (
          <p className="text-sm text-zinc-600 leading-relaxed">
            {item.descricao}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onAdicionar(item)}
        className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 active:scale-[0.99] text-white text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
      >
        <span>+ Adicionar</span>
        {quantidadeNoCarrinho > 0 && (
          <span className="px-2 py-0.5 rounded-full bg-amber-800/40 text-xs font-bold">
            {quantidadeNoCarrinho} no carrinho
          </span>
        )}
      </button>
    </article>
  )
}
