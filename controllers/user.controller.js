const userMethods = {}
const UserModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
require('dotenv').config()

userMethods.login = async(req, res) => {
    const {username, password} = req.body
    const user = await UserModel.findOne({username: username})
    if (!user) {
        return res.json({
            auth: false,
            message: 'Username or password incorrect'
        })
    }
    const autenticate = await user.confirmPassword(password)
    if (!autenticate) {
        return res.json({
            auth: false,
            message: 'Username or password incorrect'
        })
    }
    const token = jwt.sign(user._id.toString(), process.env.SECURITY_KEY)
    if (!token) {
        return res.json({
            auth: false,
            message: 'There was a problem, try it again'
        })
    }
    return res.json({
        auth: true,
        token: token,
        user: user
    })
}

userMethods.register = async(req, res) => {
    const {nombres, apellidos, email, username, password} = req.body
    const newUser = new UserModel({nombres, apellidos, email, username, password})
    newUser.password = await newUser.encryptPassword(password)
    newUser.save()
    return res.json({
        status: true,
        message: 'User registered successfully'
    })
}

userMethods.findUserByUser = async(req, res) => {
    const {username} = req.body
    const user = await UserModel.findOne({username: username})
    if (user) {
        return res.json({
            status: true,
            event: user.username,
            message: 'User not available'
        })
    } else {
        return res.json({
            status: false,
            event: null,
            message: 'User available'
        })
    }
}

userMethods.getUserById = async(req, res) => {
    const userId = req.params.id
    const findUser = await UserModel.findOne({_id: userId})
    return res.json({
        status: true,
        event: findUser
    })
}

userMethods.updateUser = async(req, res) => {
    const {nombres, apellidos, email} = req.body
    const userId = req.params.id
    await UserModel.findOne({_id: userId}).updateOne({$set: {nombres, apellidos, email}})
    return res.json({
        status: true,
        message: 'User update successfully'
    })
}

userMethods.changePassword = async(req, res) => {
    const {password, confirmPassword} = req.body
    const userId = req.params.id
    const user = await UserModel.findOne({_id: userId})
    if (password !== confirmPassword) {
        return res.json({
            auth: false,
            message: 'Passwords do not match'
        })
    }
    const newPass = await user.encryptPassword(password)
    await UserModel.findOne({_id: userId}).updateOne({$set: {password: newPass}})
    return res.json({
        status: true,
        message: 'Password changed successfully'
    })
}

module.exports = userMethods