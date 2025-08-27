import Container from "@/components/ui/Container";

import React from "react";
import p1 from "@/assets/ProductImage/tab.jpg";
import p2 from "@/assets/ProductImage/monitor.jpg";
import p3 from "@/assets/ProductImage/mobile.jpg";
import p4 from "@/assets/ProductImage/pc.png";
import p5 from "@/assets/ProductImage/headphone.jpg";
import ProductCard from "@/components/ui/ProductCard";

const FeaturedProduct = () => {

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
			quantity: 1,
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
			quantity: 1,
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
			quantity: 1,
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
			quantity: 1,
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
			quantity: 1,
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
			quantity: 1,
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
			quantity: 1,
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
			quantity: 1,
		},
	];

	return (
		<Container>
			<div>
				<h4 className="text-2xl font-semibold text-slate-700 pb-10">Featured Products</h4>
				<div className="flex flex-wrap gap-y-8 justify-center items-center md:justify-between">
					{/* {productData?.map((product, idx) => (
						<ProductCard key={idx} product={product}/>
					))} */}
					{productData?.map((data, idx) => (
						<ProductCard key={idx} data={data} />
					))}
				</div>
			</div>
		</Container>
	);
};

export default FeaturedProduct;
