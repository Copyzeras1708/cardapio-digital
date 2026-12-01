import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge } from '../components/common/Badge'
import { ConfirmModal } from '../components/common/ConfirmModal'
import { StateWrapper } from '../components/common/StateWrapper'
import { MesaFormModal } from '../components/mesas/MesaFormModal'
import {
  createTable,
  deleteTable,
  getAllTables,
  updateTable,
} from '../services/tableService'

const STATUS_BADGE = {
  livre: { variante: 'emerald', texto: 'Livre' },
  ocupada: { variante: 'rose', texto: 'Ocupada' },
  reservada: { variante: 'amber', texto: 'Reservada' },
}

/**
 * Painel administrativo para gestão de mesas do restaurante (/admin/mesas).
 */
export function AdminMesasPage() {
  const queryClient = useQueryClient()

  const [modalAberto, setModalAberto] = useState(false)
  const [mesaEmEdicao, setMesaEmEdicao] = useState(null)
  const [mesaParaExcluir, setMesaParaExcluir] = useState(null)
  const [erroMutacao, setErroMutacao] = useState('')

  const {
    data: mesas = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['mesas'],
    queryFn: getAllTables,
  })

  function invalidarMesas() {
    queryClient.invalidateQueries({ queryKey: ['mesas'] })
  }

  const criarMutation = useMutation({
    mutationFn: createTable,
    onSuccess: () => {
      invalidarMesas()
      fecharModal()
    },
    onError: (err) => setErroMutacao(err.message),
  })

  const atualizarMutation = useMutation({
    mutationFn: ({ id, dados }) => updateTable(id, dados),
    onSuccess: () => {
      invalidarMesas()
      fecharModal()
    },
    onError: (err) => setErroMutacao(err.message),
  })

  const excluirMutation = useMutation({
    mutationFn: deleteTable,
    onSuccess: () => {
      invalidarMesas()
      setMesaParaExcluir(null)
    },
  })

  function abrirNovaMesa() {
    setMesaEmEdicao(null)
    setErroMutacao('')
    setModalAberto(true)
  }

  function abrirEdicao(mesa) {
    setMesaEmEdicao(mesa)
    setErroMutacao('')
    setModalAberto(true)
  }

  function fecharModal() {
    setModalAberto(false)
    setMesaEmEdicao(null)
    setErroMutacao('')
  }

  function handleSalvar(dados) {
    if (mesaEmEdicao) {
      atualizarMutation.mutate({ id: mesaEmEdicao.id, dados })
    } else {
      criarMutation.mutate(dados)
    }
  }

  const salvando = criarMutation.isPending || atualizarMutation.isPending
  const livres = mesas.filter((m) => m.status === 'livre').length
  const ocupadas = mesas.filter((m) => m.status === 'ocupada').length
  const reservadas = mesas.filter((m) => m.status === 'reservada').length

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
            Gestão de Mesas
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            Cadastre mesas, defina capacidade de lugares e acompanhe o status do salão.
          </p>
        </div>

        <button
          type="button"
          onClick={abrirNovaMesa}
          className="min-h-[46px] px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 active:scale-[0.98] text-white text-sm font-semibold shadow-xs transition-all cursor-pointer self-start sm:self-auto"
        >
          + Nova Mesa
        </button>
      </div>

      {/* Resumo de ocupação */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-white border border-zinc-200/90 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-xs font-medium text-zinc-500">Livres</p>
          <p className="text-xl sm:text-2xl font-bold text-emerald-700 tabular-nums mt-0.5">
            {livres}
          </p>
        </div>
        <div className="bg-white border border-zinc-200/90 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-xs font-medium text-zinc-500">Ocupadas</p>
          <p className="text-xl sm:text-2xl font-bold text-rose-600 tabular-nums mt-0.5">
            {ocupadas}
          </p>
        </div>
        <div className="bg-white border border-zinc-200/90 rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <p className="text-xs font-medium text-zinc-500">Reservadas</p>
          <p className="text-xl sm:text-2xl font-bold text-amber-600 tabular-nums mt-0.5">
            {reservadas}
          </p>
        </div>
      </div>

      <StateWrapper
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={refetch}
        isEmpty={mesas.length === 0}
        emptyMessage="Nenhuma mesa cadastrada ainda. Clique em '+ Nova Mesa' para adicionar."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {mesas.map((mesa) => {
            const infoStatus = STATUS_BADGE[mesa.status] || {
              variante: 'zinc',
              texto: mesa.status,
            }

            return (
              <article
                key={mesa.id}
                className="bg-white border border-zinc-200/90 rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-2xl font-bold text-zinc-900">
                      Mesa {mesa.numero}
                    </h2>
                    <Badge variante={infoStatus.variante}>
                      {infoStatus.texto}
                    </Badge>
                  </div>

                  <p className="text-sm text-zinc-600">
                    Capacidade:{' '}
                    <span className="font-semibold text-zinc-900 tabular-nums">
                      {mesa.capacidade}{' '}
                      {mesa.capacidade === 1 ? 'lugar' : 'lugares'}
                    </span>
                  </p>

                  <Link
                    to={`/mesa/${mesa.numero}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800 hover:underline"
                  >
                    Abrir cardápio da Mesa {mesa.numero} ↗
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-zinc-100">
                  <button
                    type="button"
                    onClick={() => abrirEdicao(mesa)}
                    className="min-h-[44px] px-3 py-2 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 text-sm font-semibold text-zinc-700 transition-colors cursor-pointer"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => setMesaParaExcluir(mesa)}
                    className="min-h-[44px] px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-sm font-semibold text-rose-700 transition-colors cursor-pointer"
                  >
                    Excluir
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </StateWrapper>

      <MesaFormModal
        aberto={modalAberto}
        mesaParaEditar={mesaEmEdicao}
        carregando={salvando}
        erroExterno={erroMutacao}
        onSalvar={handleSalvar}
        onFechar={fecharModal}
      />

      <ConfirmModal
        aberto={Boolean(mesaParaExcluir)}
        titulo="Excluir mesa"
        mensagem={`Tem certeza que deseja excluir a Mesa ${mesaParaExcluir?.numero}? Os pedidos já registrados não serão apagados.`}
        textoConfirmar="Sim, excluir"
        carregando={excluirMutation.isPending}
        onConfirmar={() => excluirMutation.mutate(mesaParaExcluir.id)}
        onCancelar={() => setMesaParaExcluir(null)}
      />
    </section>
  )
}
