const patientService = require('./patient.service');

// Create patient
const createPatient = async (req, res) => {
  try {
    const patient = await patientService.createPatientService(req.body, req.user);
    res.status(201).json({
      message: 'Patient created successfully',
      data: patient
    });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
  }
};

// Get all patients
const getAllPatients = async (req, res) => {
  try {
    const patients = await patientService.getAllPatientsService();
    res.status(200).json({
      message: 'All patients',
      data: patients
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single patient
const getPatientById = async (req, res) => {
  try {
    const patient = await patientService.getPatientByIdService(req.params.id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.status(200).json({
      message: 'Patient found',
      data: patient
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update patient
const updatePatient = async (req, res) => {
  try {
    const patient = await patientService.updatePatientService(req.params.id, req.body);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.status(200).json({
      message: 'Patient updated successfully',
      data: patient
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete patient
const deletePatient = async (req, res) => {
  try {
    const patient = await patientService.deletePatientService(req.params.id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.status(200).json({ message: 'Patient deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient
};
