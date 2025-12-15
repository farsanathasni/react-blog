import React from 'react'
import { Link } from 'react-router-dom'

function Blog({ blogs }) {
  return (
    <>
      <h2>All Blogs</h2>

      {blogs.map((blog,index) => (
        <div key={blog.id}>
          <Link to={"/blogs/" + index}>
            <h3>{blog.title}</h3>
          </Link>
        </div>
      ))}
    </>
  )
}

export default Blog
