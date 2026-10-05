import { assert } from 'chai'
import type { Schema } from 'joi'

export function assertSchema(body: unknown, schema: Schema): void {
  const { error } = schema.validate(body, { abortEarly: false })
  assert.isUndefined(error, `Contract violation: ${error?.message}`)
}
