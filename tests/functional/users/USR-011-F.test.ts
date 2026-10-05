import { assert } from 'chai'
import { HttpStatus } from '@/constants/httpStatus'
import { invalidFormatIds, userMessages } from '@/data/users.data'
import type { ValidationError } from '@/interfaces/http.interface'
import { getUserById } from '@/services/users/getUserById.service'

describe('GET /usuarios/{_id}', () => {
  for (const { scenario, id } of invalidFormatIds) {
    it(`[USR-011-F] - Validar que um id ${scenario} é rejeitado`, async () => {
      const { json } = await getUserById<ValidationError>(id, HttpStatus.BAD_REQUEST)

      assert.deepEqual(json, { id: userMessages.invalidId })
    })
  }
})
