import { spec } from 'pactum'
import type { ApiResponse, CreatedResponse } from '@/interfaces/http.interface'
import type { ProductPayload } from '@/interfaces/product.interface'

export async function createProduct<T = CreatedResponse>(
  payload: ProductPayload,
  token: string | undefined,
  expectedStatus: number,
): Promise<ApiResponse<T>> {
  const request = spec().post('/produtos').withJson(payload)

  if (token) request.withHeaders('Authorization', token)

  return request.expectStatus(expectedStatus, `POST /produtos did not return status ${expectedStatus}`).toss()
}
