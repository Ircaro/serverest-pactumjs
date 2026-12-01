import { spec } from 'pactum'
import type { ApiResponse, CreatedResponse } from '@/interfaces/http.interface'
import type { UserPayload } from '@/interfaces/user.interface'

export async function createUser<T = CreatedResponse>(
  payload: Partial<UserPayload>,
  expectedStatus: number,
): Promise<ApiResponse<T>> {
  return spec()
    .post('/usuarios')
    .withJson(payload)
    .expectStatus(expectedStatus, `POST /usuarios did not return status ${expectedStatus}`)
    .toss()
}
