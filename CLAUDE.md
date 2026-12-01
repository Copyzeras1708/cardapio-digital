# Diretrizes do Projeto — Cardápio Digital (React + Supabase)

> Documento canônico de instruções para desenvolvimento com IA e desenvolvedores.
> Baseado nos Prompts 1 e 2 da disciplina de Desenvolvimento Front-end (Sistemas de Informação).

Leia sempre os arquivos em `docs/` e `specs/` antes de escrever qualquer código. Responda sempre em português do Brasil com foco didático.

---

## 1. Stack Tecnológica (Inviolável)
- **Frontend:** React + Vite, em JavaScript puro (sem TypeScript).
- **Estilização:** Tailwind CSS v4 via `@tailwindcss/vite`.
- **Roteamento:** `react-router-dom` (com layout, `Outlet`, rotas protegidas e página 404).
- **Gerenciamento de Dados & Cache:** `@tanstack/react-query` (`useQuery` para leitura, `useMutation` para escrita).
- **BaaS / Backend:** Supabase (`@supabase/supabase-js`) para Auth, PostgreSQL e Row Level Security (RLS).
- **Entrega / Deploy:** Git, GitHub e Vercel.
- **RESTRIÇÕES EXPRESSAS:**
  - ❌ NÃO usar Redux, Zustand ou bibliotecas complexas de estado global.
  - ❌ NÃO usar bibliotecas prontas de componentes (Shadcn, Material UI, Chakra, Bootstrap).
  - ❌ NÃO usar Axios (use Fetch nativo / cliente Supabase em `services/`).
  - ❌ NÃO criar backend próprio em Node/Express. O Supabase com RLS é o backend.

---

## 2. Metodologia SDD (Spec-Driven Development)
- Todo módulo antes de ser codificado deve ter sua especificação formal em `specs/*.spec.md`.
- Siga rigorosamente a SKILL de SDD em `.agent/skills/sdd-spec-writer/SKILL.md`.
- Os contratos de dados, tabelas, assinaturas de serviços e permissões RLS documentados em `specs/` são mandatórios.

---

## 3. Diretrizes de Banco de Dados & RLS (Supabase)
- O script oficial é mantido em `database/schema.sql`.
- Tabela `profiles` (`id` ligado a `auth.users`, `nome`, `role` com valores `admin` ou `usuario`), criada automaticamente por trigger no cadastro. Todo usuário nasce `usuario`.
- O primeiro `admin` é promovido manualmente via comando SQL.
- **RLS em todas as tabelas.** Segurança é tratada no banco, não no frontend. Função `is_admin()` com `SECURITY DEFINER`.
- O usuário comum não pode alterar o próprio `role`.
- No Auth do Supabase: **desativar confirmação de e-mail** para não travar a turma inteira cadastrando ao mesmo tempo.

---

## 4. Diretrizes de Frontend
- `.env` no diretório `frontend/` com:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_PUBLISHABLE_KEY` (apenas a chave pública `anon`. **Nunca** use `service_role` no front).
- **Componentes NÃO chamam Supabase direto:** use funções em `src/services/` que retornam os dados ou lançam o erro (`if (error) throw error`).
- `AuthContext` com sessão, perfil, entrar, cadastrar e sair, usando `supabase.auth.onAuthStateChange` com cleanup.
- Componentes de proteção: `RotaPrivada` (exige login) e `RotaAdmin` (exige `role === 'admin'`) com `<Navigate replace />`.
- **Estados obrigatórios em toda tela com dados:**
  1. ⏳ **Loading** (preferir skeletons pulsantes a spinners genéricos)
  2. ⚠️ **Error** (mensagem clara + botão "Tentar novamente")
  3. 📭 **Vazio (Empty)** (mensagem orientadora)
  4. ✅ **Sucesso**
- Formulários sempre controlados (`useState`). O mesmo formulário atende Criação e Edição.
- Exclusão de qualquer registro sempre exige confirmação do usuário.
- Configuração do `QueryClient`: `retry: 1`. Sempre executar `invalidateQueries` após mutações bem-sucedidas.

---

## 5. Qualidade de Interface: `/impeccable`
- Instalação: `npx skills add https://github.com/pbakaus/impeccable --skill impeccable`
- Seguir a direção visual registrada em `docs/design.md`.
- Garantir contraste WCAG AA, acessibilidade nos rótulos de formulários e layout mobile-first.

---

## 6. Git e Vercel
- `.gitignore` obrigatório contendo: `node_modules`, `dist` e `.env`.
- Um commit semântico por etapa concluída.
- Configuração na Vercel:
  - Root Directory: `frontend`
  - Preset: Vite
  - Variáveis de ambiente configuradas no painel da Vercel.
  - Arquivo `frontend/vercel.json` com reescrita para `/index.html` para evitar 404 em rotas SPA.
