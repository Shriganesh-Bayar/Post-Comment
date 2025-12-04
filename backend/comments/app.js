const express = require('express');
const { randomBytes } = require('crypto');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const comments = {};

app.get('/getComments/:id', (req, res) => {
    res.send(comments[req.params.id] || []);
});

app.post('/createComments/:id', (req, res) => {
    const id = randomBytes(4).toString('hex');
    const { content } = req.body;
    const comment = comments[req.params.id] || [];
    comment.push({ id: id, content });
    console.log(comment);
    comments[req.params.id] = comment;
    res.status(200).send(comment);
});

app.listen(5001, () => {
    console.log("Comment Service is listening in port 5001...");
});

