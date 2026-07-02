const express = require('express');
const patientRouter = express.Router();
const patientController = require('./patient.controller');
const { authMiddleware, restrictTo } = require('../../middleware/auth.middleware');
const { validatePatient } = require('../../middleware/validation.middleware');

patientRouter.post('/', authMiddleware, restrictTo('patient'),validatePatient,  patientController.createPatient);
patientRouter.get('/', patientController.getAllPatients);
patientRouter.get('/:id', patientController.getPatientById);
patientRouter.put('/:id', patientController.updatePatient);
patientRouter.delete('/:id', patientController.deletePatient);

module.exports = patientRouter;
