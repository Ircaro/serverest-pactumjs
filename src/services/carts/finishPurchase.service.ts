import { spec } from 'pactum'
import type { ApiResponse, MessageResponse } from '@/interfaces/http.interface'

export async function finishPurchase<T = MessageResponse>(
  token: string,
  expectedStatus: number,
): Promise<ApiResponse<T>> {
  return spec()
    .delete('/carrinhos/concluir-compra')
    .withHeaders('Authorization', token)
    .expectStatus(expectedStatus, `DELETE /carrinhos/concluir-compra did not return status ${expectedStatus}`)
    .toss()
}
