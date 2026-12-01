import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { Badge } from '../components/common/Badge'
import { ConfirmModal } from '../components/common/ConfirmModal'
import { StateWrapper } from '../components/common/StateWrapper'
import {
  deleteOrderItem,
  getPendingOrders,
  updateOrderItemQuantity,
  updateOrderStatus,
} from '../services/orderService'
import { calcularMinutosDecorridos, formatarMoeda } from '../utils/formatters'

/**
 * Painel da Fila de Pedidos em tempo real para garçom e cozinha (/pedidos).
 */
export function FilaPedidosPage() {
  const queryClient = useQueryClient()
  const [agoraMs, setAgoraMs] = useState(() => Date.now())
  const [itemParaRemover, setItemParaRemover] = useState(null)

  useEffect(() => {
    const intervalo = setInterval(() => {
      setAgoraMs(Date.now())
    }, 30000)

    return () => clearInterval(intervalo)
  }, [])

  const {
    data: pedidos = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ['pending_orders'],
    queryFn: getPendingOrders,
    refetchInterval: 15000,
  })

  function invalidarFila() {
    queryClient.invalidateQueries({ queryKey: ['pending_orders'] })
  }

  const atenderMutation = useMutation({
    mutationFn: (orderId) => updateOrderStatus(orderId, 'atendido'),
    onSuccess: invalidarFila,
  })

  const quantidadeMutation = useMutation({
    mutationFn: ({ orderItemId, quantidade }) =>
      updateOrderItemQuantity(orderItemId, quantidade),
    onSuccess: invalidarFila,
  })

  const removerItemMutation = useMutation({
    mutationFn: deleteOrderItem,
    onSuccess: () => {
      invalidarFila()
      setItemParaRemover(null)
    },
  })

  function handleAjustarQuantidade(orderItem, delta) {
    const novaQuantidade = orderItem.quantidade + delta
    if (novaQuantidade <= 0) {
      setItemParaRemover(orderItem)
      return
    }
    quantidadeMutation.mutate({
      orderItemId: orderItem.id,
      quantidade: novaQuantidade,
    })
  }

  function renderBadgeTempo(minutos) {
    const textoTempo = minutos === 0 ? 'agora' : `há ${minutos} min`

    if (minutos > 15) {
      return (
        <Badge variante="rose" className="animate-pulse font-bold tabular-nums">
          {textoTempo} • Prioridade
        </Badge>
      )
    }

    if (minutos >= 10) {
      return (
        <Badge variante="amber" className="font-semibold tabular-nums">
          {textoTempo}
        </Badge>
      )
    }

    return (
      <Badge variante="emerald" className="font-semibold tabular-nums">
        {textoTempo}
      </Badge>
    )
  }

  function calcularTotalPedido(orderItems = []) {
    return orderItems.reduce(
      (acc, item) => acc + Number(item.preco_unitario) * item.quantidade,
      0
    )
  }

  const totalChamados = pedidos.filter((p) => p.chamou_garcom).length
  const totalPrioridade = pedidos.filter(
    (p) => calcularMinutosDecorridos(p.created_at, agoraMs) > 15
  ).length

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
            Fila de Pedidos
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            Comandas mais antigas no topo. Atualização automática a cada 15 segundos.
          </p>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 text-sm font-semibold text-zinc-700 transition-colors cursor-pointer self-start sm:self-auto inline-flex items-center gap-2"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isFetching ? 'bg-amber-500 animate-ping' : 'bg-emerald-500'
            }`}
          />
          <span>{isFetching ? 'Atualizando...' : 'Atualizar fila'}</span>
        </button>
      </div>

      {/* Resumo operacional do salão */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-white border border-zinc-200/90 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-xs font-medium text-zinc-500">Na fila</p>
          <p className="text-xl sm:text-2xl font-bold text-zinc-900 tabular-nums mt-0.5">
            {pedidos.length}
          </p>
        </div>
        <div className="bg-white border border-zinc-200/90 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-xs font-medium text-zinc-500">Chamados</p>
          <p
            className={`text-xl sm:text-2xl font-bold tabular-nums mt-0.5 ${
              totalChamados > 0 ? 'text-rose-600' : 'text-zinc-900'
            }`}
          >
            {totalChamados}
          </p>
        </div>
        <div className="bg-white border border-zinc-200/90 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-xs font-medium text-zinc-500">&gt; 15 min</p>
          <p
            className={`text-xl sm:text-2xl font-bold tabular-nums mt-0.5 ${
              totalPrioridade > 0 ? 'text-amber-600' : 'text-zinc-900'
            }`}
          >
            {totalPrioridade}
          </p>
        </div>
      </div>

      <StateWrapper
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={refetch}
        isEmpty={pedidos.length === 0}
        emptyMessage="Nenhum pedido pendente na fila. Todas as mesas estão atendidas!"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {pedidos.map((pedido) => {
            const itens = pedido.order_items || []
            const totalPedido = calcularTotalPedido(itens)
            const minutos = calcularMinutosDecorridos(pedido.created_at, agoraMs)

            const barraTopo =
              pedido.chamou_garcom || minutos > 15
                ? 'bg-rose-500'
                : minutos >= 10
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'

            return (
              <article
                key={pedido.id}
                className={`bg-white border rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs transition-shadow hover:shadow-md ${
                  pedido.chamou_garcom
                    ? 'border-rose-300 ring-1 ring-rose-200'
                    : 'border-zinc-200/90'
                }`}
              >
                <div>
                  {/* Faixa superior de urgência */}
                  <div className={`h-1.5 w-full ${barraTopo}`} />

                  <div className="p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-2xl font-bold text-zinc-900">
                        Mesa {pedido.mesa}
                      </span>
                      {renderBadgeTempo(minutos)}
                    </div>

                    {pedido.chamou_garcom && (
                      <div className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wide flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping shrink-0" />
                        <span>Chamando Garçom</span>
                      </div>
                    )}

                    {itens.length === 0 ? (
                      <p className="text-sm text-zinc-600 bg-zinc-50 border border-zinc-200/70 rounded-xl p-3.5">
                        Solicitação de atendimento presencial na mesa.
                      </p>
                    ) : (
                      <ul className="divide-y divide-zinc-100">
                        {itens.map((item) => (
                          <li
                            key={item.id}
                            className="py-2.5 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-zinc-900 truncate">
                                {item.menu_items?.nome || 'Item do cardápio'}
                              </p>
                              <p className="text-xs text-zinc-500 tabular-nums">
                                {formatarMoeda(item.preco_unitario)} ×{' '}
                                {item.quantidade}
                              </p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                disabled={quantidadeMutation.isPending}
                                aria-label={`Diminuir ${item.menu_items?.nome || 'item'}`}
                                onClick={() => handleAjustarQuantidade(item, -1)}
                                className="min-h-[44px] min-w-[44px] rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 font-bold text-zinc-800 cursor-pointer disabled:opacity-50"
                              >
                                −
                              </button>
                              <span className="w-6 text-center text-sm font-bold text-zinc-900 tabular-nums">
                                {item.quantidade}
                              </span>
                              <button
                                type="button"
                                disabled={quantidadeMutation.isPending}
                                aria-label={`Aumentar ${item.menu_items?.nome || 'item'}`}
                                onClick={() => handleAjustarQuantidade(item, 1)}
                                className="min-h-[44px] min-w-[44px] rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 font-bold text-zinc-800 cursor-pointer disabled:opacity-50"
                              >
                                +
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-zinc-100 bg-zinc-50/60 space-y-3">
                  {itens.length > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-zinc-600 font-medium">
                        Total da comanda
                      </span>
                      <span className="text-base font-bold text-zinc-900 tabular-nums">
                        {formatarMoeda(totalPedido)}
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={atenderMutation.isPending}
                    onClick={() => atenderMutation.mutate(pedido.id)}
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-60 text-white text-sm font-semibold shadow-xs transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  >
                    Marcar como Atendido
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </StateWrapper>

      <ConfirmModal
        aberto={Boolean(itemParaRemover)}
        titulo="Remover item do pedido"
        mensagem={`Deseja remover "${itemParaRemover?.menu_items?.nome || 'este item'}" deste pedido?`}
        textoConfirmar="Sim, remover"
        carregando={removerItemMutation.isPending}
        onConfirmar={() => removerItemMutation.mutate(itemParaRemover.id)}
        onCancelar={() => setItemParaRemover(null)}
      />
    </section>
  )
}
