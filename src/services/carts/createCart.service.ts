import { spec } from 'pactum'
import type { CartPayload } from '@/interfaces/cart.interface'
import type { ApiResponse, CreatedResponse } from '@/interfaces/http.interface'

export async function createCart<T = CreatedResponse>(
  payload: CartPayload,
  token: string,
  expectedStatus: number,
): Promise<ApiResponse<T>> {
  return spec()
    .post('/carrinhos')
    .withHeaders('Authorization', token)
    .withJson(payload)
    .expectStatus(expectedStatus, `POST /carrinhos did not return status ${expectedStatus}`)
    .toss()
}
