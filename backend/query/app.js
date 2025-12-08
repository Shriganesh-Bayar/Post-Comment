const express = require('express');
const { randomBytes } = require('crypto');
const axios = require('axios');
const cors = require('cors');
const { title } = require('process');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const posts = {};

app.get('/getPost', (req, res) => {
    res.send(posts);
});

app.post('/events', (req, res) => {
    const { type, data } = req.body;
    if (type === 'CommentCreated') {
        const { id, content, postId } = data;
        posts[postId].comments.push({ id, content });
    } else if (type == 'Postcreated') {
        const { id, title } = data;
        posts[id] = { id, title, comments: [] };
    }
    console.log(posts);
    res.send({ success: true });
});

app.listen(5002, () => {
    console.log("Query Service listening in port 5002....");
});