const Doctor = require('../features/doctor/doctor.model');
const Patient = require('../features/patient/patient.model');
const User = require('../features/users/user.model');
const Receptionist = require('../features/receptionist/receptionist.model');

const validateDoctor = async (req, res, next) => {
  const errors = [];
  const {
    firstName,
    lastName,
    email,
    password,
    phone,
    gender,
    specialization,
    experienceYears,
    consultationFee,
    userId
  } = req.body;

  // 1. Required fields checks
  if (!firstName || typeof firstName !== 'string' || firstName.trim() === '') {
    errors.push({ field: 'firstName', message: 'First name is required and must be a string.' });
  }

  if (!lastName || typeof lastName !== 'string' || lastName.trim() === '') {
    errors.push({ field: 'lastName', message: 'Last name is required and must be a string.' });
  }

  if (!email || typeof email !== 'string' || email.trim() === '') {
    errors.push({ field: 'email', message: 'Email is required and must be a string.' });
  } else {
    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push({ field: 'email', message: 'Please provide a valid email address.' });
    } else {
      // Check if email already exists in Doctor model
      try {
        const existingDoctor = await Doctor.findOne({ where: { email } });
        if (existingDoctor) {
          errors.push({ field: 'email', message: 'Email is already registered for another doctor.' });
        }
      } catch (err) {
        // Log query error and continue or reject
        console.error('Validation check error:', err);
      }
    }
  }

  if (!phone || typeof phone !== 'string' || phone.trim() === '') {
    errors.push({ field: 'phone', message: 'Phone number is required.' });
  }

  if (!gender || !['male', 'female', 'other'].includes(gender)) {
    errors.push({ field: 'gender', message: 'Gender is required and must be one of: male, female, other.' });
  }

  if (!specialization || typeof specialization !== 'string' || specialization.trim() === '') {
    errors.push({ field: 'specialization', message: 'Specialization is required.' });
  }

  // 2. Optional fields checks
  if (experienceYears !== undefined) {
    const exp = Number(experienceYears);
    if (!Number.isInteger(exp) || exp < 0) {
      errors.push({ field: 'experienceYears', message: 'Experience years must be a non-negative integer.' });
    }
  }

  if (consultationFee !== undefined) {
    const fee = Number(consultationFee);
    if (isNaN(fee) || fee < 0) {
      errors.push({ field: 'consultationFee', message: 'Consultation fee must be a non-negative number.' });
    }
  }

  if (userId !== undefined) {
    const uid = Number(userId);
    if (!Number.isInteger(uid) || uid <= 0) {
      errors.push({ field: 'userId', message: 'User ID must be a positive integer.' });
    } else {
      try {
        const existingUser = await User.findByPk(uid);
        if (!existingUser) {
          errors.push({ field: 'userId', message: 'User with this ID does not exist.' });
        }
      } catch (err) {
        console.error('Validation check error for user:', err);
      }
    }
  }

  // If there are validation errors, return 400 Bad Request
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

