import express from 'express';
import productController from '../controllers/productController.js';

const router = express.Router();

router.get('/', productController.getAllProducts);

router.get('/available', productController.getAvailableProducts);

router.get('/:productId', productController.getProductById);

router.get('/category/:category', productController.getProductsByCategory);

// router.get('/categories/all', productController.getProductCategories);

router.post('/', productController.createProduct);

router.put('/:productId', productController.updateProduct);

// router.patch('/:productId/price', productController.updateProductPrice);

// router.patch('/:productId/availability', productController.updateProductAvailability);

router.delete('/:productId', productController.deleteProduct);

router.get('/search/:searchTerm', productController.searchProducts);

export default router;