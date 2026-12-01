import { assert } from 'chai'
import type { Schema } from 'joi'
import type { ApiResponse } from '@/interfaces/http.interface'
import { assertSchema } from '@/utils/assertSchema'

export function assertContract(response: ApiResponse<unknown>, schema: Schema): void {
  assert.match(String(response.headers['content-type']), /^application\/json/)
  assertSchema(response.json, schema)
}
