"use client";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import b1 from "../../../../../public/banner/banner1.jpg";

import Image from "next/image";

import { categories } from "@/lib/Data/CategoryData";
import Link from "next/link";

const Banner = () => {
	return (
		<div className=" w-full relative ">
			<div className=" min-h-[400px] lg:min-h-[500px] w-full mt-0.5">
				<div className="">
					{/* <div className="flex flex-col gap-5 w-[70%]">
						<h1 className="text-gray-100  max-w-[500px] heading-1 lg:leading-[60px] md:leading-[45px] leading-[40px]">HIGHEST QUALITY COLLECTION</h1>
						<p className="max-w-[430px] font-medium text-gray-400 mt-2 lg:text-base text-sm">
							Unleash your style potential with our curated fashion picks, where trend meets individuality for the modern fashionista.
						</p>
						<Button className="text-lg font-medium">Shop Now</Button>
					</div> */}

					<Swiper
						slidesPerView={1}
						autoplay={{
							delay: 2000,
							disableOnInteraction: false,
						}}
						speed={1500}
						modules={[Autoplay, Pagination, Navigation]}
						navigation
						style={{
							"--swiper-pagination-color": "white", // Change the color of the pagination bullets
							"--swiper-navigation-color": "white", // Change the color of the navigation arrows
						}}
						className=" w-full min-h-[400px] lg:min-h-[600px]">
						{[...Array(10)]?.map((category, idx) => (
							<SwiperSlide key={idx}>
								<div className="relative min-h-[400px] lg:min-h-[600px]">
									<Image src={b1} className="absolute w-screen h-full inset-0 -z-10 mx-auto object-cover object-center" alt="banner1" />
								</div>
							</SwiperSlide>
						))}
					</Swiper>

					<div className="h-[480px] w-[320px] invisible bg-white px-6 py-2 rounded-2xl lg:visible z-20 absolute   lg:block top-[50%] -translate-y-1/2 left-[10%]">
						{categories.slice(0, 10)?.map((category, idx) => (
							<Link href={`/category/${category?.title}`} className="flex items-center gap-2 border-b cursor-pointer py-2 " key={idx}>
								<Image className="w-[20px]" src={category?.icon} alt="banner" />
								<p className="text-sm">{category?.title}</p>
							</Link>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Banner;
