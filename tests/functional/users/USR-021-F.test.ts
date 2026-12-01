import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { seedUser, userMessages } from '@/data/users.data'
import { deleteUser } from '@/services/users/deleteUser.service'
import { getUserById } from '@/services/users/getUserById.service'

interface DeleteBlocked {
  message: string
  idCarrinho: string
}

describe('DELETE /usuarios/{_id}', () => {
  it('[USR-021-F] - Validar que um usuário com carrinho cadastrado não pode ser excluído', async () => {
    const { json } = await deleteUser<DeleteBlocked>(seedUser._id, HttpStatus.BAD_REQUEST)

    assert.equal(json.message, userMessages.hasCart)
    assert.match(json.idCarrinho, /^[a-zA-Z0-9]{16}$/)
    await getUserById(seedUser._id, HttpStatus.OK)
  })
})
