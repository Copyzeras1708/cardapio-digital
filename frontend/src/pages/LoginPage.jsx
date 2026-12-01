import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

/**
 * Página de Login e Cadastro da equipe do restaurante.
 */
export function LoginPage() {
  const { user, profile, loading: authLoading, signIn, signUp } = useAuth()
  const navigate = useNavigate()

  const [modoCadastro, setModoCadastro] = useState(false)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')
  const [mensagemSucesso, setMensagemSucesso] = useState('')

  // Se já estiver autenticado, redireciona de acordo com o perfil
  useEffect(() => {
    if (!authLoading && user && profile) {
      const destino = profile.role === 'admin' ? '/admin/itens' : '/pedidos'
      navigate(destino, { replace: true })
    }
  }, [authLoading, user, profile, navigate])

  async function handleSubmit(event) {
    event.preventDefault()
    setErro('')
    setMensagemSucesso('')
    setEnviando(true)

    try {
      if (modoCadastro) {
        if (!nome.trim()) {
          throw new Error('Informe seu nome para concluir o cadastro.')
        }
        const data = await signUp({ email: email.trim(), password, nome: nome.trim() })
        if (!data.session) {
          setMensagemSucesso(
            'Cadastro realizado! Faça login para acessar a fila de pedidos.'
          )
          setModoCadastro(false)
        }
      } else {
        await signIn({ email: email.trim(), password })
      }
    } catch (err) {
      setErro(traduzirErroAuth(err.message))
    } finally {
      setEnviando(false)
    }
  }

  function traduzirErroAuth(mensagem = '') {
    const lower = mensagem.toLowerCase()
    if (lower.includes('invalid login credentials')) {
      return 'E-mail ou senha incorretos. Verifique seus dados e tente novamente.'
    }
    if (lower.includes('user already registered')) {
      return 'Este e-mail já está cadastrado. Tente entrar com sua senha.'
    }
    if (lower.includes('password should be at least')) {
      return 'A senha deve ter pelo menos 6 caracteres.'
    }
    return mensagem || 'Não foi possível concluir a operação. Tente novamente.'
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white border border-zinc-200 rounded-2xl shadow-sm p-6 sm:p-8">
        <div className="mb-6 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold mb-3">
            Área da Equipe
          </span>
          <h1 className="text-2xl font-bold text-zinc-900">
            {modoCadastro ? 'Criar conta da equipe' : 'Entrar no Cardápio Digital'}
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            {modoCadastro
              ? 'Novos cadastros iniciam com perfil de equipe.'
              : 'Acesse a fila de pedidos ou a gestão do cardápio.'}
          </p>
        </div>

        {erro && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm"
          >
            {erro}
          </div>
        )}

        {mensagemSucesso && (
          <div
            role="status"
            className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm"
          >
            {mensagemSucesso}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {modoCadastro && (
            <div>
              <label
                htmlFor="nome"
                className="block text-sm font-medium text-zinc-900 mb-1"
              >
                Nome completo
              </label>
              <input
                id="nome"
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex: Maria Silva"
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-900 mb-1"
            >
              E-mail
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="equipe@restaurante.com"
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-zinc-900 mb-1"
            >
              Senha
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete={modoCadastro ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            />
          </div>

          <button
            type="submit"
            disabled={enviando}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            {enviando
              ? 'Acessando...'
              : modoCadastro
                ? 'Cadastrar'
                : 'Entrar'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-zinc-200 flex flex-col items-center gap-3 text-sm">
          <button
            type="button"
            onClick={() => {
              setModoCadastro((prev) => !prev)
              setErro('')
              setMensagemSucesso('')
            }}
            className="text-amber-700 hover:text-amber-800 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded px-2 py-1"
          >
            {modoCadastro
              ? 'Já tem conta? Entrar agora'
              : 'Novo na equipe? Criar conta'}
          </button>

          <Link
            to="/mesa/1"
            className="text-zinc-600 hover:text-zinc-900 underline-offset-4 hover:underline"
          >
            Ir para o cardápio do cliente (Mesa 1)
          </Link>
        </div>
      </div>
    </div>
  )
}
