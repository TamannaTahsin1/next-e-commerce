import React from 'react';
import p2 from '@/assets/ProductImage/p2.jpg'
import Container from '@/components/ui/Container';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { BsArrowRight } from "react-icons/bs";

const PopularEvents = () => {
    return (
      <Container>
        <div className="flex flex-wrap justify-between bg-white rounded-lg lg:p-16 md:p-10 p-5 my-20">
          <div className="w-full lg:w-1/2">
            <Image className="w-[60%]" src={p2} alt="p2" width={500} height={300} />
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className='sm:text-2xl text-slate-800 font-bold  text-xl'>Iphone 14 pro max 256 gb ssd and 8 gb ram silver colour</h2>
            <p className='text-slate-600 sm:text-base text-sm'>
              Product details are a crucial part of any eCommerce website or
              online marketplace. These details help the potential customers to
              make an informed decision about the product they are interested in
              buying. A well-written product description can also be a powerful
              marketing tool that can help to increase sales.Product details
              typically include information about the product&apos;s features,
              specifications, dimensions, weight, materials, and other relevant
              information that can help customers to understand the product
              better. The product details section should also include
              high-quality images and videos of the product, as well as customer
              reviews and ratings.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex">
                <h3 className="text-xl line-through font-semibold text-red-600">
                  $1599
                </h3>
                <sup className="text-lg text-slate-700 font-bold ">$ 1000</sup>
              </div>
              <h3 className="text-xl  font-bold text-green-600">$1599</h3>
            </div>
            <Button>See Details</Button>
            <Button className="bg-transparent w-max ml-auto flex items-center gap-2 text-slate-900">
              <span>
                see more events
              </span>
              <span>
                <BsArrowRight className="text-[22px]" />
              </span>
            </Button>
          </div>
        </div>
      </Container>
    );
};

export default PopularEvents;