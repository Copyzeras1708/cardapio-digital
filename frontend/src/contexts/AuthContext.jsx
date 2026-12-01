import { createContext, useContext, useEffect, useState } from 'react'
import {
  getProfile,
  getSession,
  signIn as authSignIn,
  signOut as authSignOut,
  signUp as authSignUp,
} from '../services/authService'
import { supabase } from '../services/supabaseClient'

const AuthContext = createContext(null)

/**
 * Provedor de autenticação global.
 * Mantém sessão (user), perfil (profile) e estado de carregamento (loading).
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  async function carregarSessaoEPerfil(session) {
    if (!session?.user) {
      setUser(null)
      setProfile(null)
      return
    }

    setUser(session.user)

    try {
      const perfil = await getProfile(session.user.id)
      setProfile(perfil)
    } catch (err) {
      console.error('Erro ao buscar perfil do usuário:', err.message)
      setProfile(null)
    }
  }

  useEffect(() => {
    let ativo = true

    async function inicializarAuth() {
      try {
        const session = await getSession()
        if (ativo) {
          await carregarSessaoEPerfil(session)
        }
      } catch (err) {
        console.error('Erro ao recuperar sessão:', err.message)
      } finally {
        if (ativo) {
          setLoading(false)
        }
      }
    }

    inicializarAuth()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!ativo) return
      await carregarSessaoEPerfil(session)
      setLoading(false)
    })

    return () => {
      ativo = false
      subscription.unsubscribe()
    }
  }, [])

  async function signIn(credenciais) {
    const data = await authSignIn(credenciais)
    await carregarSessaoEPerfil(data.session)
    return data
  }

  async function signUp(dadosCadastro) {
    const data = await authSignUp(dadosCadastro)
    if (data.session) {
      await carregarSessaoEPerfil(data.session)
    }
    return data
  }

  async function signOut() {
    await authSignOut()
    setUser(null)
    setProfile(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

/**
 * Hook auxiliar para consumir o AuthContext nos componentes.
 */
export function useAuth() {
  const contexto = useContext(AuthContext)
  if (!contexto) {
    throw new Error('useAuth deve ser utilizado dentro de um AuthProvider.')
  }
  return contexto
}
