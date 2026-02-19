const express = require('express')
const router = express.Router()
const { getLastEvents, addEvent, getEventById, getEventsByOwner, getAllEvents, updateEvent, deleteEvent } = require('../controllers/event.controller')
const { verifyToken } = require('../controllers/verify.controller')

router.get('/', getLastEvents)
router.post('/events', verifyToken, addEvent)
router.get('/events/:id', verifyToken, getEventById)
router.get('/events', verifyToken, getEventsByOwner)
router.get('/all-events', verifyToken, getAllEvents)
router.put('/events/:id', verifyToken, updateEvent)
router.delete('/events/:id', verifyToken, deleteEvent)

module.exports = router