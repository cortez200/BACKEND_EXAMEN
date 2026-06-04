
const productosSimulados = [
    { id: 1, name: "Mochila de Viaje", price: 45.99, description: "Mochila impermeable de alta resistencia" }
];

const pool = {
    async query(sql, params) {
        // Si el backend intenta hacer un SELECT (Listar productos)
        if (sql.trim().toUpperCase().startsWith('SELECT')) {
            return [productosSimulados];
        }
        // Si el backend intenta hacer un INSERT (Crear producto)
        if (sql.trim().toUpperCase().startsWith('INSERT')) {
            const nuevoProducto = {
                id: productosSimulados.length + 1,
                name: params[0] || "Producto Nuevo",
                price: params[1] || 0,
                description: params[2] || ""
            };
            productosSimulados.push(nuevoProducto);
            return [{ insertId: nuevoProducto.id }];
        }
        return [[]];
    }
};

module.exports = pool;