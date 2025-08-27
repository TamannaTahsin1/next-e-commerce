'use client'
import React, { useState } from 'react';
import { RiGridFill } from "react-icons/ri";
import { categories } from "@/lib/Data/CategoryData";
import Image from 'next/image';
import { IoMdClose } from 'react-icons/io';
const CategoryModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
			<div>
				{/* button  */}
				<div className="space-y-1 flex flex-col items-center text-gray-100 capitalize px-0" onClick={() => setIsOpen(true)}>
					<span className="">
						<RiGridFill className="text-base sm:text-2xl" />
					</span>
				</div>
				{/* body  */}
				<div className="w-full h-full relative">
					<div onClick={() => setIsOpen(false)} className={` ${isOpen ? "visible" : "invisible"} fixed inset-0  bg-black/50 h-screen z-[9998]`}></div>
					<div className={`w-[300px] fixed top-0 ${isOpen ? "right-0" : " -right-[500px]"} duration-300 h-screen bg-white p-6 z-[9999]`}>
						<div className="justify-between flex item-center mb-10 ">
							<h3 className="font-semibold text-2xl">Categories</h3>
							<IoMdClose onClick={() => setIsOpen(false)} className="text-2xl" />
						</div>
						<div className="">
							{categories.slice(0, 10)?.map((category, idx) => (
								<div className="flex items-center gap-2 border-b cursor-pointer py-2 " key={idx}>
									<Image className="w-[20px]" src={category?.icon} alt="banner" />
									<p className="text-sm">{category?.title}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		);
};

export default CategoryModal;