export interface ApiResponse<T> {
  statusCode: number
  headers: Record<string, string | string[] | undefined>
  json: T
  responseTime: number
}

export type ValidationError = Record<string, string>
