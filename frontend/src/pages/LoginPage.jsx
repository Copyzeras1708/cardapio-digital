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
        const data = await signUp({
          email: email.trim(),
          password,
          nome: nome.trim(),
        })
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

  function alternarModo(cadastro) {
    setModoCadastro(cadastro)
    setErro('')
    setMensagemSucesso('')
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center px-4 py-8 sm:py-12 relative overflow-hidden">
      {/* Brilho ambiente quente sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[36rem] rounded-full bg-amber-200/35 blur-3xl"
      />

      <div className="relative w-full max-w-md">
        <div className="text-center mb-6">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-sm mb-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
              <path d="M7 2v20" />
              <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
            </svg>
          </div>
          <h1 className="font-display text-3xl font-bold text-zinc-900 tracking-tight">
            Bistrô da Casa
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            Acesso da equipe de salão, cozinha e gestão
          </p>
        </div>

        <div className="bg-white border border-zinc-200/90 rounded-3xl shadow-sm p-6 sm:p-8">
          {/* Seletor segmentado Entrar / Criar conta */}
          <div
            role="tablist"
            aria-label="Modo de acesso"
            className="grid grid-cols-2 p-1 rounded-xl bg-zinc-100 mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!modoCadastro}
              onClick={() => alternarModo(false)}
              className={`min-h-[44px] rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                !modoCadastro
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Entrar
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modoCadastro}
              onClick={() => alternarModo(true)}
              className={`min-h-[44px] rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                modoCadastro
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Criar conta
            </button>
          </div>

          {erro && (
            <div
              role="alert"
              className="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
            >
              {erro}
            </div>
          )}

          {mensagemSucesso && (
            <div
              role="status"
              className="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm"
            >
              {mensagemSucesso}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {modoCadastro && (
              <div>
                <label
                  htmlFor="nome"
                  className="block text-sm font-medium text-zinc-900 mb-1.5"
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
                  className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:border-amber-500"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-zinc-900 mb-1.5"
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
                className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:border-amber-500"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-zinc-900 mb-1.5"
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
                className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:border-amber-500"
              />
            </div>

            <button
              type="submit"
              disabled={enviando}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold shadow-xs transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              {enviando
                ? 'Acessando...'
                : modoCadastro
                  ? 'Cadastrar na equipe'
                  : 'Entrar no painel'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-zinc-200/80 text-center">
            <Link
              to="/mesa/1"
              className="inline-flex items-center justify-center min-h-[44px] px-3 text-sm font-medium text-zinc-600 hover:text-amber-700 transition-colors"
            >
              ← Voltar para o cardápio da Mesa 1
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
