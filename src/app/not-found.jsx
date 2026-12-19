import Link from 'next/link'
import React from 'react'

export default function NotFoundPage() {
  return (
    <div className='justify-center items-center flex-col h-screen gap-5 flex'>
<h1 className='text animate-pulse text-5xl font-extrabold '>404 NotFound</h1>

<Link href="/"><button className='bg-blue-500 hover:bg-blue-700 text-white px-3 py-1 duration-200 rounded shadow-2xl cursor-pointer' type='button'>Back to Home</button></Link>


    </div>
  )
}
