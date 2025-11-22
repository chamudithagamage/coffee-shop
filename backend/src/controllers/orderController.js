import orderService from "../services/orderService.js";

class OrderController {
  async createOrder(req, res, next) {
    try {
      const order = await orderService.createOrder(req.body);
      res.status(201).json({
        success: true,
        data: order,
        message: 'Order created successfully'
      });
    } catch (error) {
      next(error);
    }
  }

async getAllOrders(req, res, next) {
    try {
        const orders = await orderService.getAllOrders();
        res.json({
            success: true,
            data: orders,
            count: orders.length,
            message: 'All orders retrieved successfully'
        });
    } catch (error) {
        next(error);
    }
}

  async getOrder(req, res, next) {
    try {
      const order = await orderService.getOrderDetails(parseInt(req.params.orderId));
      res.json({
        success: true,
        data: order
      });
    } catch (error) {
      next(error);
    }
  }

  async updateOrderStatus(req, res, next) {
    try {
      const order = await orderService.updateOrderStatus(
        parseInt(req.params.orderId),
        req.body.status
      );
      res.json({
        success: true,
        data: order,
        message: 'Order status updated successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  // async getOrdersByStatus(req, res, next) {
  //   try {
  //     const orders = await orderService.getOrdersByStatus(req.query.status);
  //     res.json({
  //       success: true,
  //       data: orders
  //     });
  //   } catch (error) {
  //     next(error);
  //   }
  // }
}

export default new OrderController();