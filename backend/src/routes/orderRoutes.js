import express from 'express';
import orderController from '../controllers/orderController.js';
const router = express.Router();


router.post('/', orderController.createOrder);
router.get('/', orderController.getAllOrders);
router.get('/:orderId', orderController.getOrder);
router.patch('/:orderId/status', orderController.updateOrderStatus);
// router.get('/status', orderController.getOrdersByStatus);

export default router;