 const Joi = require('joi');

const productSchema = Joi.object({
    name: Joi.string().min(3).max(255).required().messages({
        'string.empty': 'El nombre del producto no puede estar vacío.',
        'string.min': 'El nombre debe tener al menos 3 caracteres.',
        'any.required': 'El nombre es un campo obligatorio.'
    }),
    description: Joi.string().allow('', null).max(1000),
    price: Joi.number().positive().required().messages({
        'number.base': 'El precio debe ser un número.',
        'number.positive': 'El precio debe ser mayor a 0.',
        'any.required': 'El precio es un campo obligatorio.'
    }),
    stock: Joi.number().integer().min(0).required().messages({
        'number.base': 'El stock debe ser un número entero.',
        'number.min': 'El stock no puede ser menor a 0.',
        'any.required': 'El stock es un campo obligatorio.'
    })
});

module.exports = productSchema;
