const express = require('express')
const { randomBytes } = require('crypto')
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

const post = {};

app.get('/getPost', (req, res) => {
    res.send(post);
});

app.post('/createPost', async (req, res) => {
    const id = randomBytes(4).toString('hex')
    const title = req.body.title;
    post[id] = { id, title };
    await axios.post('http://localhost:5050/events', {
        type: 'Postcreated',
        data: {
            id,
            title
        }
    });
    res.status(200).send(post[id]);
});

app.post('/events', (req, res) => {
    console.log('Event recieved: ',  req.body.type);
    res.send({ success: true });
});

app.listen(5000, () => {
    console.log('Listening in port 5000');
})