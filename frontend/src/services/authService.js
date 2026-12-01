import { supabase } from './supabaseClient'

/**
 * Retorna a sessão ativa atual do Supabase Auth.
 */
export async function getSession() {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  return data.session
}

/**
 * Retorna o perfil associado ao ID do usuário autenticado na tabela profiles.
 */
export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, nome, role, created_at')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data
}

/**
 * Efetua login com e-mail e senha.
 */
export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw error
  return data
}

/**
 * Cadastra um novo usuário da equipe (nasce com perfil 'usuario' via trigger no banco).
 */
export async function signUp({ email, password, nome }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { nome },
    },
  })

  if (error) throw error
  return data
}

/**
 * Efetua logout e limpa a sessão local.
 */
export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}
