import { useEffect, useState } from 'react'

const CATEGORIAS_PADRAO = ['Lanches', 'Porções', 'Bebidas', 'Sobremesas', 'Pratos']

/**
 * Formulário controlado em modal para Criação e Edição de itens do cardápio.
 */
export function ItemFormModal({
  aberto,
  itemParaEditar = null,
  carregando = false,
  erroExterno = '',
  onSalvar,
  onFechar,
}) {
  const [nome, setNome] = useState('')
  const [descricao, setDescricao] = useState('')
  const [preco, setPreco] = useState('')
  const [categoria, setCategoria] = useState('Lanches')
  const [disponivel, setDisponivel] = useState(true)
  const [erroValidacao, setErroValidacao] = useState('')

  const emEdicao = Boolean(itemParaEditar)

  useEffect(() => {
    if (!aberto) return

    if (itemParaEditar) {
      setNome(itemParaEditar.nome || '')
      setDescricao(itemParaEditar.descricao || '')
      setPreco(
        itemParaEditar.preco !== undefined ? String(itemParaEditar.preco) : ''
      )
      setCategoria(itemParaEditar.categoria || 'Lanches')
      setDisponivel(Boolean(itemParaEditar.disponivel))
    } else {
      setNome('')
      setDescricao('')
      setPreco('')
      setCategoria('Lanches')
      setDisponivel(true)
    }
    setErroValidacao('')
  }, [aberto, itemParaEditar])

  if (!aberto) return null

  function handleSubmit(event) {
    event.preventDefault()
    setErroValidacao('')

    const precoNumerico = Number(String(preco).replace(',', '.'))
    if (!nome.trim()) {
      setErroValidacao('Informe o nome do item.')
      return
    }
    if (Number.isNaN(precoNumerico) || precoNumerico < 0) {
      setErroValidacao('Informe um preço válido maior ou igual a zero.')
      return
    }

    onSalvar({
      nome: nome.trim(),
      descricao: descricao.trim(),
      preco: precoNumerico,
      categoria,
      disponivel,
    })
  }

  const mensagemErro = erroValidacao || erroExterno

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-[2px] p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-form-titulo"
    >
      <div className="w-full max-w-lg bg-white border border-zinc-200 rounded-3xl shadow-xl p-6 sm:p-7">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="item-form-titulo"
            className="font-display text-xl font-bold text-zinc-900"
          >
            {emEdicao ? 'Editar item do cardápio' : 'Novo item do cardápio'}
          </h2>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar formulário"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {mensagemErro && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm"
          >
            {mensagemErro}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="item-nome"
              className="block text-sm font-medium text-zinc-900 mb-1"
            >
              Nome do prato ou bebida
            </label>
            <input
              id="item-nome"
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: X-Burger Artesanal"
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="item-categoria"
                className="block text-sm font-medium text-zinc-900 mb-1"
              >
                Categoria
              </label>
              <select
                id="item-categoria"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                {CATEGORIAS_PADRAO.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="item-preco"
                className="block text-sm font-medium text-zinc-900 mb-1"
              >
                Preço (R$)
              </label>
              <input
                id="item-preco"
                type="number"
                step="0.01"
                min="0"
                required
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                placeholder="28.50"
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="item-descricao"
              className="block text-sm font-medium text-zinc-900 mb-1"
            >
              Descrição (opcional)
            </label>
            <textarea
              id="item-descricao"
              rows={3}
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Ingredientes e detalhes do prato..."
              className="w-full px-3 py-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <input
              id="item-disponivel"
              type="checkbox"
              checked={disponivel}
              onChange={(e) => setDisponivel(e.target.checked)}
              className="h-5 w-5 rounded border-zinc-300 text-amber-600 focus:ring-amber-500 cursor-pointer"
            />
            <label
              htmlFor="item-disponivel"
              className="text-sm font-medium text-zinc-900 cursor-pointer"
            >
              Disponível para pedidos no cardápio
            </label>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4 border-t border-zinc-200">
            <button
              type="button"
              disabled={carregando}
              onClick={onFechar}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 text-sm font-medium text-zinc-700 transition-colors cursor-pointer disabled:opacity-60"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={carregando}
              className="min-h-[44px] px-5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-sm font-semibold text-white transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              {carregando
                ? 'Salvando...'
                : emEdicao
                  ? 'Salvar alterações'
                  : 'Cadastrar item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
