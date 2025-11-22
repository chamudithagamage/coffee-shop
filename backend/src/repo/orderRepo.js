import { createConnection } from '../config/db.js';

class orderRepo {
  async createOrder(orderData) {
    const connection = await createConnection();
    try {
      await connection.beginTransaction();
      
      // Create order
      const [orderResult] = await connection.execute(
        'INSERT INTO orders (customer_id, total_amount, status) VALUES (?, ?, ?)',
        [orderData.customer_Id, orderData.total_Amount, 'Order Placed']
      );
      
      const orderId = orderResult.insertId;
      
      // Create order items
      for (const item of orderData.items) {
        await connection.execute(
          `INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price) 
           VALUES (?, ?, ?, ?, ?, ?)`,
          [orderId, item.productId, item.productName, item.quantity, item.unitPrice, item.subtotal]
        );
      }
      
      await connection.commit();
      return orderId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async getAllOrders() {
    let connection;
    try {
        connection = await createConnection();
        const [rows] = await connection.execute(
            `SELECT 
                o.*, 
                c.first_name, 
                c.last_name, 
                c.mobile,
                COUNT(oi.item_id) as item_count,
                SUM(oi.quantity) as total_items
             FROM orders o 
             JOIN customers c ON o.customer_id = c.customer_id 
             LEFT JOIN order_items oi ON o.order_id = oi.order_id
             GROUP BY o.order_id
             ORDER BY o.order_date DESC`
        );
        return rows;
    } catch (error) {
        console.error('Error in getAllOrders:', error);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

  async getOrderItems(orderId) {
    const [rows] = await execute(
      `SELECT oi.*, p.product_name 
       FROM order_items oi 
       JOIN products p ON oi.product_id = p.product_id 
       WHERE oi.order_id = ?`,
      [orderId]
    );
    return rows;
  }

  async updateOrderStatus(orderId, status) {
    const [result] = await execute(
      'UPDATE orders SET status = ? WHERE order_id = ?',
      [status, orderId]
    );
    return result.affectedRows > 0;
  }
}

export default new orderRepo();