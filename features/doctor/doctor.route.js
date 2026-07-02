const express = require('express');
const doctorRouter = express.Router();
const doctorController = require('./doctor.controller');
const { authMiddleware, restrictTo } = require('../../middleware/auth.middleware');
const { validateDoctor } = require('../../middleware/validation.middleware');

doctorRouter.post('/', authMiddleware, restrictTo('doctor'),validateDoctor, doctorController.createDoctor);
doctorRouter.get('/', doctorController.getAllDoctors);
doctorRouter.get('/:id', doctorController.getDoctorById);
doctorRouter.put('/:id', doctorController.updateDoctor);
doctorRouter.delete('/:id', doctorController.deleteDoctor);

module.exports = doctorRouter;
