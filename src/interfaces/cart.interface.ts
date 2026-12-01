export interface CartItemPayload {
  idProduto: string
  quantidade: number
}

export interface CartPayload {
  produtos: CartItemPayload[]
}

export interface CartItem extends CartItemPayload {
  precoUnitario: number
}

export interface Cart {
  _id: string
  idUsuario: string
  produtos: CartItem[]
  precoTotal: number
  quantidadeTotal: number
}

export interface CartList {
  quantidade: number
  carrinhos: Cart[]
}
