# SPEC-03: Pedidos, Fila em Tempo Real e Chamados de Garçom

## 1. Objetivo & Contexto
Resolver o problema central do restaurante: eliminar comandas de papel e a perda de controle sobre o tempo de espera das mesas. O cliente envia seus pedidos e aciona o garçom pelo celular, enquanto a equipe visualiza uma fila cronometrada com tempo decorrido, permitindo ajustar itens e finalizar atendimentos.

---

## 2. Modelo de Dados

### Tabela: `orders` (Cabeçalho do Pedido)
| Coluna | Tipo PostgreSQL | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | PK, DEFAULT `gen_random_uuid()` | Identificador do pedido. |
| `mesa` | `integer` | NOT NULL, CHECK (`mesa > 0`) | Número da mesa solicitante. |
| `status` | `text` | NOT NULL, DEFAULT `'pendente'`, CHECK (`status IN ('pendente', 'atendido', 'cancelado')`) | Estado operacional do pedido. |
| `chamou_garcom` | `boolean` | NOT NULL, DEFAULT `false` | Indica se a mesa solicitou presença do garçom. |
| `created_at` | `timestamptz` | DEFAULT `now()` | Timestamp usado para calcular o tempo de espera. |
| `updated_at` | `timestamptz` | DEFAULT `now()` | Registro da última alteração. |

### Tabela: `order_items` (Itens do Pedido)
| Coluna | Tipo PostgreSQL | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | PK, DEFAULT `gen_random_uuid()` | Identificador da linha do item. |
| `order_id` | `uuid` | NOT NULL, FK `orders(id)` ON DELETE CASCADE | Pedido associado. |
| `menu_item_id` | `uuid` | NOT NULL, FK `menu_items(id)` | Prato/bebida solicitado. |
| `quantidade` | `integer` | NOT NULL, CHECK (`quantidade > 0`) | Quantidade pedida. |
| `preco_unitario`| `numeric(10,2)`| NOT NULL, CHECK (`preco_unitario >= 0`) | Valor unitário congelado no momento da compra. |

---

## 3. Segurança & Permissões (RLS)

* RLS ativo em `orders` e `order_items`.
* **Clientes anônimos:** Podem criar pedidos (INSERT) e ler pedidos da sua mesa (SELECT).
* **Equipe autenticada (`usuario` e `admin`):** Pode ler todos os pedidos (SELECT) e alterar status ou itens (UPDATE / DELETE).

### Matriz de Políticas RLS:
| Entidade | Operação | Quem pode? | Regra SQL / Condição |
| :--- | :--- | :--- | :--- |
| `orders` | **INSERT** | Todos (inclusive anônimos) | `true` |
| `orders` | **SELECT** | Anônimos (sua mesa) e Equipe logada | `auth.uid() IS NOT NULL OR mesa IS NOT NULL` |
| `orders` | **UPDATE** | Equipe logada | `auth.uid() IS NOT NULL` |
| `order_items` | **INSERT** | Todos | `true` |
| `order_items` | **SELECT** | Todos | `true` |
| `order_items` | **UPDATE** | Equipe logada | `auth.uid() IS NOT NULL` |
| `order_items` | **DELETE** | Equipe logada | `auth.uid() IS NOT NULL` |

---

## 4. Contratos de Serviços (`src/services/orderService.js`)

```javascript
// Cria um novo pedido com seus respectivos itens
async function createOrder({ mesa, itens, chamouGarcom = false })

// Envia ou atualiza chamado de garçom para uma mesa
async function callWaiter(mesa)

// Busca a fila ativa de pedidos para a equipe (status = 'pendente', ordenado por created_at ASC)
async function getPendingOrders()

// Atualiza o status de um pedido (ex: para 'atendido')
async function updateOrderStatus(orderId, status)

// Ajusta a quantidade de um item no pedido
async function updateOrderItemQuantity(orderItemId, quantidade)

// Remove um item do pedido (caso o cliente desista ou a cozinha não tenha estoque)
async function deleteOrderItem(orderItemId)
```

---

## 5. Interface & Estados da UI

### 5.1 Visão do Cliente: Carrinho e Confirmação (`/mesa/:numero`)
* **Carrinho Local (`CarrinhoContext`):** Armazena itens temporários em memória.
* **Resumo do Pedido:** Lista pratos selecionados, quantidades ajustáveis e subtotal totalizado em tempo real.
* **Botão "Enviar Pedido":** Dispara mutação que salva no Supabase.
* **Botão "Chamar Garçom":** Botão em destaque visual (`bg-rose-500`) com feedback: "Garçom a caminho!".
* **Estados:**
  * ⏳ **Enviando:** Botão desabilitado com spinner ("Enviando seu pedido...").
  * ✅ **Sucesso:** Tela de confirmação com animação e aviso: "Pedido recebido pela cozinha!".

### 5.2 Visão da Equipe: Fila de Pedidos (`/pedidos`)
* **Ordenação Crítica:** Pedidos mais antigos no topo (`created_at ASC`).
* **Cálculo de Tempo Decorrido:** Exibição amigável:
  * < 10 min: Badge verde/cinza (ex: `há 4 min`).
  * 10 a 15 min: Badge amarelo (ex: `há 11 min`).
  * > 15 min: Badge vermelho pulsante com alerta de urgência (ex: `há 18 min - Prioridade!`).
* **Cards de Pedido:**
  * Número da mesa em destaque.
  * Tag de "Chamando Garçom" em vermelho se `chamou_garcom = true`.
  * Lista de itens com botões `+` e `-` para a equipe ajustar quantidade.
  * Botão de ação principal: `[Marcar como Atendido]` (muda `status` para `'atendido'`).
* **Estados:**
  * ⏳ **Loading:** Skeletons de cards de pedidos.
  * 📭 **Empty:** "Nenhum pedido pendente na fila. Todas as mesas estão atendidas!" (com ícone festivo).
  * ⚠️ **Error:** Mensagem de erro de conexão com botão `[Tentar novamente]`.

---

## 6. Critérios de Aceitação & Testes Manuais
- [ ] Cliente adiciona 2 itens na mesa 5 e clica em enviar; o pedido é registrado no Supabase com os preços corretos.
- [ ] A tela `/pedidos` da equipe exibe o pedido da mesa 5 com o contador de tempo em minutos.
- [ ] O garçom clica em `+` em um item do pedido; a quantidade aumenta e reflete no banco.
- [ ] O garçom clica em `[Marcar como Atendido]`; o pedido some da fila de pendentes imediatamente.
- [ ] Botão de "Chamar Garçom" exibe alerta visual imediato na comanda da respectiva mesa.
