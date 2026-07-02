const appointmentService = require('./appointment.service');

// Create appointment
const createAppointment = async (req, res) => {
    try {
        const appointment = await appointmentService.createAppointmentService(req.body, req.user);
        res.status(201).json({
            message: 'Appointment created successfully',
            data: appointment
        });
    } catch (err) {
        res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
    }
};

// Get all appointments
const getAllAppointments = async (req, res) => {
    try {
        const appointments = await appointmentService.getAllAppointmentsService(req.user);
        res.status(200).json({
            message: 'Appointments retrieved successfully',
            data: appointments
        });
    } catch (err) {
        res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
    }
};

// Get single appointment by ID
const getAppointmentById = async (req, res) => {
    try {
        const appointment = await appointmentService.getAppointmentByIdService(req.params.id, req.user);
        res.status(200).json({
            message: 'Appointment found',
            data: appointment
        });
    } catch (err) {
        res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
    }
};

// Update appointment
const updateAppointment = async (req, res) => {
    try {
        const appointment = await appointmentService.updateAppointmentService(req.params.id, req.body, req.user);
        res.status(200).json({
            message: 'Appointment updated successfully',
            data: appointment
        });
    } catch (err) {
        res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
    }
};

// Delete appointment
const deleteAppointment = async (req, res) => {
    try {
        const appointment = await appointmentService.deleteAppointmentService(req.params.id);
        res.status(200).json({
            message: 'Appointment deleted successfully',
            data: appointment
        });
    } catch (err) {
        res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
    }
};

module.exports = {
    createAppointment,
    getAllAppointments,
    getAppointmentById,
    updateAppointment,
    deleteAppointment
};
