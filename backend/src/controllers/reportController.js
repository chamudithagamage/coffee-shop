import reportService from "../services/reportService.js";

class ReportController {
  async getSalesReport(req, res, next) {
    try {
      const { startDate, endDate } = req.query;
      const report = await reportService.getSalesReport(startDate, endDate);
      res.json({
        success: true,
        data: report
      });
    } catch (error) {
      next(error);
    }
  }

  async getDailySalesReport(req, res, next) {
    try {
      const { date } = req.query;
      const report = await reportService.getDailySalesReport(date);
      res.json({
        success: true,
        data: report
      });
    } catch (error) {
      next(error);
    }
  }

  async getOrderHistory(req, res, next) {
    try {
      const { status, customerId, startDate, endDate } = req.query;
      const filters = { status, customerId, startDate, endDate };
      const orderHistory = await reportService.getOrderHistory(filters);
      res.json({
        success: true,
        data: orderHistory
      });
    } catch (error) {
      next(error);
    }
  }

  async getProductPerformanceReport(req, res, next) {
    try {
      const report = await reportService.getProductPerformanceReport();
      res.json({
        success: true,
        data: report,
        count: report.length
      });
    } catch (error) {
      next(error);
    }
  }

  async getTopSellingProducts(req, res, next) {
    try {
      const { limit, startDate, endDate } = req.query;
      const products = await reportService.getTopSellingProducts(
        parseInt(limit) || 10,
        startDate,
        endDate
      );
      res.json({
        success: true,
        data: products,
        count: products.length
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new ReportController();