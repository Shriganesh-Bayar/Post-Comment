const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.post('/events', (req, res) => {
    const event = req.body;
    console.log(event);
    axios.post('http://localhost:5000/events', event);
    axios.post('http://localhost:5001/events', event);
    // axios.post('http://localhost:5002/events', event);
    res.send({ success: true });
});

app.listen(5050, () => {
    console.log("Event bus is listening at port 5050..");
});