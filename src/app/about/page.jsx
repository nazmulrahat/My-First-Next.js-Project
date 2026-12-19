import Link from 'next/link'
import React from 'react'

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-4 justify-center items-center h-screen">

<h1 className="text-4xl font-bold text-center">This is About Page</h1>
<Link href="/about/newabout">
<button className='px-3 py-1 bg-blue-500 text-white rounded  cursor-pointer hover:bg-blue-600 duration-200'>Go inside of this About page</button></Link>

</div>
  )
}
