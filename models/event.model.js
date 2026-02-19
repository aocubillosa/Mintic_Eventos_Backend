const { Schema, model } = require('mongoose')

const eventSchema = new Schema({
    fechaCorta: String,
    deporte: String,
    equipo1: String,
    marcador1: Number,
    equipo2: String,
    marcador2: Number,
    fechaLarga: Date,
    owner: String
})

module.exports = model('eventos', eventSchema)