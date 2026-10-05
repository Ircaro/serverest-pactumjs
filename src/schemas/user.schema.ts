import Joi from 'joi'

export const userSchema = Joi.object({
  _id: Joi.string().alphanum().length(16).required(),
  nome: Joi.string().required(),
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required(),
  password: Joi.string().required(),
  administrador: Joi.string().valid('true', 'false').required(),
})

export const userListSchema = Joi.object({
  quantidade: Joi.number().integer().min(0).required(),
  usuarios: Joi.array().items(userSchema).required(),
})
