import { useState } from 'react'
import { formatarMoeda } from '../../utils/formatters'

/**
 * Barra inferior retrátil (drawer) com os itens da comanda do cliente.
 */
export function CarrinhoDrawer({
  itens,
  onAlterarQuantidade,
  onLimpar,
}) {
  const [aberto, setAberto] = useState(false)

  const totalItens = itens.reduce((acc, item) => acc + item.quantidade, 0)
  const valorTotal = itens.reduce(
    (acc, item) => acc + Number(item.preco) * item.quantidade,
    0
  )

  if (totalItens === 0) return null

  return (
    <div className="fixed bottom-0 inset-x-0 z-30">
      {aberto && (
        <div className="bg-white border-t border-zinc-200 shadow-2xl max-h-[65vh] overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 py-4 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <h2 className="text-base font-bold text-zinc-900">
                Sua Comanda ({totalItens}{' '}
                {totalItens === 1 ? 'item' : 'itens'})
              </h2>
              <button
                type="button"
                onClick={onLimpar}
                className="text-xs font-medium text-rose-600 hover:text-rose-700 px-2 py-1 rounded cursor-pointer"
              >
                Limpar carrinho
              </button>
            </div>

            <ul className="divide-y divide-zinc-100">
              {itens.map((item) => (
                <li
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-zinc-900 truncate">
                      {item.nome}
                    </p>
                    <p className="text-xs text-zinc-600">
                      {formatarMoeda(item.preco)} cada
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Diminuir quantidade de ${item.nome}`}
                      onClick={() => onAlterarQuantidade(item.id, -1)}
                      className="min-h-[44px] min-w-[44px] rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 font-bold text-zinc-800 cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-bold text-zinc-900">
                      {item.quantidade}
                    </span>
                    <button
                      type="button"
                      aria-label={`Aumentar quantidade de ${item.nome}`}
                      onClick={() => onAlterarQuantidade(item.id, 1)}
                      className="min-h-[44px] min-w-[44px] rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 font-bold text-zinc-800 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="bg-zinc-900 text-white border-t border-zinc-800 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setAberto((prev) => !prev)}
            className="min-h-[44px] flex flex-col items-start justify-center text-left cursor-pointer"
          >
            <span className="text-xs text-zinc-300">
              {totalItens} {totalItens === 1 ? 'item' : 'itens'} •{' '}
              {aberto ? 'Ocultar detalhes ▼' : 'Ver detalhes ▲'}
            </span>
            <span className="text-base font-bold text-white">
              Total: {formatarMoeda(valorTotal)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setAberto((prev) => !prev)}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {aberto ? 'Fechar Comanda' : 'Revisar Comanda'}
          </button>
        </div>
      </div>
    </div>
  )
}
