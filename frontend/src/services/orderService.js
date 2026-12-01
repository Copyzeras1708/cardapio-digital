import { supabase } from './supabaseClient'
import { getTableByNumber } from './tableService'

/**
 * Cria um novo pedido com seus respectivos itens, vinculando mesa_id e valor_total.
 */
export async function createOrder({ mesa, itens = [], chamouGarcom = false }) {
  const mesaNumero = Number(mesa)
  if (Number.isNaN(mesaNumero) || mesaNumero <= 0) {
    throw new Error('Número da mesa inválido.')
  }

  const valorTotal = itens.reduce(
    (acc, item) => acc + Number(item.preco) * item.quantidade,
    0
  )

  let mesaId = null
  try {
    const mesaRegistro = await getTableByNumber(mesaNumero)
    mesaId = mesaRegistro?.id ?? null
  } catch {
    mesaId = null
  }

  const { data: authData } = await supabase.auth.getUser()
  const userId = authData?.user?.id ?? null

  const { data: pedido, error: erroPedido } = await supabase
    .from('orders')
    .insert([
      {
        mesa: mesaNumero,
        mesa_id: mesaId,
        user_id: userId,
        valor_total: Number(valorTotal.toFixed(2)),
        status: 'pendente',
        chamou_garcom: chamouGarcom,
      },
    ])
    .select()
    .single()

  if (erroPedido) throw erroPedido

  if (itens.length > 0) {
    const linhasItens = itens.map((item) => ({
      order_id: pedido.id,
      menu_item_id: item.id,
      quantidade: item.quantidade,
      preco_unitario: Number(item.preco),
    }))

    const { error: erroItens } = await supabase
      .from('order_items')
      .insert(linhasItens)

    if (erroItens) throw erroItens
  }

  return pedido
}

/**
 * Registra um chamado de garçom para a mesa informada.
 */
export async function callWaiter(mesa) {
  return createOrder({ mesa, itens: [], chamouGarcom: true })
}

/**
 * Busca a fila ativa de pedidos para a equipe (status = 'pendente', mais antigos no topo).
 */
export async function getPendingOrders() {
  const { data, error } = await supabase
    .from('orders')
    .select(
      `
      id,
      mesa,
      status,
      chamou_garcom,
      created_at,
      updated_at,
      order_items (
        id,
        quantidade,
        preco_unitario,
        menu_items (
          id,
          nome,
          categoria
        )
      )
    `
    )
    .eq('status', 'pendente')
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}

/**
 * Atualiza o status de um pedido (ex: para 'atendido' ou 'cancelado').
 */
export async function updateOrderStatus(orderId, status) {
  const { data, error } = await supabase
    .from('orders')
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq('id', orderId)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Ajusta a quantidade de um item no pedido.
 */
export async function updateOrderItemQuantity(orderItemId, quantidade) {
  const { data, error } = await supabase
    .from('order_items')
    .update({ quantidade })
    .eq('id', orderItemId)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Remove um item do pedido.
 */
export async function deleteOrderItem(orderItemId) {
  const { error } = await supabase
    .from('order_items')
    .delete()
    .eq('id', orderItemId)

  if (error) throw error
}
