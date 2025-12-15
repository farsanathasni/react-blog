import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import CreateBlog from './CreateBlog'
import Blog from './Blog'
import BlogDetails from './BlogDetails'

function App() {
  const [blogs, setBlogs] = useState([])

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/createblog" />} />
        <Route path="/createblog" element={<CreateBlog blogs={blogs} setBlogs={setBlogs} />} />
        <Route path="/blogs" element={<Blog blogs={blogs} />}/>
        <Route path="/blogs/:id" element={<BlogDetails blogs={blogs} />}/>

      </Routes>
    </BrowserRouter>
  )
}

export default App
