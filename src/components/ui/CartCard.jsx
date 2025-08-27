"use client";
import React, { useEffect, useState } from "react";
import { MinusIcon, PlusIcon } from "lucide-react";
import Image from "next/image";
import { MdCancel } from "react-icons/md";
import { useDispatch } from "react-redux";
import { cartDecrement, cartIncrement,removeFromCart } from "@/redux/features/cartSlice";
import { useSelector } from "react-redux";


const CartCard = ({item}) => {
     const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cartState);
    const existingItemIndex = cartItems.items.findIndex((per) => per?.id === item?.id);
    
	
	return (
		<div className="flex justify-between items-center gap-2 border-b cursor-pointer my-3 w-full border-b border-b-gray-300  pb-2">
			<Image className="w-[80px] h-[60px]" src={item?.image} alt="banner" />
			<div>
				<p className="text-sm">{item?.title}</p>
				<div className="flex items-center gap-4">
					<button variant="outline" size="icon" onClick={() => dispatch(cartDecrement(item.id))} disabled={cartItems.items[existingItemIndex]?.quantity === 1}>
						<MinusIcon className="h-6 w-6" />
						<span className="sr-only">Decrease quantity</span>
					</button>
                    <p className="w-10 text-center h-6 border border-gray-400 rounded-md" >{cartItems.items[existingItemIndex]?.quantity} </p>
		
					<button variant="outline" size="icon" onClick={() => dispatch(cartIncrement(item.id))}>
						<PlusIcon className="h-6 w-6 border " />
						<span className="sr-only">Increase quantity</span>
					</button>
				</div>
			</div>

			<MdCancel onClick={() => dispatch(removeFromCart(item.id))} className="text-red-500 bg-white text-3xl  " />
		</div>
	);
};

export default CartCard;
