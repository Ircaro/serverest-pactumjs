import { assert } from 'chai'
import { buildProduct } from '@/builders/product.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { cartMessages } from '@/data/carts.data'
import type { MessageResponse } from '@/interfaces/http.interface'
import { createCart } from '@/services/carts/createCart.service'
import { finishPurchase } from '@/services/carts/finishPurchase.service'
import { getCartById } from '@/services/carts/getCartById.service'
import { createProduct } from '@/services/products/createProduct.service'
import { getProductById } from '@/services/products/getProductById.service'
import { createSession, startSession } from '@/utils/session'

describe('Jornada de compra', () => {
  it('[E2E-001-E] - Validar que a compra concluída baixa o estoque, calcula o total e encerra o carrinho', async () => {
    const adminToken = await createSession('true')
    const product = buildProduct({ preco: 150, quantidade: 10 })
    const { json: createdProduct } = await createProduct(product, adminToken, HttpStatus.CREATED)
    const customer = await startSession('false')

    const { json: createdCart } = await createCart(
      { produtos: [{ idProduto: createdProduct._id, quantidade: 3 }] },
      customer.token,
      HttpStatus.CREATED,
    )

    const { json: cart } = await getCartById(createdCart._id, HttpStatus.OK)
    assert.equal(cart.idUsuario, customer.userId)
    assert.equal(cart.precoTotal, 450)
    assert.equal(cart.quantidadeTotal, 3)
    assert.deepEqual(cart.produtos, [{ idProduto: createdProduct._id, quantidade: 3, precoUnitario: 150 }])
    const { json: reserved } = await getProductById(createdProduct._id, HttpStatus.OK)
    assert.equal(reserved.quantidade, 7)

    const { json: finished } = await finishPurchase(customer.token, HttpStatus.OK)

    assert.deepEqual(finished, { message: cartMessages.finished })
    const { json: search } = await getCartById<MessageResponse>(createdCart._id, HttpStatus.BAD_REQUEST)
    assert.deepEqual(search, { message: cartMessages.notFound })
    const { json: sold } = await getProductById(createdProduct._id, HttpStatus.OK)
    assert.equal(sold.quantidade, 7)
  })
})
