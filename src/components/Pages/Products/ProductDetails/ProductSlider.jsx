"use client";
import React, { useState } from 'react';
import Image from "next/image";
import p1 from "@/assets/ProductImage/tab.jpg";
import p2 from "@/assets/ProductImage/monitor.jpg";
import p3 from "@/assets/ProductImage/mobile.jpg";
import p4 from "@/assets/ProductImage/pc.png";
import p5 from "@/assets/ProductImage/headphone.jpg";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/bundle";

// import required modules
import SwiperCore, { EffectCards, Thumbs, Navigation } from "swiper/modules";


const ProductSlider = () => {
	const [thumbsSwiper, setThumbsSwiper] = useState(null);
	const sliderImg = [
		{
			id: 0,
			img: p1,
		},
		{
			id: 1,
			img: p2,
		},
		{
			id: 2,
			img: p3,
		},
		{
			id: 3,
			img: p3,
		},
		{
			id: 4,
			img: p5,
		},

	];

	return (
		<div>
			<div className=" hidden md:block">
				<Swiper
					spaceBetween={10}
					slidesPerView={1}
					navigation
					thumbs={{ swiper: thumbsSwiper }}
					modules={[Navigation, Thumbs]}
					style={{ "--swiper-navigation-color": "#252525", "--swiper-pagination-color": "#252525" }}
					className="mySwiper2 h-[400px]">
					{sliderImg?.map((item, idx) => (
						<SwiperSlide key={item?.id}>
							<div className="rounded-lg overflow-hidden relative h-full w-full">
								<Image src={item.img} width={1400} height={600} className="w-full h-full absolute -z-10" alt="banner1" />
							</div>
						</SwiperSlide>
					))}
				</Swiper>
				<Swiper spaceBetween={10} slidesPerView={4} onSwiper={setThumbsSwiper} watchSlidesProgress modules={[Navigation, Thumbs]} className="mySwiper h-[100px] mt-5">
					{sliderImg?.map((item, idx) => (
						<SwiperSlide key={item?.id}>
							<div className="rounded-lg  overflow-hidden relative h-full">
								<Image src={item.img} width={1400} height={100} className="w-full h-full absolute -z-10" alt="banner1" />
							</div>
						</SwiperSlide>
					))}
				</Swiper>
			</div>
			<div className="  flex md:hidden w-full justify-center">
				<Swiper effect={"cards"} grabCursor={true} modules={[EffectCards]} className="mySwiper max-w-[260px] sm:max-w-[320px] w-full  rounded-xl  ">
					{sliderImg?.map((item, idx) => (
						<SwiperSlide key={item?.id}>
							<Image src={item.img} width={300} height={380} className="max-w-[260px] sm:max-w-[320px] w-full  h-[380px]  rounded-lg" alt="banner1" />
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</div>
	);
};

export default ProductSlider;
