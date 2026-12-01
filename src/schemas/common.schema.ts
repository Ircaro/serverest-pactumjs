import Joi from 'joi'

export const createdSchema = Joi.object({
  message: Joi.string().required(),
  _id: Joi.string().alphanum().length(16).required(),
})

export const messageSchema = Joi.object({
  message: Joi.string().required(),
})

export const validationErrorSchema = Joi.object().pattern(Joi.string(), Joi.string()).min(1)
