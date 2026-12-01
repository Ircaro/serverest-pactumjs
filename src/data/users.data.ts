import { faker } from '@faker-js/faker'

export const seedUser = {
  _id: '0uxuPY0cbmQhpEz1',
  nome: 'Fulano da Silva',
  email: 'fulano@qa.com',
  administrador: 'true',
} as const

export const userMessages = {
  created: 'Cadastro realizado com sucesso',
  updated: 'Registro alterado com sucesso',
  deleted: 'Registro excluído com sucesso',
  nothingDeleted: 'Nenhum registro excluído',
  duplicatedEmail: 'Este email já está sendo usado',
  hasCart: 'Não é permitido excluir usuário com carrinho cadastrado',
  required: (field: string) => `${field} é obrigatório`,
  blank: (field: string) => `${field} não pode ficar em branco`,
  notFound: 'Usuário não encontrado',
  invalidId: 'id deve ter exatamente 16 caracteres alfanuméricos',
  invalidAdmin: "administrador deve ser 'true' ou 'false'",
  invalidEmail: 'email deve ser um email válido',
  paramNotAllowed: (param: string) => `${param} não é permitido`,
}

export const ID_LENGTH = 16

export const invalidFormatIds = [
  { scenario: 'com 15 caracteres, um abaixo do limite', id: faker.string.alphanumeric(ID_LENGTH - 1) },
  { scenario: 'com 17 caracteres, um acima do limite', id: faker.string.alphanumeric(ID_LENGTH + 1) },
  { scenario: 'com 16 caracteres e um caractere especial', id: `${faker.string.alphanumeric(ID_LENGTH - 1)}-` },
]

export const invalidAdminValues = [
  { scenario: 'texto livre', value: 'abc' },
  { scenario: 'booleano em maiúsculas', value: 'TRUE' },
  { scenario: 'numérico', value: '1' },
]
