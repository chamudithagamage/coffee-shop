import express from 'express';
import dotenv from 'dotenv';
import {setupDatabase, createConnection} from './src/config/db.js';
import cors from 'cors'
import orderRoute from './src/routes/orderRoutes.js';
import productRoutes from './src/routes/productRoutes.js';
import customerRoutes from './src/routes/customerRoutes.js';
import reportRoutes from './src/routes/reportRoutes.js'

dotenv.config();
const PORT = process.env.PORT || 3000;

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
}
));
app.use(express.json());


app.use('/api/orders',orderRoute);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/reports', reportRoutes);

setupDatabase().then(()=>{
    app.listen(PORT, () => {
    console.log(`Successfully connected. Server is live on ${PORT}`)
})
})
