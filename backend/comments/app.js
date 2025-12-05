const express = require('express');
const { randomBytes } = require('crypto');
const axios = require('axios');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const comments = {};

app.get('/getComments/:id', (req, res) => {
    res.send(comments[req.params.id] || []);
});

app.post('/createComments/:id', async (req, res) => {
    const id = randomBytes(4).toString('hex');
    const { content } = req.body;
    const comment = comments[req.params.id] || [];
    comment.push({ id: id, content });
    comments[req.params.id] = comment;
    await axios.post('http://localhost:5050/events', {
        type: 'CommentCreated',
        data: {
            id: id,
            content,
            postId: req.params.id
        }
    });
    res.status(200).send(comment);
});

app.post('/events', (req, res) => {
    console.log('Event recieved: ', req.body.type);
    res.send({ success: true });
});


app.listen(5001, () => {
    console.log("Comment Service is listening in port 5001...");
});

