import express from 'express';
import reportController from '../controllers/reportController.js';
const router = express.Router();


router.get('/sales', reportController.getSalesReport);

router.get('/sales/daily', reportController.getDailySalesReport);

router.get('/orders/history', reportController.getOrderHistory);

router.get('/products/performance', reportController.getProductPerformanceReport);

router.get('/products/top-selling', reportController.getTopSellingProducts);

export default router;