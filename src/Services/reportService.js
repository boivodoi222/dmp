const ReportRepository = require('../repositories/reportRepo')


class DeviceServices {
    async getSystemOverview(){
      return await ReportRepository.getSystemOverview();
    }
    async getDeviceByType(){
      return await ReportRepository.getDeviceByType();
    }
    async getDeviceStatusStatistic(){
      return await ReportRepository.getDeviceStatusStatistic();
    }
    async getAlertSummary(){
      return await ReportRepository.getAlertSummary();
    }
}

module.exports = new DeviceServices();
