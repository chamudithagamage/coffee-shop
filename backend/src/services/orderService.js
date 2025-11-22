import productRepo from "../repo/productRepo.js";
import orderRepo from '../repo/orderRepo.js'

class OrderService {
  async createOrder(orderData) {
    
    if (!orderData.customerId || !orderData.items || orderData.items.length === 0) {
      throw new Error('Customer ID and at least one item are required');
    }

    
    let totalAmount = 0;
    const validatedItems = [];

    for (const item of orderData.items) {
      const product = await productRepo.getProductById(item.productId);
      if (!product) {
        throw new Error(`Product with ID ${item.productId} not found`);
      }

      if (!product.is_available) {
        throw new Error(`Product ${product.product_name} is not available`);
      }

      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;

      validatedItems.push({
        productId: item.productId,
        productName: product.product_name,
        quantity: item.quantity,
        unitPrice: product.price,
        subtotal: subtotal
      });
    }

    // Create order
    const orderId = await orderRepo.createOrder({
      customerId: orderData.customerId,
      totalAmount: totalAmount,
      items: validatedItems
    });

    return this.getOrderDetails(orderId);
  }

  async getAllOrders() {
    try {
        const orders = await orderRepo.getAllOrders();
        
        return orders.map(order => ({
            orderId: order.order_id,
            customer: {
                customerId: order.customer_id,
                name: `${order.first_name} ${order.last_name}`,
                mobile: order.mobile
            },
            totalAmount: parseFloat(order.total_amount),
            status: order.status,
            orderDate: order.order_date,
            itemCount: order.item_count,
            totalItems: order.total_items
        }));
    } catch (error) {
        throw new Error(`Failed to fetch all orders: ${error.message}`);
    }
}

  async getOrderDetails(orderId) {
    const order = await orderRepo.getOrderById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    const items = await orderRepo.getOrderItems(orderId);
    
    return {
      orderId: order.order_id,
      customer: {
        customerId: order.customer_id,
        name: `${order.first_name} ${order.last_name}`,
        mobile: order.mobile
      },
      totalAmount: order.total_amount,
      status: order.status,
      orderDate: order.order_date,
      items: items.map(item => ({
        productName: item.product_name,
        quantity: item.quantity,
        unitPrice: item.unit_price,
        subtotal: item.subtotal
      }))
    };
  }

  async updateOrderStatus(orderId, status) {
    const validStatuses = ['Order Placed', 'Preparing', 'Ready', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      throw new Error('Invalid order status');
    }

    const updated = await orderRepo.updateOrderStatus(orderId, status);
    if (!updated) {
      throw new Error('Order not found');
    }

    return this.getOrderDetails(orderId);
  }

  async getOrdersByStatus(status) {
    return await orderRepo.getOrdersByStatus(status);
  }

  async getCustomerOrders(customerId) {
    return await orderRepo.getCustomerOrders(customerId);
  }
}

export default new OrderService();