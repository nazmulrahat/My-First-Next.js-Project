"use client"
import { createContext, useState } from "react"


export const CartContext = createContext()
export default function CartProvider ({children}){
const [cart,setCart]= useState([])
const handleAddCart = (item )=>{
setCart([...cart,item])
}


return (

<CartContext.Provider value={{cart,setCart,handleAddCart}}>
  {children}
</CartContext.Provider>

)





}