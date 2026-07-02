const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../users/user.model');


//for register User
const registerService = async ({ name, email, password, roles }) => {
    //step 1 check email exist or not
    // console.log(name, email, password, roles)
    const hashPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
        name,
        email,
        password: hashPassword,
        roles: roles || 'patient'
    })

    //Always token is created after when user is created or registered

    //token ko code lekhnee
    //sign ko matlab token create garera userlai dine kaam 
    const token = jwt.sign({
        id: user.id,
        roles: user.roles
    },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        })

    return { user, token }


}


//for LoginUser
const loginService = async ({ email, password }) => {
    //email is already in db or not

    const user = await User.findOne({
        where: {
            email: email
        }
    })

    if (!user) {
        const error = new Error('User not found')
        error.status = 404
        throw error
    }
    //password matched 
    const isMatchedPassword = await bcrypt.compare(password, user.password)
    if (!isMatchedPassword) {
        const error = new Error('Please check your email or password')
        error.status = 401
        throw error
    }



    //access token and refresh token 
    const accessToken = jwt.sign(
        {
            id: user.id,
            roles: user.roles
        },
        process.env.JWT_ACCESS_TOKEN,
        {
            expiresIn: process.env.JWT_ACCESS_EXPIRES_IN
        }

    )


    // //refresh token 
    const refreshToken = jwt.sign(
        {
            id: user.id

        },
        process.env.JWT_REFRESH_TOKEN,
        {
            expiresIn: process.env.JWT_REFRESH_EXPIRES_IN
        }
    )

    // save refresh token to user record
    await user.update({ refreshToken })

    //password exclude
    // const { password: _, ...userData } = user.toJSON()
    const userData = user.toJSON();
    // console.log(userData)
    delete userData.password//we don't send data in response
    delete userData.refreshToken
    return {
        
      accessToken,
        refreshToken,
        user: userData
    }


}
module.exports = { registerService, loginService }