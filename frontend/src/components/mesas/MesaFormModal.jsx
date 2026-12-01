import { useEffect, useState } from 'react'

const STATUS_OPCOES = [
  { valor: 'livre', label: 'Livre' },
  { valor: 'ocupada', label: 'Ocupada' },
  { valor: 'reservada', label: 'Reservada' },
]

/**
 * Formulário controlado em modal para Criação e Edição de mesas do restaurante.
 */
export function MesaFormModal({
  aberto,
  mesaParaEditar = null,
  carregando = false,
  erroExterno = '',
  onSalvar,
  onFechar,
}) {
  const [numero, setNumero] = useState('')
  const [capacidade, setCapacidade] = useState('4')
  const [status, setStatus] = useState('livre')
  const [erroValidacao, setErroValidacao] = useState('')

  const emEdicao = Boolean(mesaParaEditar)

  useEffect(() => {
    if (!aberto) return

    if (mesaParaEditar) {
      setNumero(String(mesaParaEditar.numero ?? ''))
      setCapacidade(String(mesaParaEditar.capacidade ?? '4'))
      setStatus(mesaParaEditar.status || 'livre')
    } else {
      setNumero('')
      setCapacidade('4')
      setStatus('livre')
    }
    setErroValidacao('')
  }, [aberto, mesaParaEditar])

  if (!aberto) return null

  function handleSubmit(event) {
    event.preventDefault()
    setErroValidacao('')

    const numeroInt = Number.parseInt(numero, 10)
    const capacidadeInt = Number.parseInt(capacidade, 10)

    if (Number.isNaN(numeroInt) || numeroInt <= 0) {
      setErroValidacao('Informe um número de mesa maior que zero.')
      return
    }

    if (Number.isNaN(capacidadeInt) || capacidadeInt <= 0) {
      setErroValidacao('Informe uma capacidade válida de lugares.')
      return
    }

    onSalvar({
      numero: numeroInt,
      capacidade: capacidadeInt,
      status,
    })
  }

  const mensagemErro = erroValidacao || erroExterno

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mesa-form-titulo"
    >
      <div className="w-full max-w-md bg-white border border-zinc-200 rounded-3xl shadow-xl p-6 sm:p-7">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="mesa-form-titulo"
            className="font-display text-xl font-bold text-zinc-900"
          >
            {emEdicao ? `Editar Mesa ${mesaParaEditar.numero}` : 'Nova Mesa'}
          </h2>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar formulário"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {mensagemErro && (
          <div
            role="alert"
            className="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
          >
            {mensagemErro}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="mesa-numero"
                className="block text-sm font-medium text-zinc-900 mb-1.5"
              >
                Número da mesa
              </label>
              <input
                id="mesa-numero"
                type="number"
                min="1"
                required
                value={numero}
                onChange={(e) => setNumero(e.target.value)}
                placeholder="Ex: 7"
                className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-zinc-300 bg-white text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              />
            </div>

            <div>
              <label
                htmlFor="mesa-capacidade"
                className="block text-sm font-medium text-zinc-900 mb-1.5"
              >
                Capacidade (lugares)
              </label>
              <input
                id="mesa-capacidade"
                type="number"
                min="1"
                required
                value={capacidade}
                onChange={(e) => setCapacidade(e.target.value)}
                placeholder="Ex: 4"
                className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-zinc-300 bg-white text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="mesa-status"
              className="block text-sm font-medium text-zinc-900 mb-1.5"
            >
              Status atual
            </label>
            <select
              id="mesa-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-zinc-300 bg-white text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              {STATUS_OPCOES.map((op) => (
                <option key={op.valor} value={op.valor}>
                  {op.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4 border-t border-zinc-200">
            <button
              type="button"
              disabled={carregando}
              onClick={onFechar}
              className="min-h-[46px] px-4 py-2 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 text-sm font-semibold text-zinc-700 transition-colors cursor-pointer disabled:opacity-60"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={carregando}
              className="min-h-[46px] px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-sm font-semibold text-white transition-colors cursor-pointer disabled:opacity-60"
            >
              {carregando
                ? 'Salvando...'
                : emEdicao
                  ? 'Salvar alterações'
                  : 'Cadastrar mesa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
