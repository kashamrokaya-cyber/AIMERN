const express = require('express');
const departmentController = require('./department.controller')
// const { createDepartment } = require('./department.controller');
const { authMiddleware, restrictTo } = require('../../middleware/auth.middleware');
const { validateDoctor } = require('../../middleware/validation.middleware');

const departmentRouter = express.Router()



departmentRouter.post('/', authMiddleware, restrictTo('admin'), departmentController.createDepartment)
module.exports = departmentRouter