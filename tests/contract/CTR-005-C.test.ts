import { faker } from '@faker-js/faker'
import Joi from 'joi'
import { buildProduct } from '@/builders/product.builder'
import { HttpStatus } from '@/constants/httpStatus'
import { seedCartId } from '@/data/carts.data'
import { ID_LENGTH } from '@/data/users.data'
import { cartListSchema, cartSchema } from '@/schemas/cart.schema'
import { createdSchema, messageSchema } from '@/schemas/common.schema'
import { cancelPurchase } from '@/services/carts/cancelPurchase.service'
import { createCart } from '@/services/carts/createCart.service'
import { getCartById } from '@/services/carts/getCartById.service'
import { getCarts } from '@/services/carts/getCarts.service'
import { createProduct } from '@/services/products/createProduct.service'
import { assertContract } from '@/utils/assertContract'
import { createSession } from '@/utils/session'

const insufficientStockSchema = Joi.object({
  message: Joi.string().required(),
  item: Joi.object({
    idProduto: Joi.string().alphanum().length(16).required(),
    quantidade: Joi.number().integer().required(),
    quantidadeEstoque: Joi.number().integer().min(0).required(),
    index: Joi.number().integer().min(0).required(),
  }).required(),
})

describe('Contrato de /carrinhos', () => {
  it('[CTR-005-C] - Validar o contrato da listagem de carrinhos (200)', async () => {
    assertContract(await getCarts(HttpStatus.OK), cartListSchema)
  })

  it('[CTR-005-C] - Validar o contrato da busca de carrinho por id (200) e do não encontrado (400)', async () => {
    assertContract(await getCartById(seedCartId, HttpStatus.OK), cartSchema)
    assertContract(await getCartById(faker.string.alphanumeric(ID_LENGTH), HttpStatus.BAD_REQUEST), messageSchema)
  })

  it('[CTR-005-C] - Validar o contrato do cadastro de carrinho (201), do estoque insuficiente (400) e do cancelamento (200)', async () => {
    const adminToken = await createSession('true')
    const { json: product } = await createProduct(buildProduct({ quantidade: 2 }), adminToken, HttpStatus.CREATED)
    const customerToken = await createSession('false')

    assertContract(
      await createCart(
        { produtos: [{ idProduto: product._id, quantidade: 3 }] },
        customerToken,
        HttpStatus.BAD_REQUEST,
      ),
      insufficientStockSchema,
    )
    assertContract(
      await createCart({ produtos: [{ idProduto: product._id, quantidade: 1 }] }, customerToken, HttpStatus.CREATED),
      createdSchema,
    )
    assertContract(await cancelPurchase(customerToken, HttpStatus.OK), messageSchema)
  })
})
