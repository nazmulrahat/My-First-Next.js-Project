"use client"
import { useContext } from "react"
import { CartContext } from "../Hooks/AddCardContext"

export default function AllCarts() {
const dataContext = useContext(CartContext)
const {cart} = dataContext
console.log(cart);
  return (
    <>
    <p className="text-center text-2xl font-bold">All Carts ({cart.length})</p>
    <div className="flex  flex-wrap gap-5 justify-center my-5">

        {
            cart.map((c)=>{
                return(
            
 <div  key={c.id} className="w-[300px] cursor-pointer  bg-white hover:bg-blue-500 hover:text-white duration-400 border p-4 rounded-xl">
                <img className="mb-1 h-[150px] object-cover"  height={200} width={300} src={c.image} alt={c.name} />
                <h1 className="text-center font-semibold   ">{c.name}</h1>
              </div>

                   
                )
            })
        }
    </div>
    
    
    </>
  )
}
