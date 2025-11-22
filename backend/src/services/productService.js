import productRepo from "../repo/productRepo.js";

class ProductService {
  async getAllProducts() {
    try {
      const products = await productRepo.getAllProducts();
      return products.map(product => ({
        productId: product.product_id,
        productName: product.product_name,
        price: parseFloat(product.price),
        category: product.category,
        isAvailable: product.is_available === 1 || product.is_available === true,
        createdAt: product.created_at
      }));
    } catch (error) {
      throw new Error(`Failed to fetch products: ${error.message}`);
    }
  }

  async getProductById(productId) {
    try {
      const product = await productRepo.getProductById(productId);
      if (!product) {
        throw new Error('Product not found');
      }

      return {
        productId: product.product_id,
        productName: product.product_name,
        price: parseFloat(product.price),
        category: product.category,
        isAvailable: product.is_available === 1 || product.is_available === true,
        createdAt: product.created_at
      };
    } catch (error) {
      throw new Error(`Failed to fetch product: ${error.message}`);
    }
  }

  async getProductsByCategory(category) {
    try {
      const products = await productRepo.getProductsByCategory(category);
      return products.map(product => ({
        productId: product.product_id,
        productName: product.product_name,
        price: parseFloat(product.price),
        category: product.category,
        isAvailable: product.is_available === 1 || product.is_available === true,
        createdAt: product.created_at
      }));
    } catch (error) {
      throw new Error(`Failed to fetch products by category: ${error.message}`);
    }
  }

  async getAvailableProducts() {
    try {
      const products = await productRepo.getAllProducts();
      return products
        .filter(product => product.is_available === 1 || product.is_available === true)
        .map(product => ({
          productId: product.product_id,
          productName: product.product_name,
          price: parseFloat(product.price),
          category: product.category,
          createdAt: product.created_at
        }));
    } catch (error) {
      throw new Error(`Failed to fetch available products: ${error.message}`);
    }
  }
}

export default new ProductService();