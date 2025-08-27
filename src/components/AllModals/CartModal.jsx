'use client'
import { useEffect, useState } from 'react';
import { BsCart } from 'react-icons/bs';
import { IoMdClose } from "react-icons/io";
import CartCard from '../ui/CartCard';
import { useSelector } from "react-redux";
import Link from 'next/link';
const CartModal = () => {
   
     const [isOpen, setIsOpen] = useState(false);
	 const [cartItems, setCartItems] = useState(null); // Use state for cartItems
	 const cartDependency = useSelector((state) => state.cartState);

		useEffect(() => {
			const cartItemString = localStorage.getItem("cartItem");
			if (cartItemString) {
				const parsedCartItems = JSON.parse(cartItemString);
				setCartItems(parsedCartItems); // Update state with parsed items
			}
		}, [cartDependency]); 

		let totalPrice = 0;
		if(cartItems) {

		// Use reduce to accumulate the total price
		totalPrice = cartItems.items?.reduce((acc, each) => {
		const subTotal = each.quantity * each.price; // Ensure 'quantity' and 'price' are spelled correctly
		return acc + subTotal;
		}, 0);
		}
		
    
	
    return (
			<div>
				{/* button  */}
				<div className="space-y-1 flex flex-col items-center text-gray-100  capitalize px-0" onClick={() => setIsOpen(true)}>
					<span className=" relative">
						<span className=' size-5 bg-primary absolute -top-3 -right-2 grid place-items-center text-sm rounded-full '>{cartItems?.totalItem ? cartItems?.totalItem : 0}</span>
						<BsCart className="text-base sm:text-2xl" />
					</span>
				</div>
				{/* body  */}
				<div className="w-full h-full relative">
					<div onClick={() => setIsOpen(false)} className={` ${isOpen ? "visible" : "invisible"} fixed inset-0  bg-black/50 h-screen z-[9998]`}></div>
					<div className={`max-w-[350px] w-full flex flex-col  fixed top-0 ${isOpen ? "right-0" : " -right-[500px]"} duration-300 h-screen bg-white p-6 z-[9999]`}>
						<div className=" max-h-[70vh] h-full">
						<div className="justify-between flex item-center mb-10 ">
							<h3 className="font-semibold text-2xl">Your Cart</h3>
							<IoMdClose onClick={() => setIsOpen(false)} className="text-2xl" />
						</div>
						<div className=" overflow-auto h-full">
							{cartItems?.items?.map((item, idx) => (
								<CartCard key={idx} item={item} isOpen={isOpen} />
							))}
						</div>
						</div>

						<div className=" text-white flex items-end h-[30vh]  w-full">
							<Link href="/checkout" className="text-sm font-medium px-6 py-3 bg-primary w-full">
								Place Order
							</Link>
							<p className="text-sm font-medium px-6 py-3 bg-primary/70  w-full">Total : ${totalPrice}</p>
						</div>
					</div>
				</div>
			</div>
		);
};

export default CartModal;