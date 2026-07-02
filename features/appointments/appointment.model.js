const { DataTypes } = require("sequelize")

const sequelize = require('../../config/connection')

const Appointment = sequelize.define('Appointment', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    patientId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    doctorId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    departmentId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    AppointmentDate: {
        type: DataTypes.DATE,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM("pending", "confirmed", "completed", "cancelled"),
        defaultValue: "pending",
    }
}, {
    tableName: 'appointment',
    timestamps: true



})
module.exports = Appointment