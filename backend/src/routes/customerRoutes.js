import express from 'express';
import userController from '../controllers/userController.js';
const router = express.Router();

router.get('/', userController.getAllCustomers);

router.get('/:customerId', userController.getCustomerById);

router.post('/', userController.createCustomer);

router.get('/:customerId/orders', userController.getCustomerOrderHistory);

router.put('/:customerId', userController.updateCustomer);

export default router;