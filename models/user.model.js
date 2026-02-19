const { Schema, model } = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new Schema({
    nombres: {
        type: String,
        required: true,
    },
    apellidos: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    fecha: {
        type: Date,
        default: new Date()
    }
})

userSchema.methods.encryptPassword = async password => {
    const salt = await bcrypt.genSalt(10)
    return bcrypt.hash(password, salt)
}

userSchema.methods.confirmPassword = function(password) {
    return bcrypt.compare(password, this.password)
}

module.exports = model('usuarios', userSchema)