'use client';
import { useState } from 'react';
import { IoEyeOutline } from 'react-icons/io5';
import { MdClose } from "react-icons/md";
import ProductDetails from '../Pages/Products/ProductDetails/ProductDetails';
import img1 from "../../assets/ProductDetails/img1.png";
import Image from 'next/image';

const ProductModal = () => {
    const [openModal, setOpenModal] = useState(false);

    return (
			<div className="">
				<button onClick={() => setOpenModal(true)} className="text-[25px] cursor-pointer">
					<IoEyeOutline />
				</button>
				<div
					onClick={() => setOpenModal(false)}
					className={`fixed  overflow-y-auto w-screen ${
						openModal ? "visible opacity-100" : "invisible opacity-0"
					} inset-0 grid place-items-center bg-black/20 backdrop-blur-sm duration-100 dark:bg-transparent`}>
					<div
						onClick={(e_) => e_.stopPropagation()}
						className={`absolute z-[9999]  rounded-lg bg-white p-6 drop-shadow-lg dark:bg-zinc-900 dark:text-white ${openModal ? "opacity-1 duration-300" : "scale-110 opacity-0 duration-150"}`}>
						<MdClose onClick={() => setOpenModal(false)} className="absolute right-3 top-3 text-2xl cursor-pointer text-primary" />
						<div className="flex flex-col md:flex-row justify-center items-center gap-5">
							<div>
								<Image src={img1} alt="" />
							</div>
							<ProductDetails />
						</div>
					</div>
				</div>
			</div>
		);
};

export default ProductModal;