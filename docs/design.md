# Diretrizes de Design e Identidade Visual — Cardápio Digital

Este documento define a direção de arte, tokens visuais, paleta de cores e padrões de acessibilidade para guiar a interface construída com **Tailwind CSS v4**.

---

## 1. Direção Visual & Conceito

* **Tema:** Gastronomia Moderna & Casual Dining.
* **Sensação:** Acolhedora, ágil, limpa e convidativa. A interface deve dar água na boca e transmitir eficiência, sem poluição visual ou banners intrusivos.
* **Público Mobile (Cliente):** Interface focada no uso com uma mão, fotos atraentes, botões grandes com feedback tátil imediato e visualização clara do preço total.
* **Público Equipe (Garçom/Cozinha):** Interface com alta legibilidade à distância, contraste reforçado para ambientes de salão/cozinha e indicação visual evidente do tempo de espera.

---

## 2. Paleta de Cores (Tokens Tailwind)

| Propósito | Token / Classe Tailwind | Hex Ref | Aplicação |
| :--- | :--- | :--- | :--- |
| **Primária (Apetite / Ação Principal)** | `bg-amber-600`, `hover:bg-amber-700` | `#D97706` | Botões de ação primária (Enviar Pedido, Adicionar ao Carrinho). |
| **Destaque / Sucesso** | `bg-emerald-600`, `text-emerald-700` | `#059669` | Pedido atendido, item adicionado, status concluído. |
| **Alerta / Chamado / Urgência** | `bg-rose-500`, `text-rose-600` | `#F43F5E` | Botão "Chamar Garçom", badge de tempo de espera elevado (>15 min). |
| **Superfície / Fundo** | `bg-zinc-50` / `bg-zinc-100` | `#FAFAFA` | Fundo geral da aplicação mobile e painel. |
| **Cards & Modais** | `bg-white`, `border-zinc-200` | `#FFFFFF` | Superfície elevada dos itens de menu e comandas. |
| **Texto Principal** | `text-zinc-900` | `#18181B` | Títulos e preços (contraste mínimo 7:1). |
| **Texto Secundário** | `text-zinc-600` | `#52525B` | Descrições de pratos e detalhes de comanda. |

---

## 3. Tipografia e Escala

* **Família:** `font-sans` (Inter / Roboto / System-UI nativo para máxima performance).
* **Pesos:**
  * `font-normal (400)` para descrições e textos corridos.
  * `font-medium (500)` para rótulos de formulários e categorias.
  * `font-bold (700)` para nomes de pratos, preços em destaque e número da mesa.

---

## 4. Padrões de Estados de Interface (Obrigatório em Todas as Telas)

1. **Carregando (Loading):**
   * Usar *skeletons* pulsantes (`animate-pulse bg-zinc-200 rounded-lg`) nas listas de itens e na fila de pedidos, evitando spinners genéricos que bloqueiam a percepção da estrutura.
2. **Erro (Error):**
   * Card com borda e fundo suave (`bg-rose-50 border border-rose-200 text-rose-800`), mensagem descritiva em português e botão explícito: `[Tentar novamente]`.
3. **Vazio (Empty State):**
   * Ilustração ou ícone minimalista, mensagem empática (ex: *"Sua comanda está vazia. Que tal um drink de entrada?"*) e chamada para ação.
4. **Sucesso (Success State):**
   * Feedback visual imediato (toast ou badge) e transição suave.

---

## 5. Diretrizes de Acessibilidade & Ergonomia

* **Área de Toque Mínima (Touch Target):** Botões e controles de quantidade com dimensão mínima de `44px x 44px` (`min-h-[44px] min-w-[44px]`) para evitar cliques acidentais no celular.
* **Formulários Acessíveis:** Todo `input` deve ter sua tag `<label>` vinculada via `htmlFor`/`id`. Nunca substituir rótulos apenas por `placeholder`.
* **Contraste de Cores:** Em conformidade com o padrão WCAG AA (mínimo de 4.5:1 para texto padrão e 3:1 para textos grandes e componentes gráficos).
* **Foco Visível:** Estados de `:focus-visible` com anéis de destaque (`ring-2 ring-amber-500 ring-offset-2`).
