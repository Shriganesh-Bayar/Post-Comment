import React from 'react';
import Form from './components/Form.jsx'
import PostList from './components/PostList.jsx'

function App() {
  return (
    <>
      <h1>Create Post</h1>
      <Form />
      <hr />
      <div>Posts</div>
      <PostList />
    </>
  )
}

export default App;
