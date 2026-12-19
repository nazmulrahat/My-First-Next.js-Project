import React from 'react'


export default function PostCard({post}) {
  
  return (
    <div className='bg-blue-400 rounded-xl duration-300 flex justify-center items-center hover:bg-blue-500 p-2 w-75 h-18 cursor-pointer' >
<p className='text-sm text-center text-white'>{post.title}</p>


    </div>
  )
}
