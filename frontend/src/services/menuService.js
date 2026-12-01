import { supabase } from './supabaseClient'

/**
 * Busca todos os itens disponíveis para o cardápio público.
 * Se categoria for informada (e diferente de 'Todos'), aplica filtro.
 */
export async function getPublicMenuItems(categoria = null) {
  let query = supabase
    .from('menu_items')
    .select('id, nome, descricao, preco, categoria, disponivel, created_at')
    .eq('disponivel', true)
    .order('categoria', { ascending: true })
    .order('nome', { ascending: true })

  if (categoria && categoria !== 'Todos') {
    query = query.eq('categoria', categoria)
  }

  const { data, error } = await query
  if (error) throw error
  return data
}

/**
 * Busca todos os itens (inclusive indisponíveis) para gestão do Admin.
 */
export async function getAllMenuItems() {
  const { data, error } = await supabase
    .from('menu_items')
    .select('id, nome, descricao, preco, categoria, disponivel, created_at')
    .order('categoria', { ascending: true })
    .order('nome', { ascending: true })

  if (error) throw error
  return data
}

/**
 * Busca detalhes de um item específico por ID.
 */
export async function getMenuItemById(id) {
  const { data, error } = await supabase
    .from('menu_items')
    .select('id, nome, descricao, preco, categoria, disponivel, created_at')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

/**
 * Cadastra um novo item no cardápio (Apenas Admin via RLS).
 */
export async function createMenuItem({
  nome,
  descricao,
  preco,
  categoria,
  disponivel = true,
}) {
  const { data, error } = await supabase
    .from('menu_items')
    .insert([
      {
        nome,
        descricao: descricao || null,
        preco: Number(preco),
        categoria,
        disponivel,
      },
    ])
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Atualiza um item existente no cardápio (Apenas Admin via RLS).
 */
export async function updateMenuItem(id, updates) {
  const payload = { ...updates }
  if (payload.preco !== undefined) {
    payload.preco = Number(payload.preco)
  }

  const { data, error } = await supabase
    .from('menu_items')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Remove um item do catálogo (Apenas Admin via RLS).
 */
export async function deleteMenuItem(id) {
  const { error } = await supabase.from('menu_items').delete().eq('id', id)
  if (error) throw error
}
