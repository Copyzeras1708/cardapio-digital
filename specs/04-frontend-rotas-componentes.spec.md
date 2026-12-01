# SPEC-04: Rotas, Layouts e Componentes Front-end

## 1. Objetivo & Contexto
Definir a estrutura de páginas, a árvore de componentes, o roteamento seguro com proteção por perfil e os padrões de tratamento de estados exigidos para a aplicação React.

---

## 2. Mapa de Rotas (`react-router-dom`)

| Caminho da Rota | Nível de Acesso | Componente / Página | Descrição |
| :--- | :--- | :--- | :--- |
| `/` | Público | `HomeRedirect` | Redireciona para `/mesa/1` ou exibe seletor de mesa. |
| `/mesa/:numero` | Público | `CardapioClientePage` | Cardápio interativo, carrinho e chamado de garçom. |
| `/login` | Público | `LoginPage` | Formulário de login para garçons e administradores. |
| `/pedidos` | Privado (`usuario` ou `admin`) | `FilaPedidosPage` | Painel da fila de pedidos em tempo real. |
| `/admin/itens` | Exclusivo `admin` | `AdminCardapioPage` | Gestão de pratos e preços do cardápio. |
| `*` | Público | `NotFoundPage` (404) | Página amigável para rotas inexistentes com link de retorno. |

---

## 3. Arquitetura de Roteamento e Proteção

### Componentes de Guarda de Rota
1. **`RotaPrivada.jsx`:**
   * Verifica se `user` existe no `AuthContext`.
   * Enquanto `loading = true`, exibe tela de carregamento centralizada.
   * Se não autenticado, redireciona: `<Navigate to="/login" replace />`.
2. **`RotaAdmin.jsx`:**
   * Envolve a rota e verifica se `profile?.role === 'admin'`.
   * Se for apenas `usuario`, redireciona: `<Navigate to="/pedidos" replace />`.

```jsx
// Exemplo canônico de estrutura no App.jsx
<Routes>
  {/* Rotas Públicas */}
  <Route path="/mesa/:numero" element={<CardapioClientePage />} />
  <Route path="/login" element={<LoginPage />} />

  {/* Rotas Autenticadas (Equipe) */}
  <Route element={<RotaPrivada />}>
    <Route element={<AppLayout />}>
      <Route path="/pedidos" element={<FilaPedidosPage />} />
      
      {/* Rotas Exclusivas do Administrador */}
      <Route element={<RotaAdmin />}>
        <Route path="/admin/itens" element={<AdminCardapioPage />} />
      </Route>
    </Route>
  </Route>

  {/* 404 Fallback */}
  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

---

## 4. Layout Base e Componentes Reutilizáveis

```
frontend/src/components/
├── layout/
│   ├── AppLayout.jsx         # Header superior, navegação por abas e container central com <Outlet />
│   └── Navbar.jsx            # Exibe nome do usuário, badge do perfil ('admin'/'usuario') e botão Sair
├── common/
│   ├── StateWrapper.jsx      # Componente inteligente para alternar Loading, Erro, Vazio e Sucesso
│   ├── SkeletonCard.jsx      # Bloco cinza pulsante para carregamentos elegantes
│   ├── ConfirmModal.jsx      # Modal acessível para confirmação de exclusões
│   └── Badge.jsx             # Pílulas coloridas para status e categorias
└── cardapio/
    ├── ItemCard.jsx          # Card individual do prato com imagem/ícone, descrição e preço
    ├── ItemFormModal.jsx     # Formulário controlado reutilizável para criação e edição de itens
    └── CarrinhoDrawer.jsx    # Gaveta ou barra inferior retrátil com os itens do cliente
```

---

## 5. Padrão Universal de Estados com TanStack Query

Todas as consultas via `useQuery` devem renderizar a interface baseada nos seguintes estados estruturados:

```jsx
if (isLoading) return <LoadingSkeleton />;
if (isError) return <ErrorMessage error={error} onRetry={() => refetch()} />;
if (!data || data.length === 0) return <EmptyState message="..." />;

return <DataList items={data} />;
```

### Configuração do QueryClient (`src/App.jsx`)
```javascript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1, // Não insistir excessivamente em erros de rede
      refetchOnWindowFocus: true, // Atualizar dados ao focar na janela
      staleTime: 1000 * 30, // 30 segundos de cache antes de revalidar
    },
  },
});
```

---

## 6. Configuração para Deploy na Vercel (`frontend/vercel.json`)
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```
*Garante que recarregamentos manuais do navegador (F5) em rotas como `/mesa/2` ou `/admin/itens` não retornem erro 404 da Vercel.*
