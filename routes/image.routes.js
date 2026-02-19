const express = require('express')
const router = express.Router()
const { uploadImage, downloadImage } = require('../controllers/image.controller')
const { verifyToken } = require('../controllers/verify.controller')
const multer = require('multer')
const storage = require('../helpers/image.helper')
const upload = multer({storage})

router.post('/users/upload', verifyToken, upload.single('file'), uploadImage)
router.get('/users/download/:id', verifyToken, downloadImage)


module.exports = router