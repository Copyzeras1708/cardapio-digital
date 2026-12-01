/**
 * Modal acessível para confirmação de ações destrutivas (como exclusão).
 */
export function ConfirmModal({
  aberto,
  titulo = 'Confirmar ação',
  mensagem = 'Tem certeza que deseja continuar?',
  textoConfirmar = 'Excluir',
  carregando = false,
  onConfirmar,
  onCancelar,
}) {
  if (!aberto) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-titulo"
    >
      <div className="w-full max-w-md bg-white border border-zinc-200 rounded-3xl shadow-xl p-6 sm:p-7">
        <h2
          id="confirm-modal-titulo"
          className="font-display text-xl font-bold text-zinc-900 mb-2"
        >
          {titulo}
        </h2>
        <p className="text-sm text-zinc-600 leading-relaxed mb-6">{mensagem}</p>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            disabled={carregando}
            onClick={onCancelar}
            className="min-h-[46px] px-4 py-2 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 text-sm font-semibold text-zinc-700 transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={carregando}
            onClick={onConfirmar}
            className="min-h-[46px] px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-sm font-semibold text-white transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
          >
            {carregando ? 'Excluindo...' : textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  )
}
