const doctorService = require('./doctor.service');

const createDoctor = async (req, res) => {
  try {
    const doctor = await doctorService.createDoctorService(req.body, req.user);//it req.user froom midleware 
    res.status(201).json({
      'message':"docter created successfully",
      doctor
    });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
  }
};
//get all doctor
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await doctorService.getAllDoctorsService();
    res.status(200).json({
      message:"all doctors",
      data:doctors
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//get single doctor 
const getDoctorById = async (req, res) => {
  try {
    const doctor = await doctorService.getDoctorByIdService(req.params.id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.status(200).json(doctor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//update the user 
const updateDoctor = async (req, res) => {
  try {
    const doctor = await doctorService.updateDoctorService(req.params.id, req.body);

    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    res.status(200).json({
      message:"update successfully",
      data:doctor
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteDoctor = async (req, res) => {
  try {
    const doctor = await doctorService.deleteDoctorService(req.params.id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.status(200).json({ message: 'Doctor deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
};