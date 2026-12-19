"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'


export default function Navbar() {

  const pathName = usePathname()
  const NavItems = [
    {name:"Home" , path:"/"},
    {name:"Posts" , path:"/posts"},
    {name:"Meals" , path:"/meals"},
    {name:"About" , path:"/about"},
    {name:"Services" , path:"/services"},
    {name:"All Services Carts" , path:"/carts"},
  ]
return (

<nav className='bg-white sticky z-50 top-0 border-b'>

<ul className='flex justify-around px-10 my-3 '>

{
  NavItems.map((item)=>{
    return (
      <Link key={item.name} href={item.path}><li className={`${pathName == item.path ? "text-blue-500 font-bold" : ""}`}>{item.name}
      </li></Link>
    )
  })
}

</ul>


</nav>



  )
}
