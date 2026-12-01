import { useState } from 'react'
import { formatarMoeda } from '../../utils/formatters'

/**
 * Barra inferior retrátil (drawer) com os itens da comanda e envio do pedido.
 */
export function CarrinhoDrawer({
  itens,
  enviando = false,
  erroEnvio = '',
  onAlterarQuantidade,
  onLimpar,
  onEnviarPedido,
}) {
  const [aberto, setAberto] = useState(false)

  const totalItens = itens.reduce((acc, item) => acc + item.quantidade, 0)
  const valorTotal = itens.reduce(
    (acc, item) => acc + Number(item.preco) * item.quantidade,
    0
  )

  if (totalItens === 0) return null

  return (
    <>
      {aberto && (
        <div
          aria-hidden="true"
          onClick={() => setAberto(false)}
          className="fixed inset-0 z-20 bg-zinc-950/40 backdrop-blur-[2px]"
        />
      )}

      <div className="fixed bottom-0 inset-x-0 z-30 md:px-6 md:pb-4 pointer-events-none">
        <div className="max-w-3xl mx-auto pointer-events-auto shadow-2xl md:rounded-2xl overflow-hidden border-t md:border border-zinc-200/80">
          {aberto && (
            <div className="bg-white max-h-[60vh] overflow-y-auto">
              <div className="px-5 py-4 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-zinc-900">
                      Sua Comanda
                    </h2>
                    <p className="text-xs text-zinc-500">
                      {totalItens} {totalItens === 1 ? 'item selecionado' : 'itens selecionados'}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={enviando}
                    onClick={onLimpar}
                    className="min-h-[44px] px-3 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Limpar tudo
                  </button>
                </div>

                {erroEnvio && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
                  >
                    {erroEnvio}
                  </div>
                )}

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
                        <p className="text-xs text-zinc-500 tabular-nums">
                          {formatarMoeda(item.preco)} cada • Subtotal{' '}
                          <span className="font-semibold text-zinc-700">
                            {formatarMoeda(Number(item.preco) * item.quantidade)}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={enviando}
                          aria-label={`Diminuir quantidade de ${item.nome}`}
                          onClick={() => onAlterarQuantidade(item.id, -1)}
                          className="min-h-[44px] min-w-[44px] rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 font-bold text-zinc-800 cursor-pointer disabled:opacity-50"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-sm font-bold text-zinc-900 tabular-nums">
                          {item.quantidade}
                        </span>
                        <button
                          type="button"
                          disabled={enviando}
                          aria-label={`Aumentar quantidade de ${item.nome}`}
                          onClick={() => onAlterarQuantidade(item.id, 1)}
                          className="min-h-[44px] min-w-[44px] rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 font-bold text-zinc-800 cursor-pointer disabled:opacity-50"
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

          <div className="bg-zinc-900 text-white px-4 sm:px-5 py-3.5">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setAberto((prev) => !prev)}
                className="min-h-[44px] flex items-center gap-3 text-left cursor-pointer group"
              >
                <span className="h-10 w-10 rounded-xl bg-amber-600 text-white font-bold text-sm flex items-center justify-center tabular-nums shrink-0">
                  {totalItens}
                </span>
                <div>
                  <span className="text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors block">
                    {aberto ? 'Ocultar itens ▼' : 'Ver itens da comanda ▲'}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-white tabular-nums">
                    {formatarMoeda(valorTotal)}
                  </span>
                </div>
              </button>

              <button
                type="button"
                disabled={enviando}
                onClick={() => {
                  if (!aberto) {
                    setAberto(true)
                  } else {
                    onEnviarPedido()
                  }
                }}
                className="min-h-[46px] px-5 sm:px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                {enviando
                  ? 'Enviando...'
                  : aberto
                    ? 'Enviar Pedido'
                    : 'Revisar Pedido'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
