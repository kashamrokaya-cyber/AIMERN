const Appointment = require('./appointment.model');
const Patient = require('../patient/patient.model');
const Doctor = require('../doctor/doctor.model');
const Department = require('../department/department.model');

// Create appointment
const createAppointmentService = async (data, currentUser) => {
    let { patientId, doctorId, departmentId, AppointmentDate, status } = data;

    // Verify Doctor exists
    const doctor = await Doctor.findByPk(doctorId);
    if (!doctor) {
        throw { status: 404, message: "Doctor not found" };
    }

    // Verify Department exists
    const department = await Department.findByPk(departmentId);
    if (!department) {
        throw { status: 404, message: "Department not found" };
    }

    if (currentUser.roles === 'patient') {
        const patientProfile = await Patient.findOne({ where: { userId: currentUser.id } });
        if (!patientProfile) {
            throw { status: 400, message: "Patient profile not found for this user" };
        }
        patientId = patientProfile.id;
    } else {
        if (!patientId) {
            throw { status: 400, message: "Patient ID is required" };
        }
        const patient = await Patient.findByPk(patientId);
        if (!patient) {
            throw { status: 404, message: "Patient not found" };
        }
    }

    const appointment = await Appointment.create({
        patientId,
        doctorId,
        departmentId,
        AppointmentDate,
        status: status || 'pending'
    });

    return appointment;
};

// Get all appointments with user-based filtering
const getAllAppointmentsService = async (currentUser) => {
    let filter = {};

    if (currentUser.roles === 'patient') {
        const patientProfile = await Patient.findOne({ where: { userId: currentUser.id } });
        if (!patientProfile) {
            return [];
        }
        filter = { patientId: patientProfile.id };
    } else if (currentUser.roles === 'doctor') {
        const doctorProfile = await Doctor.findOne({ where: { userId: currentUser.id } });
        if (!doctorProfile) {
            return [];
        }
        filter = { doctorId: doctorProfile.id };
    }

    const appointments = await Appointment.findAll({
        where: filter,
        include: [
            {
                model: Patient,
                as: 'patient',
                attributes: ['id', 'firstName', 'lastName', 'email', 'phone']
            },
            {
                model: Doctor,
                as: 'doctor',
                attributes: ['id', 'firstName', 'lastName', 'email', 'phone', 'specialization']
            },
            {
                model: Department,
                as: 'department',
                attributes: ['id', 'name']
            }
        ]
    });

    return appointments;
};

// Get single appointment by ID
const getAppointmentByIdService = async (id, currentUser) => {
    const appointment = await Appointment.findByPk(id, {
        include: [
            {
                model: Patient,
                as: 'patient',
                attributes: ['id', 'firstName', 'lastName', 'email', 'phone']
            },
            {
                model: Doctor,
                as: 'doctor',
                attributes: ['id', 'firstName', 'lastName', 'email', 'phone', 'specialization']
            },
            {
                model: Department,
                as: 'department',
                attributes: ['id', 'name']
            }
        ]
    });

    if (!appointment) {
        throw { status: 404, message: "Appointment not found" };
    }

    // Role checks for view permission
    if (currentUser.roles === 'patient') {
        const patientProfile = await Patient.findOne({ where: { userId: currentUser.id } });
        if (!patientProfile || appointment.patientId !== patientProfile.id) {
            throw { status: 403, message: "You do not have permission to view this appointment" };
        }
    } else if (currentUser.roles === 'doctor') {
        const doctorProfile = await Doctor.findOne({ where: { userId: currentUser.id } });
        if (!doctorProfile || appointment.doctorId !== doctorProfile.id) {
            throw { status: 403, message: "You do not have permission to view this appointment" };
        }
    }

    return appointment;
};

// Update appointment
const updateAppointmentService = async (id, data, currentUser) => {
    const appointment = await Appointment.findByPk(id);
    if (!appointment) {
        throw { status: 404, message: "Appointment not found" };
    }

    // Role checks for update permissions
    if (currentUser.roles === 'patient') {
        const patientProfile = await Patient.findOne({ where: { userId: currentUser.id } });
        if (!patientProfile || appointment.patientId !== patientProfile.id) {
            throw { status: 403, message: "You do not have permission to update this appointment" };
        }

        // Patients can only reschedule or cancel their own appointment
        const { AppointmentDate, status } = data;
        const updates = {};
        if (AppointmentDate) updates.AppointmentDate = AppointmentDate;
        if (status === 'cancelled') updates.status = 'cancelled';

        await appointment.update(updates);
    } else if (currentUser.roles === 'doctor') {
        const doctorProfile = await Doctor.findOne({ where: { userId: currentUser.id } });
        if (!doctorProfile || appointment.doctorId !== doctorProfile.id) {
            throw { status: 403, message: "You do not have permission to update this appointment" };
        }

        // Doctors can only update the status of their assigned appointments
        const { status } = data;
        if (status) {
            await appointment.update({ status });
        }
    } else {
        // Admin / Receptionist can update everything
        const { patientId, doctorId, departmentId, AppointmentDate, status } = data;

        if (doctorId) {
            const doctor = await Doctor.findByPk(doctorId);
            if (!doctor) throw { status: 404, message: "Doctor not found" };
        }
        if (departmentId) {
            const department = await Department.findByPk(departmentId);
            if (!department) throw { status: 404, message: "Department not found" };
        }
        if (patientId) {
            const patient = await Patient.findByPk(patientId);
            if (!patient) throw { status: 404, message: "Patient not found" };
        }

        await appointment.update({
            patientId: patientId || appointment.patientId,
            doctorId: doctorId || appointment.doctorId,
            departmentId: departmentId || appointment.departmentId,
            AppointmentDate: AppointmentDate || appointment.AppointmentDate,
            status: status || appointment.status
        });
    }

    // Return the refreshed appointment with associations loaded
    return await getAppointmentByIdService(appointment.id, currentUser);
};

// Delete appointment
const deleteAppointmentService = async (id) => {
    const appointment = await Appointment.findByPk(id);
    if (!appointment) {
        throw { status: 404, message: "Appointment not found" };
    }

    await appointment.destroy();
    return appointment;
};

module.exports = {
    createAppointmentService,
    getAllAppointmentsService,
    getAppointmentByIdService,
    updateAppointmentService,
    deleteAppointmentService
};
