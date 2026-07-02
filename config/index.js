const sequelize = require("./connection")
const User = require("../features/users/user.model")
const Appointment = require("../features/appointments/appointment.model")
const Patient = require('../features/patient/patient.model')
const Department = require("../features/department/department.model")
const DoctorDepartment = require("../features/doctorDepartment/doctorDepartment.model")
const Doctor = require("../features/doctor/doctor.model")
const Receptionist = require("../features/receptionist/receptionist.model")

//CONNECTING RELATIONSHIP
User.hasOne(Doctor, { foreignKey: 'userId', as: 'doctorProfile' });
Doctor.belongsTo(User, { foreignKey: 'userId', as: 'user', });

// ===== User <-> Patient (1:1) =====
User.hasOne(Patient, { foreignKey: 'userId', as: 'patientProfile', });
Patient.belongsTo(User, { foreignKey: 'userId', as: 'user', });

// ===== User <-> Receptionist (1:1) =====
User.hasOne(Receptionist, { foreignKey: 'userId', as: 'receptionistProfile', });
Receptionist.belongsTo(User, { foreignKey: 'userId', as: 'user', });


// ===== Doctor <-> Department (Many-to-Many through DoctorDepartment) =====
// Doctor.belongsToMany(Department, { through: DoctorDepartment, foreignKey: 'doctorId', otherKey: 'departmentId', as: 'departments', });
// Department.belongsToMany(Doctor, { through: DoctorDepartment, foreignKey: 'departmentId', otherKey: 'doctorId', as: 'doctors', });

// // Direct access to the join table rows themselves
// Doctor.hasMany(DoctorDepartment, { foreignKey: 'doctorId', as: 'doctorDepartments', });
// DoctorDepartment.belongsTo(Doctor, { foreignKey: 'doctorId', as: 'doctor', });

// Department.hasMany(DoctorDepartment, { foreignKey: 'departmentId', as: 'doctorDepartments', });
// DoctorDepartment.belongsTo(Department, { foreignKey: 'departmentId', as: 'department', });

// ===== Appointment relations =====
Patient.hasMany(Appointment, { foreignKey: 'patientId', as: 'appointments', });
Appointment.belongsTo(Patient, { foreignKey: 'patientId', as: 'patient', });

Doctor.hasMany(Appointment, { foreignKey: 'doctorId', as: 'appointments', });
Appointment.belongsTo(Doctor, { foreignKey: 'doctorId', as: 'doctor', });

Department.hasMany(Appointment, { foreignKey: 'departmentId', as: 'appointments', });
Appointment.belongsTo(Department, { foreignKey: 'departmentId', as: 'department', });













const connectDb = async () => {
    try {
        await sequelize.authenticate()
        console.log("Database connected successfully")
        await sequelize.sync(
            {
                alter: false
            }
        )
        console.log('Database is synced.')
    } catch (error) {
        console.error('Database connection error:', error)
        throw error
    }
}

module.exports = { connectDb, sequelize };
