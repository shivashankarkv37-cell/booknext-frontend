import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const CartContext=createContext(); const get=()=>JSON.parse(localStorage.getItem('booknest-cart')||'[]');
export function CartProvider({children}){const [cart,setCart]=useState(get); useEffect(()=>localStorage.setItem('booknest-cart',JSON.stringify(cart)),[cart]);
 const addToCart=(book,quantity=1)=>setCart(c=>{const x=c.find(i=>i.id===book.id);return x?c.map(i=>i.id===book.id?{...i,quantity:i.quantity+quantity}:i):[...c,{...book,quantity}]});
 const removeFromCart=id=>setCart(c=>c.filter(i=>i.id!==id)); const increaseQuantity=id=>setCart(c=>c.map(i=>i.id===id?{...i,quantity:i.quantity+1}:i)); const decreaseQuantity=id=>setCart(c=>c.map(i=>i.id===id?{...i,quantity:i.quantity-1}:i).filter(i=>i.quantity));
 const value=useMemo(()=>({cart,addToCart,removeFromCart,increaseQuantity,decreaseQuantity,clearCart:()=>setCart([]),cartTotal:cart.reduce((s,i)=>s+i.price*i.quantity,0),cartCount:cart.reduce((s,i)=>s+i.quantity,0)}),[cart]); return <CartContext.Provider value={value}>{children}</CartContext.Provider>}
export const useCart=()=>useContext(CartContext);
