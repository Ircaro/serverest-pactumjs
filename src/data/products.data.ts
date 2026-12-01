export const productMessages = {
  created: 'Cadastro realizado com sucesso',
  duplicatedName: 'Já existe produto com esse nome',
  notFound: 'Produto não encontrado',
  invalidToken: 'Token de acesso ausente, inválido, expirado ou usuário do token não existe mais',
  adminOnly: 'Rota exclusiva para administradores',
}

export const invalidTokens = [
  { scenario: 'ausente', token: undefined },
  { scenario: 'com assinatura inválida', token: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6InFhQHFhLmNvbSJ9.assinatura' },
  { scenario: 'sem o prefixo Bearer', token: 'token-qualquer' },
]

export const invalidProductFields = [
  {
    scenario: 'preço zero, no limite inferior',
    field: 'preco',
    value: 0,
    message: 'preco deve ser um número positivo',
  },
  { scenario: 'preço negativo', field: 'preco', value: -1, message: 'preco deve ser um número positivo' },
  {
    scenario: 'quantidade -1, um abaixo do limite',
    field: 'quantidade',
    value: -1,
    message: 'quantidade deve ser maior ou igual a 0',
  },
  { scenario: 'descrição em branco', field: 'descricao', value: '', message: 'descricao não pode ficar em branco' },
]
