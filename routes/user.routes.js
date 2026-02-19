const express = require('express')
const router = express.Router()
const { login, register, findUserByUser, getUserById, updateUser, changePassword } = require('../controllers/user.controller')
const { verifyToken } = require('../controllers/verify.controller')

router.post('/login', login)
router.post('/register', register)
router.post('/users', findUserByUser)
router.get('/users/:id', verifyToken, getUserById)
router.put('/users/:id', verifyToken, updateUser)
router.put('/users/change-pass/:id', verifyToken, changePassword)

module.exports = router