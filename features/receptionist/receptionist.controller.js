const receptionistService = require('./receptionist.service');

// Create receptionist
const createReceptionist = async (req, res) => {
  try {
    const receptionist = await receptionistService.createReceptionistService(req.body, req.user);
    res.status(201).json({
      message: 'Receptionist created successfully',
      data: receptionist
    });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
  }
};

// Get all receptionists
const getAllReceptionists = async (req, res) => {
  try {
    const receptionists = await receptionistService.getAllReceptionistsService();
    res.status(200).json({
      message: 'All receptionists',
      data: receptionists
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single receptionist by id
const getReceptionistById = async (req, res) => {
  try {
    const receptionist = await receptionistService.getReceptionistByIdService(req.params.id);
    if (!receptionist) return res.status(404).json({ message: 'Receptionist not found' });
    res.status(200).json({
      message: 'Receptionist found',
      data: receptionist
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update receptionist
const updateReceptionist = async (req, res) => {
  try {
    const receptionist = await receptionistService.updateReceptionistService(req.params.id, req.body);
    if (!receptionist) return res.status(404).json({ message: 'Receptionist not found' });
    res.status(200).json({
      message: 'Receptionist updated successfully',
      data: receptionist
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete receptionist
const deleteReceptionist = async (req, res) => {
  try {
    const receptionist = await receptionistService.deleteReceptionistService(req.params.id);
    if (!receptionist) return res.status(404).json({ message: 'Receptionist not found' });
    res.status(200).json({ message: 'Receptionist deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createReceptionist,
  getAllReceptionists,
  getReceptionistById,
  updateReceptionist,
  deleteReceptionist
};
