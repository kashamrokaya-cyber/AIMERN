// const { DataTypes } = require("sequelize")

// const sequelize = require('../../config/connection');
// const Doctor = require("../doctor/doctor.model");
// const Department = require("../department/department.model");

// const DoctorDepartment = sequelize.define('DoctorDepartment', {
//   id: {
//     type: DataTypes.INTEGER,
//     primaryKey: true,
//     autoIncrement: true,
//   },
//   doctorId: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//     references: {
//       model: Doctor,
//       key: 'id',
//     },
//   },
//   role: {
//     type: DataTypes.ENUM("head", "senior", "junior"),
//     defaultValue: 'junior'
//   },
//   departmentId: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//     references: {
//       model: Department,
//       key: 'id',
//     },
//   },
//   isHead: {
//     type: DataTypes.BOOLEAN,
//     defaultValue: false,
//   },
// }, {
//   tableName: 'doctor_departments',
//   timestamps: true,
//   indexes: [
//     {
//       unique: true,
//       fields: ['doctorId', 'departmentId'],
//     },
//   ],
// });

// module.exports = DoctorDepartment