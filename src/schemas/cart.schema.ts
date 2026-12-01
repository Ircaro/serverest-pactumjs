import Joi from 'joi'

export const cartItemSchema = Joi.object({
  idProduto: Joi.string().alphanum().length(16).required(),
  quantidade: Joi.number().integer().positive().required(),
  precoUnitario: Joi.number().integer().positive().required(),
})

export const cartSchema = Joi.object({
  _id: Joi.string().alphanum().length(16).required(),
  idUsuario: Joi.string().alphanum().length(16).required(),
  produtos: Joi.array().items(cartItemSchema).min(1).required(),
  precoTotal: Joi.number().integer().positive().required(),
  quantidadeTotal: Joi.number().integer().positive().required(),
})

export const cartListSchema = Joi.object({
  quantidade: Joi.number().integer().min(0).required(),
  carrinhos: Joi.array().items(cartSchema).required(),
})
