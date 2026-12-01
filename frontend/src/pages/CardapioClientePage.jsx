import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CarrinhoDrawer } from '../components/cardapio/CarrinhoDrawer'
import { ItemCard } from '../components/cardapio/ItemCard'
import { StateWrapper } from '../components/common/StateWrapper'
import { getPublicMenuItems } from '../services/menuService'

const CATEGORIAS = ['Todos', 'Lanches', 'Porções', 'Bebidas', 'Sobremesas']

/**
 * Página pública do Cardápio do Cliente por mesa (/mesa/:numero).
 */
export function CardapioClientePage() {
  const { numero } = useParams()
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos')
  const [carrinho, setCarrinho] = useState([])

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

  function handleAdicionarItem(item) {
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
    <div className="min-h-screen bg-zinc-50 pb-28">
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
              Mesa {numero}
            </span>
            <h1 className="text-lg sm:text-xl font-bold text-zinc-900 leading-tight mt-0.5">
              Cardápio Digital
            </h1>
          </div>

          <Link
            to="/login"
            className="min-h-[44px] px-3 py-2 inline-flex items-center rounded-lg border border-zinc-200 text-xs sm:text-sm font-medium text-zinc-700 hover:bg-zinc-100 transition-colors"
          >
            Área da Equipe
          </Link>
        </div>

        {/* Seletor de Categorias em Pílulas */}
        <div className="max-w-5xl mx-auto px-4 pb-3 flex items-center gap-2 overflow-x-auto">
          {CATEGORIAS.map((cat) => {
            const ativa = categoriaSelecionada === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaSelecionada(cat)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  ativa
                    ? 'bg-amber-600 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <StateWrapper
          isLoading={isLoading}
          isError={isError}
          error={error}
          onRetry={refetch}
          isEmpty={itens.length === 0}
          emptyMessage="Nenhum prato disponível nesta categoria no momento."
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
        onAlterarQuantidade={handleAlterarQuantidade}
        onLimpar={handleLimparCarrinho}
      />
    </div>
  )
}
