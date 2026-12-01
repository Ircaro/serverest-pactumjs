import { spec } from 'pactum'
import type { ApiResponse } from '@/interfaces/http.interface'
import type { Product } from '@/interfaces/product.interface'

export async function getProductById<T = Product>(id: string, expectedStatus: number): Promise<ApiResponse<T>> {
  return spec()
    .get('/produtos/{id}')
    .withPathParams('id', id)
    .expectStatus(expectedStatus, `GET /produtos/${id} did not return status ${expectedStatus}`)
    .toss()
}
