const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, path.join(__dirname, '../uploads'))
    },
    filename: function(req, file, cb) {
        const userId = req.userId
        const ext = 'png'
        cb(null, `${userId}.${ext}`)
    }
})

module.exports = storage