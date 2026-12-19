"use cache";
import React from 'react'
import PostCard from './components/PostCard'
import Link from 'next/link'
export  const getPosts = async ()=>{
    const res = await fetch("https://jsonplaceholder.typicode.com/posts")
const postData = await res.json()
return postData
}

export default async function PostPage() {


const data = await getPosts()

  return (
    <div>
<h1 className='text-center font-bold'>All posts</h1>

<div className='flex flex-wrap justify-center my-5 gap-6'>

{
 data.map((post)=>{
      return (
          <Link href={`/posts/${post.id}`} key={post.id}>
          <PostCard  post={post}>
        
        </PostCard>
          </Link>
      )
    })
}



</div>





    </div>
  )
}
