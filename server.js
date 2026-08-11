const express = require("express");

const eventRoutes = require("./routes/eventRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) =>{
    res.json({
        message: "Welcome to the Event Management API"
    });
});

app.use("/api/events", eventRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found."
    });
})

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});