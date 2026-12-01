import { spec } from 'pactum'
import type { CartList } from '@/interfaces/cart.interface'
import type { ApiResponse } from '@/interfaces/http.interface'

export async function getCarts<T = CartList>(expectedStatus: number): Promise<ApiResponse<T>> {
  return spec()
    .get('/carrinhos')
    .expectStatus(expectedStatus, `GET /carrinhos did not return status ${expectedStatus}`)
    .toss()
}
