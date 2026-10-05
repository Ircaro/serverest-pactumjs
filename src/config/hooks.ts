import { request } from 'pactum'
import { env } from '@/config/env'

export const mochaHooks = {
  beforeAll() {
    request.setBaseUrl(env.baseUrl)
    request.setDefaultTimeout(env.requestTimeout)
    request.setDefaultHeaders('Accept', 'application/json')
  },
}
