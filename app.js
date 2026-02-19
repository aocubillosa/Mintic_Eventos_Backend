const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const path = require('path')
const { use } = require('./routes/user.routes')

const app = express()
app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))
app.use('/uploads', express.static(path.join(__dirname, '/uploads')))

app.use(require('./routes/user.routes'))
app.use(require('./routes/event.routes'))
app.use(require('./routes/image.routes'))

module.exports = app