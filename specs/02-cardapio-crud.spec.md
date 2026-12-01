# SPEC-02: Gestão e Visualização do Cardápio (CRUD)

## 1. Objetivo & Contexto
Permitir que o administrador do restaurante cadastre, edite, precifique e inative pratos e bebidas, e que o cliente na mesa possa consultar os itens organizados por categoria de forma pública e fluida.

---

## 2. Modelo de Dados

### Tabela: `menu_items`
Armazena todos os itens comercializados pelo restaurante.

| Coluna | Tipo PostgreSQL | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | PK, DEFAULT `gen_random_uuid()` | Identificador único do prato/bebida. |
| `nome` | `text` | NOT NULL | Título do item (ex: "Hambúrguer Artesanal"). |
| `descricao` | `text` | NULL | Ingredientes e detalhes do prato. |
| `preco` | `numeric(10,2)` | NOT NULL, CHECK (`preco >= 0`) | Preço de venda atual. |
| `categoria` | `text` | NOT NULL | Categoria para agrupamento (ex: "Lanches", "Bebidas", "Sobremesas"). |
| `disponivel` | `boolean` | NOT NULL, DEFAULT `true` | Se está visível/disponível para pedido imediato. |
| `created_at` | `timestamptz` | DEFAULT `now()` | Data de criação no catálogo. |

---

## 3. Segurança & Permissões (RLS)

* RLS ativo em `public.menu_items`.
* **Leitura (SELECT):** Aberta a **todos** (inclusive usuários anônimos na mesa), porém clientes anônimos visualizam apenas itens onde `disponivel = true`. Administradores autenticados visualizam todos os itens.
* **Escrita (INSERT, UPDATE, DELETE):** Exclusiva para administradores (`public.is_admin() = true`).

### Matriz de Políticas RLS:
| Operação | Quem pode? | Regra SQL / Condição |
| :--- | :--- | :--- |
| **SELECT** | Público e Equipe | `disponivel = true OR public.is_admin()` |
| **INSERT** | Apenas Admin | `public.is_admin()` |
| **UPDATE** | Apenas Admin | `public.is_admin()` |
| **DELETE** | Apenas Admin | `public.is_admin()` |

---

## 4. Contratos de Serviços (`src/services/menuService.js`)

```javascript
// Busca todos os itens disponíveis para o cardápio público
async function getPublicMenuItems(categoria = null)

// Busca todos os itens (inclusive indisponíveis) para gestão do Admin
async function getAllMenuItems()

// Busca detalhes de um item específico por ID
async function getMenuItemById(id)

// Cadastra um novo item (Apenas Admin)
async function createMenuItem({ nome, descricao, preco, categoria, disponivel })

// Atualiza um item existente (Apenas Admin)
async function updateMenuItem(id, updates)

// Remove um item do catálogo (Apenas Admin)
async function deleteMenuItem(id)
```

---

## 5. Interface & Estados da UI

### 5.1 Visão do Cliente: `/mesa/:numero`
* Exibe seletor de categorias em abas (Pílulas: "Todos", "Lanches", "Bebidas", "Sobremesas").
* Lista de cards com nome, descrição, preço formatado em BRL (`R$ XX,XX`) e botão `+ Adicionar`.
* **Estados da Tela:**
  * ⏳ **Loading:** Grid de 4 a 6 *skeletons* com efeito pulsante.
  * ⚠️ **Error:** Mensagem "Não foi possível carregar o cardápio" + botão `[Tentar novamente]`.
  * 📭 **Empty:** Mensagem "Nenhum prato disponível nesta categoria no momento."
  * ✅ **Success:** Lista fluida e responsiva com carrinho flutuante na parte inferior.

### 5.2 Visão do Administrador: `/admin/itens`
* Tabela responsiva com: Nome, Categoria, Preço, Disponibilidade e Ações (Editar, Excluir).
* Botão destacado `+ Novo Item` que abre modal ou formulário dedicado.
* **Formulário Reutilizável (`ItemForm`):** O mesmo formulário atende Criação e Edição.
* **Ação de Excluir:** Exibe modal de confirmação explícito antes de acionar a mutação.
* **Ciclo com TanStack Query:**
  * Leitura com `useQuery({ queryKey: ['menu_items'], queryFn: getAllMenuItems })`.
  * Mutação com `useMutation({ mutationFn: ..., onSuccess: () => queryClient.invalidateQueries({ queryKey: ['menu_items'] }) })`.

---

## 6. Critérios de Aceitação & Testes Manuais
- [ ] Qualquer pessoa sem login acessa `/mesa/1` e enxerga os itens cadastrados.
- [ ] Filtro por categoria exibe apenas os itens correspondentes.
- [ ] Usuário não logado ou com perfil `usuario` não consegue criar, editar ou excluir itens (barrado por RLS se tentar via API).
- [ ] Admin cadastra novo item com preço decimal válido e o item aparece imediatamente na listagem sem reload da página.
- [ ] Exclusão de item pede confirmação e atualiza o catálogo na tela.
