import { assert } from 'chai'
import { buildProduct } from '@/builders/product.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { cartMessages } from '@/data/carts.data'
import type { MessageResponse } from '@/interfaces/http.interface'
import { cancelPurchase } from '@/services/carts/cancelPurchase.service'
import { createCart } from '@/services/carts/createCart.service'
import { getCartById } from '@/services/carts/getCartById.service'
import { createProduct } from '@/services/products/createProduct.service'
import { getProductById } from '@/services/products/getProductById.service'
import { createSession, startSession } from '@/utils/session'

describe('Jornada de compra', () => {
  it('[E2E-002-E] - Validar que a compra cancelada devolve ao estoque os itens reservados no carrinho', async () => {
    const adminToken = await createSession('true')
    const { json: first } = await createProduct(buildProduct({ quantidade: 5 }), adminToken, HttpStatus.CREATED)
    const { json: second } = await createProduct(buildProduct({ quantidade: 8 }), adminToken, HttpStatus.CREATED)
    const customer = await startSession('false')
    const { json: createdCart } = await createCart(
      {
        produtos: [
          { idProduto: first._id, quantidade: 5 },
          { idProduto: second._id, quantidade: 2 },
        ],
      },
      customer.token,
      HttpStatus.CREATED,
    )
    const { json: firstReserved } = await getProductById(first._id, HttpStatus.OK)
    assert.equal(firstReserved.quantidade, 0)

    const { json } = await cancelPurchase(customer.token, HttpStatus.OK)

    assert.deepEqual(json, { message: cartMessages.canceled })
    const { json: firstRestored } = await getProductById(first._id, HttpStatus.OK)
    const { json: secondRestored } = await getProductById(second._id, HttpStatus.OK)
    assert.equal(firstRestored.quantidade, 5)
    assert.equal(secondRestored.quantidade, 8)
    const { json: search } = await getCartById<MessageResponse>(createdCart._id, HttpStatus.BAD_REQUEST)
    assert.deepEqual(search, { message: cartMessages.notFound })
  })
})
