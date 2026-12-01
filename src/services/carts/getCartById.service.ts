import { spec } from 'pactum'
import type { Cart } from '@/interfaces/cart.interface'
import type { ApiResponse } from '@/interfaces/http.interface'

export async function getCartById<T = Cart>(id: string, expectedStatus: number): Promise<ApiResponse<T>> {
  return spec()
    .get('/carrinhos/{id}')
    .withPathParams('id', id)
    .expectStatus(expectedStatus, `GET /carrinhos/${id} did not return status ${expectedStatus}`)
    .toss()
}
