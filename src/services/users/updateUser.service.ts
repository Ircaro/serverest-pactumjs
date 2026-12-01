import { spec } from 'pactum'
import type { ApiResponse, MessageResponse } from '@/interfaces/http.interface'
import type { UserPayload } from '@/interfaces/user.interface'

export async function updateUser<T = MessageResponse>(
  id: string,
  payload: UserPayload,
  expectedStatus: number,
): Promise<ApiResponse<T>> {
  return spec()
    .put('/usuarios/{id}')
    .withPathParams('id', id)
    .withJson(payload)
    .expectStatus(expectedStatus, `PUT /usuarios/${id} did not return status ${expectedStatus}`)
    .toss()
}
