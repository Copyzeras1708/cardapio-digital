import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CarrinhoDrawer } from '../components/cardapio/CarrinhoDrawer'
import { ItemCard } from '../components/cardapio/ItemCard'
import { StateWrapper } from '../components/common/StateWrapper'
import { getPublicMenuItems } from '../services/menuService'
import { callWaiter, createOrder } from '../services/orderService'

const CATEGORIAS = ['Todos', 'Lanches', 'Porções', 'Bebidas', 'Sobremesas']

/**
 * Página pública do Cardápio do Cliente por mesa (/mesa/:numero).
 */
export function CardapioClientePage() {
  const { numero } = useParams()
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos')
  const [carrinho, setCarrinho] = useState([])
  const [pedidoEnviado, setPedidoEnviado] = useState(false)
  const [garcomChamado, setGarcomChamado] = useState(false)

  const {
    data: itens = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['public_menu_items', categoriaSelecionada],
    queryFn: () => getPublicMenuItems(categoriaSelecionada),
  })

  const enviarPedidoMutation = useMutation({
    mutationFn: () =>
      createOrder({
        mesa: Number(numero),
        itens: carrinho,
      }),
    onSuccess: () => {
      setCarrinho([])
      setPedidoEnviado(true)
    },
  })

  const chamarGarcomMutation = useMutation({
    mutationFn: () => callWaiter(Number(numero)),
    onSuccess: () => {
      setGarcomChamado(true)
      setTimeout(() => setGarcomChamado(false), 6000)
    },
  })

  function handleAdicionarItem(item) {
    setPedidoEnviado(false)
    setCarrinho((anterior) => {
      const existente = anterior.find((entry) => entry.id === item.id)
      if (existente) {
        return anterior.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantidade: entry.quantidade + 1 }
            : entry
        )
      }
      return [...anterior, { ...item, quantidade: 1 }]
    })
  }

  function handleAlterarQuantidade(itemId, delta) {
    setCarrinho((anterior) =>
      anterior
        .map((entry) =>
          entry.id === itemId
            ? { ...entry, quantidade: entry.quantidade + delta }
            : entry
        )
        .filter((entry) => entry.quantidade > 0)
    )
  }

  function handleLimparCarrinho() {
    setCarrinho([])
  }

  function quantidadeDoItem(itemId) {
    return carrinho.find((entry) => entry.id === itemId)?.quantidade || 0
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] pb-32">
      {/* Hero Editorial do Restaurante */}
      <header className="bg-zinc-900 text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full bg-amber-500/20 blur-3xl"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wide uppercase">
                  Mesa {numero}
                </span>
                <span className="text-xs text-zinc-400">
                  Pedido direto para a cozinha
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Bistrô da Casa
              </h1>
              <p className="text-sm text-zinc-300 max-w-md">
                Escolha seus pratos e bebidas favoritos. Enviamos fresquinho direto para a sua mesa.
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-center">
              <button
                type="button"
                disabled={chamarGarcomMutation.isPending}
                onClick={() => chamarGarcomMutation.mutate()}
                className="min-h-[46px] px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 active:scale-[0.98] disabled:opacity-60 text-white text-sm font-semibold transition-all cursor-pointer inline-flex items-center gap-2 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
                <span>
                  {chamarGarcomMutation.isPending
                    ? 'Chamando...'
                    : 'Chamar Garçom'}
                </span>
              </button>

              <Link
                to="/login"
                className="min-h-[46px] px-3.5 py-2.5 inline-flex items-center rounded-xl border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-800 text-xs sm:text-sm font-medium text-zinc-200 transition-colors"
              >
                Equipe
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Barra Fixa de Categorias */}
      <nav
        aria-label="Categorias do cardápio"
        className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-zinc-200/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {CATEGORIAS.map((cat) => {
            const ativa = categoriaSelecionada === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaSelecionada(cat)}
                className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  ativa
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/80 hover:text-zinc-900'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5">
        {garcomChamado && (
          <div
            role="status"
            className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-sm font-semibold flex items-center gap-3 shadow-xs"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-ping shrink-0" />
            <span>Garçom a caminho da Mesa {numero}!</span>
          </div>
        )}

        {chamarGarcomMutation.isError && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
          >
            Não foi possível chamar o garçom: {chamarGarcomMutation.error.message}
          </div>
        )}

        {pedidoEnviado && (
          <div
            role="status"
            className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between gap-4 shadow-xs"
          >
            <div className="space-y-0.5">
              <p className="font-display font-bold text-base sm:text-lg">
                Pedido recebido pela cozinha!
              </p>
              <p className="text-xs sm:text-sm text-emerald-800">
                Já estamos preparando tudo com carinho para levar à Mesa {numero}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPedidoEnviado(false)}
              className="min-h-[44px] px-3.5 rounded-xl bg-emerald-100 hover:bg-emerald-200/80 text-xs font-bold text-emerald-900 transition-colors cursor-pointer shrink-0"
            >
              Fechar
            </button>
          </div>
        )}

        <StateWrapper
          isLoading={isLoading}
          isError={isError}
          error={error}
          onRetry={refetch}
          isEmpty={itens.length === 0}
          emptyMessage="Nenhum prato disponível nesta categoria no momento."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {itens.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                quantidadeNoCarrinho={quantidadeDoItem(item.id)}
                onAdicionar={handleAdicionarItem}
              />
            ))}
          </div>
        </StateWrapper>
      </main>

      <CarrinhoDrawer
        itens={carrinho}
        enviando={enviarPedidoMutation.isPending}
        erroEnvio={
          enviarPedidoMutation.isError ? enviarPedidoMutation.error.message : ''
        }
        onAlterarQuantidade={handleAlterarQuantidade}
        onLimpar={handleLimparCarrinho}
        onEnviarPedido={() => enviarPedidoMutation.mutate()}
      />
    </div>
  )
}
