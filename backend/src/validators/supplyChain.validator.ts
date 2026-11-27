import Joi from "joi";

export const employeeSchema = Joi.object({
  employeeCode: Joi.string().required(),

  firstName: Joi.string()
    .trim()
    .required(),

  lastName: Joi.string()
    .trim()
    .required(),

  email: Joi.string()
    .email()
    .lowercase()
    .required(),

  phone: Joi.string().allow(""),

  department: Joi.string().allow(""),

  designation: Joi.string().allow(""),

  joiningDate: Joi.date().required(),

  basicSalary: Joi.number().min(0),

  status: Joi.string().valid(
    "ACTIVE",
    "INACTIVE",
    "TERMINATED"
  ),
});