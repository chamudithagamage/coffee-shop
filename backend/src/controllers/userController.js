import customerService from "../services/customerService.js";

class UserController {
  async getAllCustomers(req, res, next) {
    try {
      const customers = await customerService.getAllCustomers();
      res.json({
        success: true,
        data: customers,
        count: customers.length
      });
    } catch (error) {
      next(error);
    }
  }

  async getCustomerById(req, res, next) {
    try {
      const customer = await customerService.getCustomerById(parseInt(req.params.customerId));
      res.json({
        success: true,
        data: customer
      });
    } catch (error) {
      next(error);
    }
  }

  async createCustomer(req, res, next) {
    try {
      const customer = await customerService.createCustomer(req.body);
      res.status(201).json({
        success: true,
        data: customer,
        message: 'Customer created successfully'
      });
    } catch (error) {
      next(error);
    }
  }

  async getCustomerOrderHistory(req, res, next) {
    try {
      const orderHistory = await customerService.getCustomerOrderHistory(parseInt(req.params.customerId));
      res.json({
        success: true,
        data: orderHistory
      });
    } catch (error) {
      next(error);
    }
  }

  async updateCustomer(req, res, next) {
    try {
      const customer = await customerService.updateCustomer(
        parseInt(req.params.customerId),
        req.body
      );
      res.json({
        success: true,
        data: customer,
        message: 'Customer updated successfully'
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();