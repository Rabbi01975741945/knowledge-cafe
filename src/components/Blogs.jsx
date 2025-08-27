import React, { useEffect, useState } from 'react'
import Blog from './Blog';

const Blogs = ({handleBookmarks, handleReading}) => {
    const [blogs, setBlogs] = useState([]);
    useEffect(() => {
        fetch('data.json')
        .then(res => res.json())
        .then(data => setBlogs(data))
    },[]);
  return (
    <div className='max-w-2/3 border w-full p-4 rounded-md border-gray-300'>
        {
            blogs.map(blog => <Blog handleReading={handleReading} key={blog.id} blog={blog} handleBookmarks={handleBookmarks}></Blog>)
        }
    </div>
  )
}

export default Blogs