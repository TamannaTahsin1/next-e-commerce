"use client";
import { cartDecrement, cartIncrement, removeFromCart } from "@/redux/features/cartSlice";
import { MinusIcon, PlusIcon } from "lucide-react";
import Image from "next/image";
import { IoRemoveCircle } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import ProductColor from "../Pages/Products/ProductDetails/ProductColor";
import ProductSize from "../Pages/Products/ProductDetails/ProductSize";


const CartDetailsCard = ({ item }) => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cartState);
    const existingItemIndex = cartItems.items.findIndex((per) => per?.id === item?.id);
    // Calculate the subtotal for the current item
    const subtotal = item.price * cartItems.items[existingItemIndex]?.quantity;
    return (
        <div className="grid grid-cols-8 place-items-start gap-8 border-b cursor-pointer p-3 w-full border">
            <Image className="size-[70px]" src={item?.image} alt="banner" />
            <p className="text-sm">{item?.title}</p>
            <ProductSize dropDownClassName="w-24" />
            <ProductColor dropDownClassName="w-24"/>
            <div className="flex border p-1 items-center gap-4">
                <button variant="outline" size="icon" onClick={() => dispatch(cartDecrement(item.id))} disabled={cartItems.items[existingItemIndex]?.quantity === 1}>
                    <MinusIcon className="h-4 w-4" />
                    <span className="sr-only">Decrease quantity</span>
                </button>
                <p className="w-10 text-center h-6 border border-gray-400 rounded-md" >{cartItems.items[existingItemIndex]?.quantity} </p>

                <button variant="outline" size="icon" onClick={() => dispatch(cartIncrement(item.id))}>
                    <PlusIcon className="h-4 w-4  " />
                    <span className="sr-only">Increase quantity</span>
                </button>
            </div>
            <p className="text-sm">{item?.price}</p>
            <p>{subtotal.toFixed(2)}</p> {/* Display the calculated subtotal */}
            <button onClick={() => dispatch(removeFromCart(item.id))}>
                <IoRemoveCircle className="text-2xl text-primary" />
            </button>
        </div>
    );
};

export default CartDetailsCard;