import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function CreateBlog({ blogs, setBlogs }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const navigate = useNavigate()
function handleSubmit() {
  const newBlog = { id: blogs.length + 1, title, body }
  setBlogs([...blogs, newBlog])
  setTitle('')
  setBody('')
  navigate('/blogs')
}


  return (
    <>
      <h2>Create Blog</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>Submit</button>
    </>
  )
}

export default CreateBlog
