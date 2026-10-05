export interface User {
  _id: string
  nome: string
  email: string
  password: string
  administrador: 'true' | 'false'
}

export interface UserList {
  quantidade: number
  usuarios: User[]
}

export type UserFilter = Partial<Record<keyof User, string>> | Record<string, string>
