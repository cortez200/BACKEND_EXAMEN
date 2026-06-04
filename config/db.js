const filasSimuladas = [
    { id: 1, name: "Mochila Ergonómica Pro", price: 49.99, description: "Mochila impermeable con puerto USB", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500", imagen: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
    { id: 2, name: "Mochila Ejecutiva Premium", price: 79.99, description: "Cuero sintético para laptops de 15.6", image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=500", imagen: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=500" },
    { id: 3, name: "Mochila Urbana Minimalista", price: 35.50, description: "Diseño ligero para el día a día", image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=500", imagen: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=500" }
];

const pool = {
    async query(sql, params) {
        const sqlUpper = sql.trim().toUpperCase();


        if (sqlUpper.startsWith('SELECT')) {
            return [filasSimuladas];
        }

        if (sqlUpper.startsWith('INSERT')) {
            const nombreProducto = params[0] || "Producto";
            
            let fotoFinal = params.find(p => typeof p === 'string' && (p.startsWith('http') || p.includes('data:image')));


            if (!fotoFinal) {

                const palabraClave = encodeURIComponent(nombreProducto.toLowerCase().trim().replace(/\s+/g, ','));
                fotoFinal = `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80&sig=${Math.floor(Math.random() * 1000)}&txt=${palabraClave}`;
                

                fotoFinal = `https://loremflickr.com/500/500/${palabraClave}?lock=${filasSimuladas.length}`;
            }

            const nuevoItem = {
                id: filasSimuladas.length + 1,
                name: nombreProducto,
                nombre: nombreProducto,
                price: parseFloat(params[1]) || 0,
                precio: parseFloat(params[1]) || 0,
                description: params[2] || "",
                descripcion: params[2] || "",
                image: fotoFinal,
                imagen: fotoFinal,
                url_imagen: fotoFinal,
                url: fotoFinal
            };
            
            filasSimuladas.push(nuevoItem);
            return [{ insertId: nuevoItem.id, affectedRows: 1 }];
        }
        
        return [[]];
    }
};

module.exports = pool;