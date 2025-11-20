const transporter = require('../config/emailConfig');
const deviceAlertRepo = require('../repositories/deviceAlertRepo');

class EmailService {
    async sendAlert(alert) {
        try {
            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: alert.recipientEmail,
                subject: `Cảnh báo: ${alert.title}`,
                html: `
                    <h2>Thông báo cảnh báo thiết bị</h2>
                    <p><strong>Loại cảnh báo:</strong> ${alert.type}</p>
                    <p><strong>Thiết bị:</strong> ${alert.deviceName}</p>
                    <p><strong>Mô tả:</strong> ${alert.description}</p>
                    <p><strong>Thời gian:</strong> ${new Date().toLocaleString('vi-VN')}</p>
                `
            };

            const info = await transporter.sendMail(mailOptions);
            return info;
        } catch (error) {
            console.error('Lỗi gửi email:', error);
            throw error;
        }
    }

    async sendMaintenanceReminder(maintenance) {
        try {
            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: maintenance.technicianEmail,
                subject: 'Nhắc nhở bảo trì thiết bị',
                html: `
                    <h2>Thông báo lịch bảo trì</h2>
                    <p><strong>Thiết bị:</strong> ${maintenance.deviceName}</p>
                    <p><strong>Ngày bảo trì:</strong> ${maintenance.maintenanceDate}</p>
                    <p><strong>Loại bảo trì:</strong> ${maintenance.maintenanceType}</p>
                    <p><strong>Ghi chú:</strong> ${maintenance.notes}</p>
                `
            };

            const info = await transporter.sendMail(mailOptions);
            return info;
        } catch (error) {
            console.error('Lỗi gửi email:', error);
            throw error;
        }
    }
}

module.exports = new EmailService();