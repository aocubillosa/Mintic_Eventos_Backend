const { Schema, model } = require('mongoose')

const imageSchema = new Schema({
    name: String,
    url: String,
    owner: String
})

module.exports = model('imagenes', imageSchema)