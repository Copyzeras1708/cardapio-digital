/**
 * Bloco pulsante para carregamento elegante de cards em listas e grids.
 */
export function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="bg-white border border-zinc-200 rounded-2xl p-4 space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="h-5 w-20 bg-zinc-200 rounded-full animate-pulse" />
        <div className="h-5 w-16 bg-zinc-200 rounded-lg animate-pulse" />
      </div>
      <div className="h-6 w-3/4 bg-zinc-200 rounded-lg animate-pulse" />
      <div className="space-y-2">
        <div className="h-4 w-full bg-zinc-200 rounded-lg animate-pulse" />
        <div className="h-4 w-2/3 bg-zinc-200 rounded-lg animate-pulse" />
      </div>
      <div className="pt-2">
        <div className="h-11 w-full bg-zinc-200 rounded-lg animate-pulse" />
      </div>
    </div>
  )
}
