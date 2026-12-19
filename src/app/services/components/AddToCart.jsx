"use client";
import { CartContext } from "@/app/Hooks/AddCardContext";
import React, { useContext } from "react";

export default function AddToCart({ data }) {
  const dataContext = useContext(CartContext);
  const { cart, setCart } = dataContext;

  const handleAddCart = () => {
    const item = {
      id: data.id,
      name: data.name,
      price: data.price,
      image: data.image,
    };
    setCart([...cart, item]);

    alert(`${data.name} added to cart`);
  };
  return (
    <button
      onClick={() => {
        handleAddCart();
      }}
      type="button"
      className="bg-green-500 text-white px-5 rounded cursor-pointer hover:bg-green-600 duration-200 py-1"
    >
      <span></span>Add to Cart
    </button>
  );
}
