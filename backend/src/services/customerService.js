import customerRepo from '../repo/customerRepo.js';
import orderRepo from '../repo/orderRepo.js';

class CustomerService {
  async getAllCustomers() {
    try {
      const customers = await customerRepo.getAllCustomers();
      return customers.map(customer => ({
        customerId: customer.customer_id,
        firstName: customer.first_name,
        lastName: customer.last_name,
        mobile: customer.mobile,
        createdAt: customer.created_at
      }));
    } catch (error) {
      throw new Error(`Failed to fetch customers: ${error.message}`);
    }
  }

  async getCustomerById(customerId) {
    try {
      const customer = await customerRepo.getCustomerById(customerId);
      if (!customer) {
        throw new Error('Customer not found');
      }

      return {
        customerId: customer.customer_id,
        firstName: customer.first_name,
        lastName: customer.last_name,
        mobile: customer.mobile,
        createdAt: customer.created_at
      };
    } catch (error) {
      throw new Error(`Failed to fetch customer: ${error.message}`);
    }
  }

  async createCustomer(customerData) {
    try {
      
      if (!customerData.firstName || !customerData.lastName || !customerData.mobile) {
        throw new Error('First name, last name, and mobile are required');
      }

      const mobileRegex = /^[0-9]{10,15}$/;
      if (!mobileRegex.test(customerData.mobile.replace(/\s/g, ''))) {
        throw new Error('Invalid mobile number format');
      }

      const existingCustomer = await customerRepo.findCustomerByMobile(customerData.mobile);
      if (existingCustomer) {
        throw new Error('Customer with this mobile number already exists');
      }

      const customerId = await customerRepo.createCustomer({
        firstName: customerData.firstName,
        lastName: customerData.lastName,
        mobile: customerData.mobile
      });

      return this.getCustomerById(customerId);
    } catch (error) {
      throw new Error(`Failed to create customer: ${error.message}`);
    }
  }

  async findCustomerByMobile(mobile) {
    try {
      const customer = await customerRepo.findCustomerByMobile(mobile);
      if (!customer) {
        return null;
      }

      return {
        customerId: customer.customer_id,
        firstName: customer.first_name,
        lastName: customer.last_name,
        mobile: customer.mobile,
        createdAt: customer.created_at
      };
    } catch (error) {
      throw new Error(`Failed to find customer: ${error.message}`);
    }
  }

  async getCustomerOrderHistory(customerId) {
    try {
      const customer = await this.getCustomerById(customerId);
      const orders = await orderRepo.getCustomerOrders(customerId);

      const ordersWithDetails = await Promise.all(
        orders.map(async (order) => {
          const items = await orderRepo.getOrderItems(order.order_id);
          return {
            orderId: order.order_id,
            totalAmount: parseFloat(order.total_amount),
            status: order.status,
            orderDate: order.order_date,
            items: items.map(item => ({
              productName: item.product_name,
              quantity: item.quantity,
              unitPrice: parseFloat(item.unit_price),
              subtotal: parseFloat(item.subtotal)
            }))
          };
        })
      );

      return {
        customer,
        orderHistory: ordersWithDetails,
        totalOrders: ordersWithDetails.length,
        totalSpent: ordersWithDetails.reduce((sum, order) => sum + order.totalAmount, 0)
      };
    } catch (error) {
      throw new Error(`Failed to fetch customer order history: ${error.message}`);
    }
  }
}

export default new CustomerService();