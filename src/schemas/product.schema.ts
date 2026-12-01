import Joi from 'joi'

export const productSchema = Joi.object({
  _id: Joi.string().alphanum().length(16).required(),
  nome: Joi.string().required(),
  preco: Joi.number().integer().positive().required(),
  descricao: Joi.string().required(),
  quantidade: Joi.number().integer().min(0).required(),
})

export const productListSchema = Joi.object({
  quantidade: Joi.number().integer().min(0).required(),
  produtos: Joi.array().items(productSchema).required(),
})
