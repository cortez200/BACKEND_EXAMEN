 const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const productRoutes = require('./routes/product.routes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors()); 
app.use(express.json()); 
app.use(logger); 

app.get('/', (req, res) => {
    res.send('🚀 Ecommerce API funcionando correctamente');
});

app.use('/api/products', productRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
