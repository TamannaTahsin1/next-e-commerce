'use client'

// Import React and other necessary modules

import Container from "@/components/ui/Container";
import { categories } from "@/lib/Data/CategoryData";
import Image from "next/image";
import Link from "next/link";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react";


const Categories = () => {

  const swiperSettings = {
    slidesPerView: 4,
    spaceBetween: 30,
    infinite: true,


    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 10,
      },
      480: {
        slidesPerView: 1.5,
        spaceBetween: 30,
      },
      640: {
        slidesPerView: 3,
        spaceBetween: 40,
      },
      768: {
        slidesPerView: 4,
        spaceBetween: 50,
      },
    },
  };

  return (
    <Container>
      <h4 className="text-2xl font-semibold text-slate-700 pb-10">Categories</h4>
      <div className="   mb-20 relative">
        <Swiper
          {...swiperSettings}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Pagination, Navigation]}
          className="relative"
        >
          {categories?.map((category, idx) => (
            <SwiperSlide key={idx}>
              <Link href={`/category/${category?.title}`}>
                <div className="flex items-centerh gap-6 bg-white w-[300px]  px-4 py-6 rounded-lg shadow-md">
                  <Image
                    src={category?.icon}
                    className="w-[35px]"
                    alt={category?.title}
                  />
                  <h4 className="font-semibold text-slate-700">
                    {category?.title}
                  </h4>
                </div></Link>
            </SwiperSlide>
          ))}

        </Swiper>
      </div>
    </Container>
  );
};

export default Categories;
