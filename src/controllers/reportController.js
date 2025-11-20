const ReportService = require('../Services/reportService');

class ReportController {
    async overview(req, res) {
        const data = await ReportService.getSystemOverview();
        res.status(200).json(data);
    }

    async deviceByType(req, res) {
        const data = await ReportService.getDeviceByType();
        res.status(200).json(data);
    }

    async getDeviceStatusStatistic(req, res){
      const data = await ReportService.getDeviceStatusStatistic();
      res.status(200).json(data);
    }

    async alerts(req, res) {
        const data = await ReportService.getAlertSummary();
        res.status(200).json(data);
    }
};



module.exports = new ReportController();
