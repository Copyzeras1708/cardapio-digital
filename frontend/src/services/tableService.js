import { supabase } from './supabaseClient'

/**
 * Busca todas as mesas cadastradas ordenadas pelo número.
 */
export async function getAllTables() {
  const { data, error } = await supabase
    .from('mesas')
    .select('id, numero, capacidade, status, created_at')
    .order('numero', { ascending: true })

  if (error) throw error
  return data
}

/**
 * Busca uma mesa pelo número (retorna null se não existir).
 */
export async function getTableByNumber(numero) {
  const { data, error } = await supabase
    .from('mesas')
    .select('id, numero, capacidade, status')
    .eq('numero', Number(numero))
    .maybeSingle()

  if (error) throw error
  return data
}

/**
 * Cadastra uma nova mesa (Apenas Admin via RLS).
 */
export async function createTable({ numero, capacidade = 4, status = 'livre' }) {
  const { data, error } = await supabase
    .from('mesas')
    .insert([
      {
        numero: Number(numero),
        capacidade: Number(capacidade),
        status,
      },
    ])
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Atualiza uma mesa existente (Apenas Admin via RLS).
 */
export async function updateTable(id, updates) {
  const payload = { ...updates }
  if (payload.numero !== undefined) payload.numero = Number(payload.numero)
  if (payload.capacidade !== undefined) {
    payload.capacidade = Number(payload.capacidade)
  }

  const { data, error } = await supabase
    .from('mesas')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Remove uma mesa do restaurante (Apenas Admin via RLS).
 */
export async function deleteTable(id) {
  const { error } = await supabase.from('mesas').delete().eq('id', id)
  if (error) throw error
}
