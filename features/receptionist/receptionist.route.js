const express = require('express');
const receptionistRouter = express.Router();
const receptionistController = require('./receptionist.controller');
const { authMiddleware, restrictTo } = require('../../middleware/auth.middleware');
const { validateReceptionist } = require('../../middleware/validation.middleware');

receptionistRouter.post('/', authMiddleware, restrictTo('receptionist'), validateReceptionist, receptionistController.createReceptionist);
receptionistRouter.get('/', receptionistController.getAllReceptionists);
receptionistRouter.get('/:id', receptionistController.getReceptionistById);
receptionistRouter.put('/:id', receptionistController.updateReceptionist);
receptionistRouter.delete('/:id', receptionistController.deleteReceptionist);

module.exports = receptionistRouter;
