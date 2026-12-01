# Arquitetura do Sistema — Cardápio Digital

Este documento define a arquitetura técnica, as fronteiras entre as camadas e as diretrizes de engenharia adotadas no projeto.

---

## 1. Visão Geral da Arquitetura

O sistema adota uma arquitetura **JAMstack / SPA desacoplada**, onde o frontend em React consome diretamente o backend através do Supabase (BaaS). Não existe servidor intermediário em Node/Express: toda regra de validação e segurança em nível de dados reside nas políticas de **Row Level Security (RLS)** do PostgreSQL.

```mermaid
flowchart TD
    subgraph Cliente_Navegador ["Navegador do Cliente (Mobile)"]
        UI_Cliente["Cardápio & Carrinho (/mesa/:num)"]
    end

    subgraph Equipe_Navegador ["Navegador da Equipe / Admin"]
        UI_Equipe["Fila de Pedidos (/pedidos)"]
        UI_Admin["Gerenciamento de Cardápio (/admin/itens)"]
    end

    subgraph Frontend_App ["Frontend React + Vite"]
        Router["React Router (Rotas Públicas / Privadas / Admin)"]
        AuthCtx["AuthContext (Supabase Auth State)"]
        TQ["TanStack Query (Cache & Sincronização)"]
        Services["Camada de Serviços (services/*.js)"]
    end

    subgraph Backend_Supabase ["Supabase Cloud"]
        Auth["Supabase Auth (E-mail/Senha)"]
        PostgREST["API REST Automática"]
        RLS["Políticas Row Level Security"]
        Postgres[(PostgreSQL Database)]
    end

    UI_Cliente --> Router
    UI_Equipe --> Router
    UI_Admin --> Router
    Router --> AuthCtx
    Router --> TQ
    TQ --> Services
    Services --> Auth
    Services --> PostgREST
    PostgREST --> RLS
    RLS --> Postgres
```

---

## 2. Camadas da Aplicação Frontend

```
frontend/src/
├── components/     # Componentes visuais reutilizáveis (Card, Botão, Modal, Navbar)
├── pages/          # Páginas roteáveis (Cardápio, Login, Fila de Pedidos, AdminItens)
├── contexts/       # Context API do React (AuthContext e CarrinhoContext)
├── services/       # Módulos de comunicação isolada com o Supabase
├── routes/         # Definição de rotas, RotaPrivada e RotaAdmin
├── App.jsx         # Provedores globais (QueryClient, AuthProvider, RouterProvider)
└── main.jsx        # Ponto de entrada do React
```

### Regra de Ouro dos Serviços (`services/`)
Nenhum componente de tela pode importar diretamente o cliente `@supabase/supabase-js`. 
Todo acesso a dados passa por funções puras em `src/services/` que:
1. Executam a query ou mutação no Supabase.
2. Verificam se ocorreu erro e lançam exceção caso verdadeiro:
   ```javascript
   if (error) throw error;
   return data;
   ```
3. Permitem que o `@tanstack/react-query` capture o ciclo de vida (`isLoading`, `isError`, `error`, `data`).

---

## 3. Fluxo de Autenticação e Perfis

1. O usuário da equipe ou administrador faz login via `supabase.auth.signInWithPassword({ email, password })`.
2. O Supabase emite um token JWT contendo o `user.id`.
3. O `AuthContext` escuta `supabase.auth.onAuthStateChange` e busca o registro correspondente na tabela `profiles`.
4. O perfil define se a claim é `admin` ou `usuario`.
5. Se o usuário for deslogado ou a rota exigir privilégios superiores, o componente `RotaPrivada` ou `RotaAdmin` redireciona imediatamente para `/login` usando `<Navigate replace />`.

> **Nota Didática aos Alunos:**  
> Proteger a rota no React serve apenas para melhorar a experiência do usuário (UX), evitando que ele veja telas irrelevantes. A **segurança real** está no banco: se um atacante burlar o React Router e disparar uma requisição de delete, o RLS do PostgreSQL rejeitará a query com erro 403.

---

## 4. Gestão de Estado e Cache com TanStack Query

* `useQuery`: Utilizado para leitura de dados (`cardápio`, `fila de pedidos`).
  * Configuração padrão: `retry: 1`, mantendo a resposta ágil caso o backend falhe.
* `useMutation`: Utilizado para criação e edição (`criar pedido`, `adicionar item`, `marcar atendido`).
  * Ao concluir a mutação (`onSuccess`), executamos `queryClient.invalidateQueries({ queryKey: [...] })` para sincronizar o cache imediatamente sem necessidade de recarregar a página.

---

## 5. Infraestrutura e Deploy

* **Hospedagem:** Vercel conectada ao repositório GitHub.
* **Root Directory:** Configurado como `frontend`.
* **Roteamento SPA:** Arquivo `frontend/vercel.json` com regra de rewrite:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```
  *Isso impede que dar F5 em `/mesa/3` ou `/pedidos` resulte em erro 404.*
* **Variáveis de Ambiente:** Injetadas no painel da Vercel:
  * `VITE_SUPABASE_URL`
  * `VITE_SUPABASE_PUBLISHABLE_KEY`
