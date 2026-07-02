
const { registerService, loginService } = require('./auth.services');

//registerUser 
const registerUser = async (req, res) => {

    try {

        const { user, accessToken, token } = await registerService(req.body);

        return res.status(201).json({
            success: true,
            message: "user created successfully",
            data: { user, token, accessToken }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal error", error
        })
    }


}



//login
const loginUser = async (req, res) => {
    try {
        // accessToken, refreshToken,
        // console.log(req.body)
        const { user,refreshToken, accessToken} = await loginService(req.body)

        //refresh token in cookie for security
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        })
        return res.status(200).json({
            success: true,
            message: "login successfully",
            data: {
                user,
                accessToken


            }
        })



    } catch (error) {
        const status = 500
        const message = error.message || 'Internal error'
        return res.status(status).json({
            success: false,
            message,

        })
    }
}

module.exports = { registerUser, loginUser }