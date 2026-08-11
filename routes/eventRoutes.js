const express = require('express');

const router = express.Router();

const { addEvent , getEvents , getEventById , updateEvent , deleteEvent , getUpcomingEvents} = require('../controllers/eventControllers');

router.post('/', addEvent);

router.get('/', getEvents);

router.get('/upcoming', getUpcomingEvents);

router.get('/:id', getEventById);

router.put('/:id', updateEvent);

router.delete('/:id', deleteEvent);



module.exports = router;