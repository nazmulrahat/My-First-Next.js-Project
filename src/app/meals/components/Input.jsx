"use client"
import { usePathname, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

export default function Input() {
    const [search,setSearch] = useState([])
    const pathname = usePathname()

    const router = useRouter()
    useEffect(()=>{
      const searchQuery = {search}
      const urlQueryParam = new URLSearchParams(searchQuery)
      const url = `${pathname}?${urlQueryParam}`
     
      router.push(url)
    },[search])
  return (
    <div>
        <input placeholder='Search Meal' className='border text-center text-black rounded' value={search} onChange={(e)=> setSearch(e.target.value)} type="text"  />
    </div>
  )
}
 