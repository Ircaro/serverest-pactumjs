import { spec } from 'pactum'
import type { ApiResponse } from '@/interfaces/http.interface'
import type { ProductList } from '@/interfaces/product.interface'

export async function getProducts<T = ProductList>(expectedStatus: number): Promise<ApiResponse<T>> {
  return spec()
    .get('/produtos')
    .expectStatus(expectedStatus, `GET /produtos did not return status ${expectedStatus}`)
    .toss()
}
