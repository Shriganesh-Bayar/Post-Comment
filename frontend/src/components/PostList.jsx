import React, { useState, useEffect } from 'react';
import FormComment from './FormComment';
import CommentList from './CommentList';
import axios from 'axios';

const PostList = () => {
    const [posts, setPosts] = useState({});
    const fectchPost = async () => {
        const result = await axios.get('http://localhost:5002/getPost')  
        setPosts(result.data);
    };
    useEffect(() => {
        fectchPost();
    }, []);
    const renderPost = Object.values(posts).map(post => {
        return <div key = {post.id}>
            <h3>
                {post.title}
            </h3>
            <CommentList comments={post.comments} />
            <FormComment postId={post.id} />
            <hr />
        </div>
    });
    return <div>
        {renderPost}
    </div>
};

export default PostList;