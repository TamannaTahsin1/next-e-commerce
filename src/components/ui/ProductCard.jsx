'use client'
import React from 'react';
import p1 from '@/assets/ProductImage/p1.webp'
import Image from 'next/image';
import Rating from './Rating';
import { CiHeart } from "react-icons/ci";
import { IoEyeOutline } from "react-icons/io5";
import { MdAddShoppingCart } from "react-icons/md";
import { useState } from 'react';
import { IoMdHeart } from "react-icons/io";
import { IoStarSharp } from "react-icons/io5";
import { useToast } from "@/components/ui/use-toast";
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/features/cartSlice';
import ProductModal from "@/components/AllModals/ProductModal";


const ProductCard = ({ data }) => {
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
			<div className="relative  h-[220px] flex items-center">
				<div className="h-full w-full relative">
					<Link href={`/product/${id}`}>
						<Image className="w-full h-[220px] mx-auto z-20 relative" src={image} alt="p1" />
					</Link>
					<div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50  duration-300 "></div>
				</div>

				<div className="absolute grid grid-rows-2 lg:grid-rows-3 z-30 place-items-center duration-300 bg-gray-200/60 lg:opacity-0 lg:group-hover:opacity-100  h-[50%] right-0  p-2 top-0 lg:-right-[200px] lg:group-hover:right-0">
					{favorite ? (
						<IoMdHeart onClick={() => setFavorite(!favorite)} className="text-[25px] cursor-pointer" />
					) : (
						<CiHeart onClick={() => setFavorite(!favorite)} className="text-[25px] cursor-pointer" />
					)}
					<div className="hidden lg:block ">
						<ProductModal />
					</div>

					<MdAddShoppingCart onClick={() => handleAddToCart()} className="text-[25px] z-30 cursor-pointer" />
				</div>
				<div className="flex absolute  gap-1 z-20 bottom-3 left-4 font-medium">
					<p className="text-yellow-500 ">{rating}</p>
					<IoStarSharp className="text-[20px] text-yellow-500" />
				</div>
			</div>
			<Link className="space-y-3" href={`/product/${id}`}>
				{/* title ,desc,rating  */}
				<div className=" px-4 pt-2">
					<h5 className="text-slate-700 font-semibold ">{title}</h5>
				</div>
				{/* price  */}
				<div className="px-4">
					<div className="flex items-center justify-center gap-1">
						<p className="text-slate-700 font-bold text-lg">${price}</p>
						<p className="text-red-600 line-through text-sm">${originalPrice}</p>
					</div>
				</div>
				{/* size  */}
				<div className="px-4 grid grid-cols-5 ">
					{/* border divide-x-2 */}
					{sizes?.map((size, idx) => (
						<p key={idx} className="text-slate-700 font-bold border px-4  py-2 hover:scale-110 duration-300 hover:text-primary">
							{size}
						</p>
					))}
				</div>
			</Link>
		</div>
	);
};

export default ProductCard;