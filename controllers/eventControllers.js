const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "../data/events.json");
const addEvent = async (req, res) => {
    try{
        const data= await fs.promises.readFile(file,"utf-8");
    
    const events =  JSON.parse(data);

    const {EventID, EventName, Description, Date, StartTime, EndTime, Venue, OrganizerEmail}= req.body;

    if(!EventName || !Date || !StartTime || !EndTime || !OrganizerEmail ){
        return res.status(400).json({
            message: "Please provide all required fields."
        });
    }

    if(EndTime <= StartTime){
        return res.status(400).json({
            message: "End time must be greater then start time."
        })
    }

    if(!OrganizerEmail.includes("@")){
        return res.status(400).json({
            message: "Please provide a valid email address."
        })
    }
   
    const existingEvent = events.find(event =>
    event.EventID === EventID ||
    event.Venue === Venue &&
    event.Date === Date &&
    StartTime < event.EndTime &&
    EndTime > event.StartTime
);

    if(existingEvent){
        return res.status(400).json({
            message: "An event is already scheduled at this venue during the specified time."
        });
    }

    const newEvent ={
        EventID,
        EventName,
        Description,
        Date,
        StartTime,
        EndTime,
        Venue,
        OrganizerEmail
    }

    events.push(newEvent);

    await fs.promises.writeFileSync(file, JSON.stringify(events, null, 2),"utf-8");

    res.status(201).json({
        message: "Event added successfully.",
        event: newEvent
    })
}
catch(error){
    console.log(error);

    res.status(500).json({
        message: "Internal server error."
    });
}
};

const getEvents = async(req, res)=> {
    try{
        const data = await fs.promises.readFile(file, "utf-8");
    
        const events = JSON.parse(data);

    res.status(200).json({
        message: "Events list generated.",
        events: events
    })
}
catch(error){
    console.log(error);
    res.status(500).json({
        message: "Internal server error."
    });
}

}


const getEventById = (req, res) => {
    const events = JSON.parse(fs.readFileSync(file, "utf-8"));

    const eventId = events.find(event => event.EventID === Number(req.params.id));

    if(!eventId){
        return res.status(404).json({
            message: "Event not found.",
            event: eventId
        });
    }

    res.status(200).json({
        message: "Event found.",
        event: eventId
    })
}

const updateEvent = (req, res) => {
    const events =JSON.parse(fs.readFileSync(file, "utf-8"));

    const eventId = events.find(event => event.EventID === Number(req.params.id));

    if(!eventId){
        return res.status(404).json({
            message: "Event not found."
        });
    }

    const {EventID,EventName, Description, Date, StartTime, EndTime, Venue, OrganizerEmail} = req.body;

    if(!EventName || !Date || !StartTime || !EndTime || !OrganizerEmail){
        return res.status(400).json({
            message: "Please fill all the required fields."
        });
    }
    if(EndTime <= StartTime){
        return res.status(400).json({
            message: "End time must be greater then start time."
        })
    }

    const existingEvent = events.find(event =>
    event.EventID === EventID ||
    event.Venue === Venue &&
    event.Date === Date &&
    StartTime < event.EndTime &&
    EndTime > event.StartTime
);

    if(existingEvent){
        return res.status(400).json({
            message: "An event id already exist or scheduled at this venue during the specified time."
        });
    }

    eventId.EventName = EventName;
    eventId.Description = Description;
    eventId.Date = Date;
    eventId.StartTime = StartTime;
    eventId.EndTime = EndTime;
    eventId.Venue = Venue;
    eventId.OrganizerEmail = OrganizerEmail;

    fs.writeFileSync(file, JSON.stringify(events, null, 2));

    res.status(200).json({
        message: "Event details updated successfully.",
        event: eventId
    })
}

const deleteEvent = (req, res) =>{
    const events = JSON.parse(fs.readFileSync(file, "utf-8"));

    const eventIndex = events.findIndex(event => event.EventID === Number(req.params.id));

    if(eventIndex === -1){
        return res.status(404).json({
            message: "Event not found."
        });
    }

    events.splice(eventIndex, 1);

    fs.writeFileSync(file, JSON.stringify(events, null, 2));

    res.status(200).send({
        message: "Event deleted successfully."
    })

}

const getUpcomingEvents = (req, res) => {
    const events = JSON.parse(fs.readFileSync(file, "utf-8"));

    const today = new Date().toISOString().split('T')[0];

    const upcomingEvents = events.filter(event => event.Date >=today);

    res.status(200).json({
        message: "Upcoming events generated successfully.",
        events: upcomingEvents
    })
}

module.exports = { addEvent , getEvents , getEventById, updateEvent, deleteEvent , getUpcomingEvents};