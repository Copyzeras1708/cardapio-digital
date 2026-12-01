import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { ItemFormModal } from '../components/cardapio/ItemFormModal'
import { Badge } from '../components/common/Badge'
import { ConfirmModal } from '../components/common/ConfirmModal'
import { StateWrapper } from '../components/common/StateWrapper'
import {
  createMenuItem,
  deleteMenuItem,
  getAllMenuItems,
  updateMenuItem,
} from '../services/menuService'
import { formatarMoeda } from '../utils/formatters'

/**
 * Painel administrativo para gestão completa do cardápio (/admin/itens).
 */
export function AdminCardapioPage() {
  const queryClient = useQueryClient()

  const [modalFormAberto, setModalFormAberto] = useState(false)
  const [itemEmEdicao, setItemEmEdicao] = useState(null)
  const [itemParaExcluir, setItemParaExcluir] = useState(null)
  const [erroMutacao, setErroMutacao] = useState('')

  const {
    data: itens = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['menu_items'],
    queryFn: getAllMenuItems,
  })

  function invalidarCardapio() {
    queryClient.invalidateQueries({ queryKey: ['menu_items'] })
    queryClient.invalidateQueries({ queryKey: ['public_menu_items'] })
  }

  const criarMutation = useMutation({
    mutationFn: createMenuItem,
    onSuccess: () => {
      invalidarCardapio()
      fecharModalForm()
    },
    onError: (err) => setErroMutacao(err.message),
  })

  const atualizarMutation = useMutation({
    mutationFn: ({ id, dados }) => updateMenuItem(id, dados),
    onSuccess: () => {
      invalidarCardapio()
      fecharModalForm()
    },
    onError: (err) => setErroMutacao(err.message),
  })

  const excluirMutation = useMutation({
    mutationFn: deleteMenuItem,
    onSuccess: () => {
      invalidarCardapio()
      setItemParaExcluir(null)
    },
  })

  function abrirNovoItem() {
    setItemEmEdicao(null)
    setErroMutacao('')
    setModalFormAberto(true)
  }

  function abrirEdicao(item) {
    setItemEmEdicao(item)
    setErroMutacao('')
    setModalFormAberto(true)
  }

  function fecharModalForm() {
    setModalFormAberto(false)
    setItemEmEdicao(null)
    setErroMutacao('')
  }

  function handleSalvar(dados) {
    if (itemEmEdicao) {
      atualizarMutation.mutate({ id: itemEmEdicao.id, dados })
    } else {
      criarMutation.mutate(dados)
    }
  }

  const salvando = criarMutation.isPending || atualizarMutation.isPending

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">
            Gestão do Cardápio
          </h1>
          <p className="text-sm text-zinc-600">
            Cadastre, edite preços ou pause a disponibilidade de pratos e bebidas.
          </p>
        </div>

        <button
          type="button"
          onClick={abrirNovoItem}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors cursor-pointer self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
        >
          + Novo Item
        </button>
      </div>

      <StateWrapper
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={refetch}
        isEmpty={itens.length === 0}
        emptyMessage="Nenhum item cadastrado no cardápio ainda. Clique em '+ Novo Item' para começar."
      >
        <div className="bg-white border border-zinc-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-600 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Item</th>
                  <th className="py-3.5 px-4">Categoria</th>
                  <th className="py-3.5 px-4">Preço</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-sm">
                {itens.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-zinc-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-zinc-900">{item.nome}</p>
                      {item.descricao && (
                        <p className="text-xs text-zinc-600 line-clamp-1 max-w-md">
                          {item.descricao}
                        </p>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge variante="amber">{item.categoria}</Badge>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-zinc-900 whitespace-nowrap">
                      {formatarMoeda(item.preco)}
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge variante={item.disponivel ? 'emerald' : 'rose'}>
                        {item.disponivel ? 'Disponível' : 'Indisponível'}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => abrirEdicao(item)}
                          className="min-h-[44px] px-3 py-1.5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-700 font-medium transition-colors cursor-pointer"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => setItemParaExcluir(item)}
                          className="min-h-[44px] px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium transition-colors cursor-pointer"
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </StateWrapper>

      <ItemFormModal
        aberto={modalFormAberto}
        itemParaEditar={itemEmEdicao}
        carregando={salvando}
        erroExterno={erroMutacao}
        onSalvar={handleSalvar}
        onFechar={fecharModalForm}
      />

      <ConfirmModal
        aberto={Boolean(itemParaExcluir)}
        titulo="Excluir item do cardápio"
        mensagem={`Tem certeza que deseja excluir "${itemParaExcluir?.nome}"? Esta ação não pode ser desfeita.`}
        textoConfirmar="Sim, excluir"
        carregando={excluirMutation.isPending}
        onConfirmar={() => excluirMutation.mutate(itemParaExcluir.id)}
        onCancelar={() => setItemParaExcluir(null)}
      />
    </section>
  )
}
