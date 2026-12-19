
export const instant = false;
import React from 'react'
import { getPosts } from '../page'
import Link from 'next/link';

export default async function PostDetailsPage({params}) {
    const {id} = await params
  const data = await  getPosts()
  const  singlePost = data.find(d => d.id == id)
  return (
    <div className='px-10 flex flex-col items-center gap-5'>

<h1 className='text-2xl font-bold text-center'>{singlePost.title}</h1>
<p>{singlePost.body}</p>
<Link href="/posts">
<button type='button' className='bg-blue-500 text-white px-5 rounded cursor-pointer hover:bg-blue-600 duration-200 py-1'>Back</button></Link>


    </div>
  )
}
