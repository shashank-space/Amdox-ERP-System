import Joi from "joi";

export const projectSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(""),
  startDate: Joi.date(),
  endDate: Joi.date(),
  budget: Joi.number().min(0),
});