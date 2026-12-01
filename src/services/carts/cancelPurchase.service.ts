import { spec } from 'pactum'
import type { ApiResponse, MessageResponse } from '@/interfaces/http.interface'

export async function cancelPurchase<T = MessageResponse>(
  token: string,
  expectedStatus: number,
): Promise<ApiResponse<T>> {
  return spec()
    .delete('/carrinhos/cancelar-compra')
    .withHeaders('Authorization', token)
    .expectStatus(expectedStatus, `DELETE /carrinhos/cancelar-compra did not return status ${expectedStatus}`)
    .toss()
}
