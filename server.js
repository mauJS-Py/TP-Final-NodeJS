import express from 'express';
import connectToMongoDB from './database_config.js';
import product_router from './routes/product.route.js';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config()

const app = express()

app.use(cors())

app.use(express.json())

connectToMongoDB()

app.use('/api/products', product_router)


app.listen(8080, () => {
    /*console.log("Servidor escuchándose en el puerto " + 8080)*/
})
