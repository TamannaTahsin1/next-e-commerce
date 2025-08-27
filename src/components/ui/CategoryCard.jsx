'use client'
import { useToast } from "@/components/ui/use-toast";
import { addToCart } from '@/redux/features/cartSlice';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { CiHeart } from "react-icons/ci";
import { IoMdHeart } from "react-icons/io";
import { IoStarSharp } from "react-icons/io5";
import { MdAddShoppingCart } from "react-icons/md";
import { useDispatch } from 'react-redux';

const CategoryCard = ({ data }) => {
    const dispatch = useDispatch();
    const { toast } = useToast();
    const { id, image, title, rating, price, originalPrice, sizes } = data;
    const [favorite, setFavorite] = useState(false);

    const handleAddToCart = () => {
        dispatch(addToCart(data))
        toast({
            variant: "success",
            title: `Item  was added to the cart`,
        });
    };
    return (
        <div className="max-w-[300px] group bg-white border cursor-pointer space-y-4 pb-6 rounded-lg overflow-hidden">
            {/* product image */}
            <div className="relative  h-[220px] ">
                <div className="h-full w-full relative">
                    <Image className="w-full h-[220px] mx-auto z-20 relative" src={image} alt="p1" />
                </div>
                <div className="absolute bg-white top-1 right-1 p-1 rounded-full  z-30">
                    {favorite ? (
                        <IoMdHeart onClick={() => setFavorite(!favorite)} className=" bg-white rounded-full text-[25px] cursor-pointer" />
                    ) : (
                        <CiHeart onClick={() => setFavorite(!favorite)} className="text-[25px] cursor-pointer" />
                    )}
                </div >
                {/* add to cart */}
                <div className="absolute w-full bottom-0 z-30 duration-300 bg-gray-600/60 opacity-0 group-hover:opacity-100  group-hover:bottom-0">
                    <h1 onClick={() => handleAddToCart()} className=" text-white p-2 text-center flex justify-center items-center gap-1"> <MdAddShoppingCart className="text-lg" /> Add to cart</h1>
                </div>
            </div>

            <Link className="space-y-3" href={`/product/${id}`}>
                {/* title ,desc,rating  */}
                <div className=" px-4 pt-2">
                    <h5 className="text-slate-700 font-semibold ">{title}</h5>
                </div>
            </Link>
        </div>
    );
};

export default CategoryCard;