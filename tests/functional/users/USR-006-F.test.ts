import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { invalidAdminValues, userMessages } from '@/data/users.data'
import type { ValidationError } from '@/interfaces/http.interface'
import { getUsers } from '@/services/users/getUsers.service'

describe('GET /usuarios', () => {
  for (const { scenario, value } of invalidAdminValues) {
    it(`[USR-006-F] - Validar que o filtro administrador rejeita "${value}" (${scenario})`, async () => {
      const { json } = await getUsers<ValidationError>({ administrador: value }, HttpStatus.BAD_REQUEST)

      assert.deepEqual(json, { administrador: userMessages.invalidAdmin })
    })
  }
})
