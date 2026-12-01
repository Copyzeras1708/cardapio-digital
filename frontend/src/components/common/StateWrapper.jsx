import { SkeletonCard } from './SkeletonCard'

/**
 * Gerencia os 4 estados obrigatórios de telas com dados:
 * Loading (skeletons), Error (com retry), Vazio e Sucesso (children).
 */
export function StateWrapper({
  isLoading,
  isError,
  error,
  onRetry,
  isEmpty,
  emptyMessage = 'Nenhum registro encontrado.',
  skeletonCount = 6,
  children,
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <SkeletonCard key={idx} />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="bg-rose-50 border border-rose-200 text-rose-900 rounded-3xl p-8 text-center max-w-lg mx-auto space-y-4 shadow-xs"
      >
        <p className="font-display text-lg font-bold">
          Não foi possível carregar os dados
        </p>
        {error?.message && (
          <p className="text-sm text-rose-700">{error.message}</p>
        )}
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="min-h-[46px] px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
          >
            Tentar novamente
          </button>
        )}
      </div>
    )
  }

  if (isEmpty) {
    return (
      <div className="bg-white border border-dashed border-zinc-300 rounded-3xl p-10 text-center max-w-lg mx-auto">
        <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
          {emptyMessage}
        </p>
      </div>
    )
  }

  return children
}
