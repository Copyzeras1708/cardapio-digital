# SPEC-01: Autenticação e Perfis de Usuário

## 1. Objetivo & Contexto
Garantir o acesso restrito e seguro às funcionalidades operacionais do restaurante (Fila de Pedidos e Gestão do Cardápio), diferenciando a equipe geral (`usuario`) do gestor (`admin`). O cliente que está na mesa **não** realiza cadastro ou login.

---

## 2. Modelo de Dados

### Tabela: `profiles`
Espelho da tabela interna `auth.users` do Supabase para armazenar metadados da aplicação.

| Coluna | Tipo PostgreSQL | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | PK, FK `auth.users(id)` ON DELETE CASCADE | Identificador único do usuário vindo do Auth. |
| `nome` | `text` | NOT NULL | Nome de exibição do funcionário ou gestor. |
| `role` | `text` | NOT NULL, DEFAULT `'usuario'`, CHECK (`role IN ('admin', 'usuario')`) | Perfil de acesso do usuário. |
| `created_at` | `timestamptz` | DEFAULT `now()` | Data/hora do cadastro. |

### Gatilho Automático (Trigger)
Toda inserção na tabela `auth.users` dispara a função `public.handle_new_user()` que insere automaticamente um registro em `public.profiles` com `role = 'usuario'`.
* O primeiro administrador do sistema deve ser promovido via script SQL manual:
  ```sql
  UPDATE public.profiles SET role = 'admin' WHERE id = '<USER_UUID>';
  ```

---

## 3. Segurança & Permissões (RLS)

* RLS ativo em `public.profiles`.
* Função auxiliar de verificação com `SECURITY DEFINER`:
  ```sql
  CREATE OR REPLACE FUNCTION public.is_admin()
  RETURNS boolean
  LANGUAGE sql
  SECURITY DEFINER
  SET search_path = public
  AS $$
    SELECT EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    );
  $$;
  ```

### Matriz de Políticas RLS:
| Operação | Quem pode? | Regra SQL / Condição |
| :--- | :--- | :--- |
| **SELECT** | Usuários autenticados | `auth.uid() = id OR public.is_admin()` |
| **INSERT** | Sistema interno (Trigger) | Executado via trigger `SECURITY DEFINER` (sem insert livre do front) |
| **UPDATE** | Próprio usuário (apenas `nome`) | `auth.uid() = id` (Protegido por trigger para proibir alteração do campo `role`) |
| **DELETE** | Apenas Admin | `public.is_admin()` |

---

## 4. Contratos de Serviços (`src/services/authService.js`)

```javascript
// Retorna a sessão ativa atual
async function getSession()

// Retorna o perfil associado ao ID do usuário autenticado
async function getProfile(userId)

// Efetua login com e-mail e senha
async function signIn({ email, password })

// Cadastra um novo usuário da equipe (nasce perfil 'usuario')
async function signUp({ email, password, nome })

// Efetua logout e limpa a sessão local
async function signOut()
```
*Regra de tratamento:* Toda função deve inspecionar `error` do Supabase e fazer `throw error` se houver falha.

---

## 5. Interface & Estados da UI

### Tela: `/login` (Página de Login)
* **Formulário:** Campos controlados de `email` e `senha`.
* **Estados:**
  * ⏳ **Loading:** Botão "Entrar" desabilitado com indicador de carregamento ("Acessando...").
  * ⚠️ **Error:** Alerta vermelho destacando credenciais inválidas ou falha de rede.
  * ✅ **Success:** Redirecionamento para `/pedidos` (se `usuario`) ou `/admin/itens` (se `admin`).

### Componente: `src/contexts/AuthContext.jsx`
* Mantém em estado: `{ user, profile, loading }`.
* Assina o evento `supabase.auth.onAuthStateChange(async (event, session) => ...)` no `useEffect` com cleanup obrigatório (`subscription.unsubscribe()`).

---

## 6. Critérios de Aceitação & Testes Manuais
- [ ] Cadastro de novo usuário cria automaticamente linha em `profiles` com `role = 'usuario'`.
- [ ] Tentativa de login com senha errada exibe mensagem de erro amigável sem quebrar o app.
- [ ] Usuário autenticado acessa `/pedidos`.
- [ ] Usuário com perfil `usuario` tenta acessar `/admin/itens` e é redirecionado para `/pedidos` ou página 403.
- [ ] Usuário com perfil `admin` acessa `/admin/itens` livremente.
- [ ] Logout limpa a sessão e redireciona para `/login`.
