const imageMethods = {}
const ImageModel = require('../models/image.model')

imageMethods.uploadImage = async(req, res) => {
    const userId = req.userId
    const findImage = await ImageModel.findOne({'owner': userId})
    if (findImage) {
        await ImageModel.findByIdAndDelete(findImage._id)
    }
    const {file} = req
    const image = new ImageModel({
        name: file.filename,
        url: 'http://localhost:3001/uploads/' + file.filename,
        'owner': userId
    })
    image.save()
    return res.json({
        status: true,
        events: image
    })
}

imageMethods.downloadImage = async(req, res) => {
    const userId = req.userId
    const image = await ImageModel.findOne({'owner': userId})
    return res.json({
        status: true,
        events: image
    })
}

module.exports = imageMethods