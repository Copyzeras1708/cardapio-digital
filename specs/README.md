# Especificações Técnicas (SDD) — Cardápio Digital

Este diretório contém todas as especificações formais de engenharia de software elaboradas sob a metodologia **Spec-Driven Development (SDD)**. Cada especificação serve como o contrato canônico antes da codificação de cada funcionalidade.

---

## Índice das Especificações

| Spec | Módulo / Funcionalidade | Responsável / Aula | Status |
| :--- | :--- | :--- | :--- |
| [SPEC-01: Autenticação e Perfis](./01-auth-perfis.spec.md) | Supabase Auth, tabela `profiles`, trigger de cadastro, `AuthContext` e RLS | Aula 1 [SEG] | `Aprovada para Dev` |
| [SPEC-02: CRUD do Cardápio](./02-cardapio-crud.spec.md) | Catálogo de pratos/bebidas, CRUD do Admin, visualização pública na mesa | Aula 1 [SEG] | `Aprovada para Dev` |
| [SPEC-03: Pedidos, Fila e Chamados](./03-pedidos-fluxo.spec.md) | Envio de pedidos pelo cliente, fila de pedidos com tempo de espera, ajuste de quantidade e chamado | Aula 2 [QUA] | `Aprovada para Dev` |
| [SPEC-04: Rotas e Componentes Front-end](./04-frontend-rotas-componentes.spec.md) | React Router, Layouts, `RotaPrivada`, `RotaAdmin`, estados de UI | Aula 1 & 2 | `Aprovada para Dev` |
| [SPEC-05: Schema SQL e Políticas RLS](./05-banco-rls-schema.spec.md) | Código DDL PostgreSQL, funções security definer, triggers e RLS | Aula 1 [SEG] | `Aprovada para Dev` |

---

## Ordem de Implementação Recomendada

```mermaid
flowchart TD
    S05["SPEC-05: Executar Schema SQL & RLS no Supabase"] --> S01["SPEC-01: Configurar AuthContext & Login"]
    S01 --> S04["SPEC-04: Estruturar Rotas & Layout Base"]
    S04 --> S02["SPEC-02: Implementar CRUD do Cardápio & Cardápio Público"]
    S02 --> S03["SPEC-03: Implementar Carrinho, Pedidos e Fila em Tempo Real"]
```

---

## Regras de Ouro do SDD para a Turma:
1. **Consulte a Spec antes do código:** Se tiver dúvida sobre nome de campo, tipo ou regra de negócio, a resposta está na respectiva spec.
2. **Não altere contratos sem atualizar a Spec:** Se for necessário alterar um tipo ou rota, atualize a spec primeiro.
3. **Valide pelos Critérios de Aceitação:** Cada spec possui um checklist manual para garantir que a funcionalidade foi finalizada com sucesso.
