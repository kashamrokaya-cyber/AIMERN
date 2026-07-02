const User = require('../users/user.model');
const Receptionist = require('./receptionist.model');
const { sequelize } = require("../../config/index");
const bcrypt = require("bcrypt");

// Create receptionist
const createReceptionistService = async (data, currentUser) => {
    const {
        firstName,
        lastName,
        email,
        phone,
        gender,
        password,
        address,
        dateOfBirth,
        profileImage,
        status,
    } = data;

    const isReceptionistRole = currentUser.roles === 'receptionist';

    if (isReceptionistRole) {
        // 1. Receptionist role is creating their own profile
        const existingProfile = await Receptionist.findOne({ where: { userId: currentUser.id } });
        if (existingProfile) {
            throw { status: 400, message: "Receptionist profile already exists for this user" };
        }

        const existingPhone = await Receptionist.findOne({ where: { phone } });
        if (existingPhone) {
            throw { status: 400, message: "Phone number is already in use" };
        }

        const receptionist = await Receptionist.create({
            firstName,
            lastName,
            email: currentUser.email,
            phone,
            gender,
            dateOfBirth: dateOfBirth || null,
            address: address || null,
            profileImage: profileImage || null,
            status: status || 'active',
            userId: currentUser.id
        });

        return receptionist;
    }

    // 2. Admin role is creating a new receptionist from scratch
    // Check if email already exists in User or Receptionist
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
        throw { status: 400, message: "Email is already registered" };
    }

    const existingReceptionist = await Receptionist.findOne({ where: { email } });
    if (existingReceptionist) {
        throw { status: 400, message: "Email is already registered for a receptionist" };
    }

    // Check if phone already exists
    const existingPhone = await Receptionist.findOne({ where: { phone } });
    if (existingPhone) {
        throw { status: 400, message: "Phone number is already in use" };
    }

    // Hash the password
    const genSalt = 10;
    const hashPassword = await bcrypt.hash(password, genSalt);

    // Create both User and Receptionist in a transaction
    const transaction = await sequelize.transaction();
    try {
        const user = await User.create({
            name: `${firstName} ${lastName}`,
            email,
            password: hashPassword,
            roles: 'receptionist'
        }, { transaction });

        const receptionist = await Receptionist.create({
            firstName,
            lastName,
            email,
            phone,
            gender,
            dateOfBirth: dateOfBirth || null,
            address: address || null,
            profileImage: profileImage || null,
            status: status || 'active',
            userId: user.id
        }, { transaction });

        await transaction.commit();

        return receptionist;
    } catch (error) {
        await transaction.rollback();
        throw error;
    }
};

// Get all receptionists
const getAllReceptionistsService = async () => {
    const receptionists = await Receptionist.findAll();
    return receptionists;
};

// Get single receptionist by id
const getReceptionistByIdService = async (id) => {
    const receptionist = await Receptionist.findByPk(id);
    return receptionist;
};

// Update receptionist
const updateReceptionistService = async (id, data) => {
    const receptionist = await Receptionist.findByPk(id);
    if (!receptionist) return null;

    await receptionist.update(data);
    return receptionist;
};

// Delete receptionist
const deleteReceptionistService = async (id) => {
    const receptionist = await Receptionist.findByPk(id);
    if (!receptionist) return null;

    await receptionist.destroy();
    return receptionist;
};

module.exports = {
    createReceptionistService,
    updateReceptionistService,
    getReceptionistByIdService,
    getAllReceptionistsService,
    deleteReceptionistService
};
