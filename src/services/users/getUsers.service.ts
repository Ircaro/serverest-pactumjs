import { spec } from 'pactum'
import type { ApiResponse } from '@/interfaces/http.interface'
import type { UserFilter, UserList } from '@/interfaces/user.interface'

export async function getUsers<T = UserList>(filter: UserFilter, expectedStatus: number): Promise<ApiResponse<T>> {
  const request = spec().get('/usuarios')

  if (Object.keys(filter).length > 0) request.withQueryParams(filter)

  return request.expectStatus(expectedStatus, `GET /usuarios did not return status ${expectedStatus}`).toss()
}
