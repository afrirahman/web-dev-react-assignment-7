import React from 'react';
import Blog from './Blog';
import { useEffect, useState } from 'react'

const Blogs = ({handleCart , handleBidPrice , addCarts}) => {
      const [blogs,setBlogs] = useState([]);
  
useEffect(() =>{
  fetch("data.json")
  .then(res => res.json())
  .then(data => setBlogs(data))
}, [])

    return (
        <div>
            {
                blogs.map((blog) => <Blog handleCart={handleCart} handleBidPrice={handleBidPrice}
                addCarts={addCarts} 
                blog={blog} key={blog.id}></Blog>)
            }
        </div>
    );
};

export default Blogs;