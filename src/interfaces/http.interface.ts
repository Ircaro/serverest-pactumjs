export interface ApiResponse<T> {
  statusCode: number
  headers: Record<string, string | string[] | undefined>
  json: T
  responseTime: number
}

export type ValidationError = Record<string, string>

export interface MessageResponse {
  message: string
}

export interface CreatedResponse extends MessageResponse {
  _id: string
}
