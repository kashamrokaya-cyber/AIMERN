const express = require('express')
const app = express()
const sequelize = require('./config/connection')
const { connectDb } = require('./config/index');
const authRouter = require('./features/auth/auth.routes');
const doctorRouter = require('./features/doctor/doctor.route');
const patientRouter = require('./features/patient/patient.route');
const receptionistRouter = require('./features/receptionist/receptionist.route');
const departmentRouter = require('./features/department/department.route');
const appointmentRouter = require('./features/appointments/appointment.route');


app.use(express.json());
connectDb()




app.use('/api/auth',authRouter);
app.use('/doctor',doctorRouter)
app.use('/patient',patientRouter)
app.use('/receptionist',receptionistRouter)
app.use('/department', departmentRouter)
app.use('/appointment',appointmentRouter)



const port = process.env.PORT || 5000


app.listen(port, () => {
    console.log(`Example app listening on port ${port}!`);
})