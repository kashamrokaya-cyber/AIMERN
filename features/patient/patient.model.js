// module.exports = (sequelize, DataTypes) => {
const DataTypes = require('sequelize');
const sequelize = require('../../config/connection');




const Patient = sequelize.define('Patient', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    doctorId:{
     type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: null,
    },
    firstName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        validate: { isEmail: true },
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    gender: {
        type: DataTypes.ENUM('male', 'female', 'other'),
        allowNull: false,
    },
    dateOfBirth: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },
    address: {
        type: DataTypes.STRING,
        allowNull: true
    },
    bloodGroup: {
        type: DataTypes.ENUM('A+', 'A-', 'B+', 'B-', 'AB-', 'AB+', 'O+', 'O-'),
        allowNull: true
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
    },
}, {
    tableName: 'patients',
    timestamps: true,
});

//   Patient.associate = (models) => {
//     Patient.hasMany(models.Appointment, {
//       foreignKey: 'patientId',
//       as: 'appointments',
//     });
//   };

module.exports = Patient