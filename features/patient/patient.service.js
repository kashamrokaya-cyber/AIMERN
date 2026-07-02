const User = require('../users/user.model');
const Patient = require('./patient.model');
const Doctor = require('../doctor/doctor.model');

// Create patient
const createPatientService = async (data, currentUser) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    gender,
    dateOfBirth,
    address,
    bloodGroup,
    doctorId,
    userId // only used when admin creates a patient for an existing user
  } = data;

  // If doctorId is provided, validate that the doctor exists
  if (doctorId) {
    const doctor = await Doctor.findByPk(doctorId);
    if (!doctor) {
      throw { status: 400, message: 'Doctor with the given ID does not exist' };
    }
  }

  const isPatientRole = currentUser.roles === 'patient';

  // Determine the userId — patient uses their own, admin passes it in the body
  let targetUserId;

  if (isPatientRole) {
    targetUserId = currentUser.id;
  } else {
    // Admin must provide a userId of an already-registered user
    if (!userId) {
      throw { status: 400, message: 'userId is required. The patient must already be a registered user.' };
    }
    const existingUser = await User.findByPk(userId);
    if (!existingUser) {
      throw { status: 404, message: 'User with the given ID does not exist. Patient must register first.' };
    }
    targetUserId = userId;
  }

  // Check if this user already has a patient profile
  const existingProfile = await Patient.findOne({ where: { userId: targetUserId } });
  if (existingProfile) {
    throw { status: 400, message: 'Patient profile already exists for this user' };
  }

  // Check if phone is already in use
  const existingPhone = await Patient.findOne({ where: { phone } });
  if (existingPhone) {
    throw { status: 400, message: 'Phone number is already in use' };
  }

  // Check if email is already in use by another patient
  if (email) {
    const existingEmail = await Patient.findOne({ where: { email } });
    if (existingEmail) {
      throw { status: 400, message: 'Email is already registered for another patient' };
    }
  }

  const patient = await Patient.create({
    firstName,
    lastName,
    email: isPatientRole ? currentUser.email : (email || null),
    phone,
    gender,
    dateOfBirth: dateOfBirth || null,
    address: address || null,
    bloodGroup: bloodGroup || null,
    doctorId: doctorId || null,
    userId: targetUserId
  });

  return patient;
};

// Get all patients
const getAllPatientsService = async () => {
  const patients = await Patient.findAll();
  return patients;
};

// Get single patient by id
const getPatientByIdService = async (id) => {
  const patient = await Patient.findByPk(id);
  return patient;
};

// Update patient
const updatePatientService = async (id, data) => {
  const patient = await Patient.findByPk(id);
  if (!patient) return null;

  await patient.update(data);
  return patient;
};

// Delete patient
const deletePatientService = async (id) => {
  const patient = await Patient.findByPk(id);
  if (!patient) return null;

  await patient.destroy();
  return patient;
};

module.exports = {
  createPatientService,
  getAllPatientsService,
  getPatientByIdService,
  updatePatientService,
  deletePatientService
};
