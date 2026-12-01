import Joi from 'joi'

export const createdSchema = Joi.object({
  message: Joi.string().required(),
  _id: Joi.string().alphanum().length(16).required(),
})
