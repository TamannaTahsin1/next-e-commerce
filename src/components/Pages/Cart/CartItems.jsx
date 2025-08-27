'use client'
import Button from '@/components/ui/Button';
import CartDetailsCard from '@/components/ui/CartDetailsCard';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BsCart } from 'react-icons/bs';

import { useSelector } from "react-redux";

const CartItems = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [cartItems, setCartItems] = useState(null);
    const cartDependency = useSelector((state) => state.cartState);

    useEffect(() => {
        const cartItemString = localStorage.getItem("cartItem");
        if (cartItemString) {
            const parsedCartItems = JSON.parse(cartItemString);
            setCartItems(parsedCartItems);
        }
    }, [cartDependency]);

    const totalPrice = cartItems?.items.reduce((sum, item) => sum + item?.price, 0);
    return (
        <div className='space-y-5'>
            {/* body  */}

            <h3 className='text-lg font-semibold'>Your Cart</h3>
            <div className="w-full duration-300 bg-white p-6">
                {/* table head */}
                <div className="grid grid-cols-8 place-items-start gap-8 cursor-pointer p-3 font-semibold w-full ">
                    <h1>Product</h1>
                    <h1>Name</h1>
                    <h1>Size</h1>
                    <h1>Color</h1>
                    <h1>Quantity</h1>
                    <h1>Price</h1>
                    <h1>Subtotal</h1>
                    <h1>Actions</h1>
                </div>
                <div className="overflow-auto">
                    {cartItems?.items?.map((item, idx) => (
                        <CartDetailsCard key={idx} item={item} isOpen={isOpen} />
                    ))}
                </div>
                <div className="bg-primary text-white px-6 py-3">
                    <p className="text-sm text-end font-medium">Total : ${totalPrice}</p>
                </div>
            </div>
            {/* button */}
            <div className='flex justify-between items-center'>
                <Link href="/"><Button className="bg-transparent border border-primary text-primary">Return to shop</Button></Link>
                <Link href="/checkout"> <Button>Checkout</Button></Link>
            </div>

        </div>
    );
};

export default CartItems;