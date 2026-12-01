import { spec } from 'pactum'
import type { ApiResponse } from '@/interfaces/http.interface'
import type { LoginPayload, LoginResponse } from '@/interfaces/login.interface'

export async function login<T = LoginResponse>(
  payload: Partial<LoginPayload>,
  expectedStatus: number,
): Promise<ApiResponse<T>> {
  return spec()
    .post('/login')
    .withJson(payload)
    .expectStatus(expectedStatus, `POST /login did not return status ${expectedStatus}`)
    .toss()
}
