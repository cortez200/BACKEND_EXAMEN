 const productSchema = require('../schemas/product.schema');

const validateProduct = (req, res, next) => {
    const { error } = productSchema.validate(req.body, { abortEarly: false });
    
    if (error) {
        const errorMessages = error.details.map(detail => detail.message);
        return res.status(400).json({ 
            status: 'error',
            errors: errorMessages 
        });
    }
    
    // Si todo está bien, pasamos al controlador
    next();
};

module.exports = validateProduct;
