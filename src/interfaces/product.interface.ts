export interface Product {
  _id: string
  nome: string
  preco: number
  descricao: string
  quantidade: number
}

export type ProductPayload = Omit<Product, '_id'>

export interface ProductList {
  quantidade: number
  produtos: Product[]
}
