export const seedCredentials = {
  email: 'fulano@qa.com',
  password: 'teste',
} as const

export const loginMessages = {
  success: 'Login realizado com sucesso',
  invalidCredentials: 'Email e/ou senha inválidos',
  required: (field: string) => `${field} é obrigatório`,
}
