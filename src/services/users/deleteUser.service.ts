import { spec } from 'pactum'
import type { ApiResponse, MessageResponse } from '@/interfaces/http.interface'

export async function deleteUser<T = MessageResponse>(id: string, expectedStatus: number): Promise<ApiResponse<T>> {
  return spec()
    .delete('/usuarios/{id}')
    .withPathParams('id', id)
    .expectStatus(expectedStatus, `DELETE /usuarios/${id} did not return status ${expectedStatus}`)
    .toss()
}
