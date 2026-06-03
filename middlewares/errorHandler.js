 const errorHandler = (err, req, res, next) => {
    console.error('❌ Error capturado:', err.stack);

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Ocurrió un error interno en el servidor.';

    res.status(statusCode).json({
        status: 'error',
        statusCode,
        message
    });
};

module.exports = errorHandler;
