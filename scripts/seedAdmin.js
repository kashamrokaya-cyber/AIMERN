const bcrypt = require('bcrypt');
const User = require('../features/users/user.model');
const sequelize = require('../config/connection');

async function seedAdmin() {
    try {
        // Authenticate and sync the database if necessary
        await sequelize.authenticate();
        console.log('Database connected...');

        const email = 'admin@example.com';
        const password = 'password123';
        
        // Check if admin already exists
        const existingAdmin = await User.findOne({ where: { email } });
        if (existingAdmin) {
            console.log(`Admin with email ${email} already exists.`);
            process.exit(0);
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create the admin user
        const admin = await User.create({
            name: 'Super Admin',
            email: email,
            password: hashedPassword,
            roles: 'admin'
        });

        console.log('Admin user seeded successfully:');
        console.log(`Email: ${admin.email}`);
        console.log(`Password: ${password}`); // The plain password for reference
        process.exit(0);
    } catch (error) {
        console.error('Error seeding admin:', error);
        process.exit(1);
    }
}

seedAdmin();
