const eventMethods = {}
const EventModel = require('../models/event.model')

eventMethods.getLastEvents = async(req, res) => {
    const events = await EventModel.find().sort({'fechaLarga': -1}).limit(10)
    return res.json({
        status: true,
        events: events
    })
}

eventMethods.addEvent = async(req, res) => {
    const {fechaCorta, deporte, equipo1, marcador1, equipo2, marcador2, fechaLarga} = req.body
    const userId = req.userId
    const newEvent = new EventModel({fechaCorta, deporte, equipo1, marcador1, equipo2, marcador2, fechaLarga, 'owner': userId})
    newEvent.save()
    return res.json({
        status: true,
        message: 'Event added successfully'
    })
}

eventMethods.getEventById = async(req, res) => {
    const eventId = req.params.id
    const findEvent = await EventModel.findOne({_id: eventId})
    return res.json({
        status: true,
        events: findEvent
    })
}

eventMethods.getEventsByOwner = async(req, res) => {
    const userId = req.userId
    const events = await EventModel.find({'owner': userId}).sort({'fechaLarga': -1})
    return res.json({
        status: true,
        events: events
    })
}

eventMethods.getAllEvents = async(req, res) => {
    const events = await EventModel.find().sort({'fechaLarga': -1})
    return res.json({
        status: true,
        events: events
    })
}

eventMethods.updateEvent = async(req, res) => {
    const {fechaCorta, deporte, equipo1, marcador1, equipo2, marcador2, fechaLarga} = req.body
    const eventId = req.params.id
    await EventModel.findOne({_id: eventId}).updateOne({$set: {fechaCorta, deporte, equipo1, marcador1, equipo2, marcador2, fechaLarga}})
    return res.json({
        status: true,
        message: 'Event update successfully'
    })
}

eventMethods.deleteEvent = async(req, res) => {
    const eventId = req.params.id
    await EventModel.findByIdAndDelete(eventId)
    return res.json({
        status: true,
        message: 'Event remove successfully'
    })
}

module.exports = eventMethods