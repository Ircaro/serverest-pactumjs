import { spec } from 'pactum'
import type { ApiResponse } from '@/interfaces/http.interface'
import type { User } from '@/interfaces/user.interface'

export async function getUserById<T = User>(id: string, expectedStatus: number): Promise<ApiResponse<T>> {
  return spec()
    .get('/usuarios/{id}')
    .withPathParams('id', id)
    .expectStatus(expectedStatus, `GET /usuarios/${id} did not return status ${expectedStatus}`)
    .toss()
}
