const express = require('express');
const app = express();

const cors = require("cors");

app.use(cors({
  origin: [
    'http://localhost:3000',     
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

const departmentRoutes = require('./routes/departmentRoutes');
const detailRoutes = require('./routes/DetailRoutes');
const deviceAlertRoutes = require('./routes/deviceAlertRoutes');
const deviceAssignmentRoutes = require('./routes/deviceAssignmentRoutes');
const deviceStatusRoutes = require('./routes/deviceStatusRoutes');
const deviceTypeRoutes = require('./routes/deviceTypeRoutes');
const disposalRoutes = require('./routes/disposalRoutes');
const inventoryEntryRoutes = require('./routes/inventoryEntryRoutes');
const locationRoutes = require('./routes/locationRoutes');
const maintenanceHistoryRoutes = require('./routes/maintenanceHistoryRoutes');
const repairRoutes = require('./routes/repairRoutes');
const reportRoutes = require('./routes/reportRoutes');
const requestRoutes = require('./routes/requestRoutes');
const userRoutes = require('./routes/userRoutes');

app.use('/api', departmentRoutes);
app.use('/api', detailRoutes);
app.use('/api', deviceAlertRoutes);
app.use('/api', deviceAssignmentRoutes);
app.use('/api', deviceStatusRoutes);
app.use('/api', deviceTypeRoutes);
app.use('/api', disposalRoutes)
app.use('/api', inventoryEntryRoutes)
app.use('/api', locationRoutes);
app.use('/api', maintenanceHistoryRoutes);
app.use('/api', repairRoutes);
app.use('/api', reportRoutes);
app.use('/api', requestRoutes);
app.use('/api', userRoutes);
app.get("/", (req, res) => res.send("Device API running..."));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

module.exports = app;
