import { assert } from 'chai'
import { buildProduct } from '@/builders/product.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { cartMessages } from '@/data/carts.data'
import { userMessages } from '@/data/users.data'
import type { MessageResponse } from '@/interfaces/http.interface'
import { createCart } from '@/services/carts/createCart.service'
import { finishPurchase } from '@/services/carts/finishPurchase.service'
import { createProduct } from '@/services/products/createProduct.service'
import { deleteUser } from '@/services/users/deleteUser.service'
import { createSession, startSession } from '@/utils/session'

describe('Jornada de compra', () => {
  it('[E2E-003-E] - Validar que o cliente com carrinho aberto só pode ter a conta excluída depois de concluir a compra', async () => {
    const adminToken = await createSession('true')
    const { json: product } = await createProduct(buildProduct({ quantidade: 3 }), adminToken, HttpStatus.CREATED)
    const customer = await startSession('false')
    const { json: createdCart } = await createCart(
      { produtos: [{ idProduto: product._id, quantidade: 1 }] },
      customer.token,
      HttpStatus.CREATED,
    )

    const { json: blocked } = await deleteUser<MessageResponse & { idCarrinho: string }>(
      customer.userId,
      HttpStatus.BAD_REQUEST,
    )
    assert.deepEqual(blocked, { message: userMessages.hasCart, idCarrinho: createdCart._id })
    const { json: secondCart } = await createCart<MessageResponse>(
      { produtos: [{ idProduto: product._id, quantidade: 1 }] },
      customer.token,
      HttpStatus.BAD_REQUEST,
    )
    assert.deepEqual(secondCart, { message: cartMessages.onlyOneCart })

    await finishPurchase(customer.token, HttpStatus.OK)

    const { json: deleted } = await deleteUser(customer.userId, HttpStatus.OK)
    assert.deepEqual(deleted, { message: userMessages.deleted })
  })
})
