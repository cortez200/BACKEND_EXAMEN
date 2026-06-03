 const db = require('../config/db');
const axios = require('axios');

exports.getAllProducts = async (req, res, next) => {
    try {
        const [rows] = await db.query('SELECT * FROM products ORDER BY id DESC');
        res.status(200).json({ status: 'success', results: rows.length, data: rows });
    } catch (error) {
        next(error);
    }
};

exports.getProductById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);

        if (rows.length === 0) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado.' });
        }

        res.status(200).json({ status: 'success', data: rows[0] });
    } catch (error) {
        next(error);
    }
};


exports.createProduct = async (req, res, next) => {
    try {
        const { name, description, price, stock } = req.body;

        
        const randomProductId = Math.floor(Math.random() * 20) + 1;
        let imageUrl = 'https://via.placeholder.com/150'; 

        try {
            const response = await axios.get(`https://fakestoreapi.com/products/${randomProductId}`);
            if (response.data && response.data.image) {
                imageUrl = response.data.image;
            }
        } catch (apiError) {
            console.log('⚠️ No se pudo obtener imagen de la API externa, usando placeholder.', apiError.message);
        }

        const [result] = await db.query(
            'INSERT INTO products (name, description, price, stock, image_url) VALUES (?, ?, ?, ?, ?)',
            [name, description, price, stock, imageUrl]
        );

        res.status(201).json({
            status: 'success',
            message: 'Producto creado exitosamente.',
            data: { id: result.insertId, name, description, price, stock, image_url: imageUrl }
        });
    } catch (error) {
        next(error);
    }
};

exports.updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, description, price, stock } = req.body;

        const [exists] = await db.query('SELECT id FROM products WHERE id = ?', [id]);
        if (exists.length === 0) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado para actualizar.' });
        }

        await db.query(
            'UPDATE products SET name = ?, description = ?, price = ?, stock = ? WHERE id = ?',
            [name, description, price, stock, id]
        );

        res.status(200).json({
            status: 'success',
            message: 'Producto actualizado exitosamente.'
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;

        const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado para eliminar.' });
        }

        res.status(200).json({ status: 'success', message: 'Producto eliminado correctamente.' });
    } catch (error) {
        next(error);
    }
};
