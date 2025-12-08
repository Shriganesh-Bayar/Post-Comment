import React, { useState, useEffect } from 'react';

const CommentList = ({ comments }) => {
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