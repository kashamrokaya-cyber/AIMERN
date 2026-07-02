const dotenv = require('dotenv')
dotenv.config()
const { Sequelize } = require('sequelize')



const dbConnection = process.env.DATABASE_URL

const sequelize = new Sequelize(dbConnection, {
    dialect: 'postgres',
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        },
    },
    logging: false
})

module.exports = sequelize