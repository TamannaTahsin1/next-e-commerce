"use client";
import Button from "@/components/ui/Button";
import Rating from "@/components/ui/Rating";
import { useState } from "react";
import { BsCurrencyDollar } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa6";
import { IoCartOutline } from "react-icons/io5";
import ProductKeyFeatures from "./ProductKeyFeatures";
import ProductCount from "./ProductCount";
import { usePathname } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/features/cartSlice';
import p1 from "@/assets/ProductImage/tab.jpg";
import p2 from "@/assets/ProductImage/monitor.jpg";
import p3 from "@/assets/ProductImage/mobile.jpg";
import p4 from "@/assets/ProductImage/pc.png";
import p5 from "@/assets/ProductImage/headphone.jpg";
const ProductDetails = ({products}) => {
const [isInStock, setIsInStock] = useState(true);
	
const productData = [
		{
			id: 1,
			image: p1,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: 2099,
			originalPrice: 3499,
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
      quantity:1
		},
		{
			id: 2,
			image: p2,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: 2099,
			originalPrice: 3499,
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
      quantity:1
		},
		{
			id: 3,
			image: p3,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: 2099,
			originalPrice: 3499,
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
      quantity:1
		},
		{
			id: 4,
			image: p4,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: 2099,
			originalPrice: 3499,
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
      quantity:1
		},
		{
			id: 5,
			image: p5,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: 2099,
			originalPrice: 3499,
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
      quantity:1
		},
		{
			id: 6,
			image: p1,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: 2099,
			originalPrice: 3499,
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
      quantity:1
		},
		{
			id: 7,
			image: p2,
			title: "ryzen 7 7700",
			description: "A great description goes here",
			rating: 4.9,
			price: 2099,
			originalPrice: 3499,
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
      quantity:1
		},
		{
			id: 8,
			image: p3,
			title: "Gucci bag",
			description: "A great description goes here",
			rating: 4.9,
			price: 2099,
			originalPrice: 3499,
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
      quantity:1
		},
		{
			id: 9,
			image: p4,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: 2099,
			originalPrice: 3499,
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
      quantity:1
		},
	];

   const dispatch = useDispatch();
	const { toast } = useToast();
  const pathname = usePathname();
	const id = pathname.split('/').pop()

const data = productData?.find(product => product.id == id);

 const handleAddToCart = () => {
		dispatch(addToCart(data))
		toast({
				variant: "success",
				title: `Item was added to the cart`,
			});	
	};

  return (
    <div>
      <div className="space-y-5">
        {/* product name */}
        <div className="space-y-2">
          <p className="text-sm uppercase text-primary font-semibold">
            Gadget Collection
          </p>
          <h1 className="text-2xl font-bold ">
            Havit G171 PC-Series USB Black Vibration Game Pad
          </h1>
        </div>
        {/* price, and rating,*/}
        <div className="space-y-2">
          <p className="text-gray-400 font-semibold text-sm">
            $60 <span className="text-primary"> (30%off)</span>
          </p>
          <h1 className="text-2xl font-bold ">$40</h1>
          <div className="flex justify-start items-center gap-4">
            <Rating value={4} />
            <p className="text-gray-600 text-xs font-semibold">(4.7 rating)</p>
          </div>
        </div>
        {/* product key features */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-gray-400">
            (Add your size and color to buy)
          </p>
          <ProductKeyFeatures />
        </div>
        {/* product count */}
        <div className="hidden md:flex  justify-start items-center gap-3">
          <ProductCount />
          <div className="flex justify-start items-center gap-3">
            <p
              className={`text-xs font-semibold ${isInStock ? "text-green-600 " : "text-primary "
                }`}
            >
              {isInStock ? "In stock" : "Out of stock"}
            </p>
          </div>
          <p>|</p>
          <p className="text-sm font-semibold text-primary">Sold: 50</p>
          {/* wishlist, cart, buy buttons */}
        </div>
        <div className="hidden lg:flex  md:flex-row flex-wrap justify-start items-start lg:items-center gap-3">
          <Button className="flex justify-center items-center gap-4 px-6 py-2  bg-transparent border-primary border text-primary">
            <FaRegHeart className="text-lg" /> Add to wishlist
          </Button>
          <button onClick={handleAddToCart} className=" flex justify-center items-center gap-4 px-9 py-2  bg-transparent border-primary border text-primary">
            <IoCartOutline className="text-lg" /> Add to cart
          </button>
          <Button className=" flex justify-center items-center gap-4 px-[66px] py-3 text-sm">
            <BsCurrencyDollar className="text-lg" /> Buy
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
