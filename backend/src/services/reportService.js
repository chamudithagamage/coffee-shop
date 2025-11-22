import orderRepo from '../repo/orderRepo.js';
import productRepo from '../repo/productRepo.js';
// import customerRepo from '../repositories/customerRepo.js';

class ReportService {
  async getDailySalesReport(date = new Date().toISOString().split('T')[0]) {
    try {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);

      return await this.getSalesReport(startDate.toISOString(), endDate.toISOString());
    } catch (error) {
      throw new Error(`Failed to generate daily sales report: ${error.message}`);
    }
  }

  async getOrderHistory(filters = {}) {
    try {
      let orders = await orderRepo.getAllOrders();

      // Apply filters
      if (filters.status) {
        orders = orders.filter(order => order.status === filters.status);
      }

      if (filters.customerId) {
        orders = orders.filter(order => order.customer_id === parseInt(filters.customerId));
      }

      if (filters.startDate) {
        const startDate = new Date(filters.startDate);
        orders = orders.filter(order => new Date(order.order_date) >= startDate);
      }

      if (filters.endDate) {
        const endDate = new Date(filters.endDate);
        endDate.setDate(endDate.getDate() + 1); // Include the entire end date
        orders = orders.filter(order => new Date(order.order_date) < endDate);
      }

      // Sort by most recent first
      orders.sort((a, b) => new Date(b.order_date) - new Date(a.order_date));


      return {
        orders: ordersWithDetails,
        totalCount: ordersWithDetails.length,
        filters
      };
    } catch (error) {
      throw new Error(`Failed to fetch order history: ${error.message}`);
    }
  }


  async createProduct(productData) {
    try {

        if (!productData.productName || !productData.price) {
            throw new Error('Product name and price are required');
        }

        if (productData.price < 0) {
            throw new Error('Price cannot be negative');
        }

        const productId = await productRepo.createProduct(productData);
        return this.getProductById(productId);
    } catch (error) {
        throw new Error(`Failed to create product: ${error.message}`);
    }
}

async updateProduct(productId, productData) {
    try {
        // Validate required fields
        if (!productData.productName || !productData.price) {
            throw new Error('Product name and price are required');
        }

        if (productData.price < 0) {
            throw new Error('Price cannot be negative');
        }

        const updated = await productRepo.updateProduct(productId, productData);
        if (!updated) {
            throw new Error('Product not found');
        }

        return this.getProductById(productId);
    } catch (error) {
        throw new Error(`Failed to update product: ${error.message}`);
    }
}

async updateProductPrice(productId, newPrice) {
    try {
        if (newPrice < 0) {
            throw new Error('Price cannot be negative');
        }

        const updated = await productRepo.updateProductPrice(productId, newPrice);
        if (!updated) {
            throw new Error('Product not found');
        }

        return this.getProductById(productId);
    } catch (error) {
        throw new Error(`Failed to update product price: ${error.message}`);
    }
}

async deleteProduct(productId) {
    try {
        const deleted = await productRepo.deleteProduct(productId);
        if (!deleted) {
            throw new Error('Product not found');
        }

        return { message: 'Product deleted successfully' };
    } catch (error) {
        throw new Error(`Failed to delete product: ${error.message}`);
    }
}

}

export default new ReportService();