const validatePatient = async (req, res, next) => {
  const errors = [];
  const {
    firstName,
    lastName,
    email,
    phone,
    gender,
    dateOfBirth,
    bloodGroup,
    doctorId
  } = req.body;

  // 1. Required fields checks
  if (!firstName || typeof firstName !== 'string' || firstName.trim() === '') {
    errors.push({ field: 'firstName', message: 'First name is required and must be a string.' });
  }

  if (!lastName || typeof lastName !== 'string' || lastName.trim() === '') {
    errors.push({ field: 'lastName', message: 'Last name is required and must be a string.' });
  }

  if (email !== undefined && email !== null && email !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push({ field: 'email', message: 'Please provide a valid email address.' });
    } else {
      try {
        const existingPatient = await Patient.findOne({ where: { email } });
        if (existingPatient) {
          errors.push({ field: 'email', message: 'Email is already registered for another patient.' });
        }
      } catch (err) {
        console.error('Validation check error:', err);
      }
    }
  }

  if (!phone || typeof phone !== 'string' || phone.trim() === '') {
    errors.push({ field: 'phone', message: 'Phone number is required.' });
  }

  if (!gender || !['male', 'female', 'other'].includes(gender)) {
    errors.push({ field: 'gender', message: 'Gender is required and must be one of: male, female, other.' });
  }

  if (!dateOfBirth) {
    errors.push({ field: 'dateOfBirth', message: 'Date of birth is required.' });
  }

  if (bloodGroup !== undefined && bloodGroup !== null) {
    const validBloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB-', 'AB+', 'O+', 'O-'];
    if (!validBloodGroups.includes(bloodGroup)) {
      errors.push({ field: 'bloodGroup', message: 'Blood group must be one of: A+, A-, B+, B-, AB-, AB+, O+, O-.' });
    }
  }

  // Optional: if doctorId is provided, validate it
  if (doctorId !== undefined && doctorId !== null) {
    const did = Number(doctorId);
    if (!Number.isInteger(did) || did <= 0) {
      errors.push({ field: 'doctorId', message: 'Doctor ID must be a positive integer.' });
    } else {
      try {
        const existingDoctor = await Doctor.findByPk(did);
        if (!existingDoctor) {
          errors.push({ field: 'doctorId', message: 'Doctor with this ID does not exist.' });
        }
      } catch (err) {
        console.error('Validation check error for doctor:', err);
      }
    }
  }

  // If there are validation errors, return 400 Bad Request
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

const validateReceptionist = async (req, res, next) => {
  const errors = [];
  const {
    firstName,
    lastName,
    email,
    phone,
    gender,
    userId
  } = req.body;

  // 1. Required fields checks
  if (!firstName || typeof firstName !== 'string' || firstName.trim() === '') {
    errors.push({ field: 'firstName', message: 'First name is required and must be a string.' });
  }

  if (!lastName || typeof lastName !== 'string' || lastName.trim() === '') {
    errors.push({ field: 'lastName', message: 'Last name is required and must be a string.' });
  }

  if (!email || typeof email !== 'string' || email.trim() === '') {
    errors.push({ field: 'email', message: 'Email is required and must be a string.' });
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push({ field: 'email', message: 'Please provide a valid email address.' });
    } else {
      try {
        const existingReceptionist = await Receptionist.findOne({ where: { email } });
        if (existingReceptionist) {
          errors.push({ field: 'email', message: 'Email is already registered for another receptionist.' });
        }
      } catch (err) {
        console.error('Validation check error:', err);
      }
    }
  }

  if (!phone || typeof phone !== 'string' || phone.trim() === '') {
    errors.push({ field: 'phone', message: 'Phone number is required.' });
  }

  if (!gender || !['male', 'female', 'other'].includes(gender)) {
    errors.push({ field: 'gender', message: 'Gender is required and must be one of: male, female, other.' });
  }

  // Admin creating with existing user
  if (userId !== undefined) {
    const uid = Number(userId);
    if (!Number.isInteger(uid) || uid <= 0) {
      errors.push({ field: 'userId', message: 'User ID must be a positive integer.' });
    } else {
      try {
        const existingUser = await User.findByPk(uid);
        if (!existingUser) {
          errors.push({ field: 'userId', message: 'User with this ID does not exist.' });
        }
      } catch (err) {
        console.error('Validation check error for user:', err);
      }
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

const validateAppointment = async (req, res, next) => {
  const errors = [];
  const { patientId, doctorId, departmentId, AppointmentDate } = req.body;

  if (!patientId) {
    errors.push({ field: 'patientId', message: 'Patient ID is required.' });
  }
  if (!doctorId) {
    errors.push({ field: 'doctorId', message: 'Doctor ID is required.' });
  }
  if (!departmentId) {
    errors.push({ field: 'departmentId', message: 'Department ID is required.' });
  }
  if (!AppointmentDate) {
    errors.push({ field: 'AppointmentDate', message: 'Appointment Date is required.' });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }
  next();
};

module.exports = {
  validateDoctor,
  validatePatient,
  validateReceptionist,
  validateAppointment
};
