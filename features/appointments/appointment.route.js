const express = require('express');
const appointmentRouter = express.Router();
const appointmentController = require('./appointment.controller');
const { authMiddleware, restrictTo } = require('../../middleware/auth.middleware');
const { validateAppointment } = require('../../middleware/validation.middleware');

appointmentRouter.post('/', authMiddleware, restrictTo('patient', 'receptionist', 'admin'), validateAppointment, appointmentController.createAppointment);
appointmentRouter.get('/', authMiddleware, restrictTo('patient', 'doctor', 'receptionist', 'admin'), appointmentController.getAllAppointments);
appointmentRouter.get('/:id', authMiddleware, restrictTo('patient', 'doctor', 'receptionist', 'admin'), appointmentController.getAppointmentById);
appointmentRouter.put('/:id', authMiddleware, restrictTo('patient', 'doctor', 'receptionist', 'admin'), validateAppointment, appointmentController.updateAppointment);
appointmentRouter.delete('/:id', authMiddleware, restrictTo('receptionist', 'admin'), appointmentController.deleteAppointment);

module.exports = appointmentRouter;
