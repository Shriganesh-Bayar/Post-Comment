import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CommentList = ({ postId }) => {
    const [comments, setComments] = useState([]);
    const fectchComments = async () => {
        const result = await axios.get(`http://localhost:5001/getComments/${postId}`);
        setComments(result.data);
    }

    useEffect(() => {
        fectchComments();
    }, []);

    const renderedList = comments.map(comment => {
        return <li key = {comment.id}>
            {comment.content}
        </li>
    });

    return <ul>
        {renderedList}
    </ul>
};

export default CommentList;