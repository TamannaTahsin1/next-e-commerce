'use client'
import { useState } from "react";
import ProductColor from "./ProductColor";
import ProductCount from "./ProductCount";
import ProductSize from "./ProductSize";

const ProductKeyFeatures = () => {
  const [isInStock, setIsInStock] = useState(true);
  return (
		<div className="space-y-7">
			{/* colors & size*/}
			<div className="flex flex-wrap gap-10">
				<ProductColor text="Select Color" />
				{/* product count */}
				<ProductSize text="Select Size" />
			</div>
			<div className="flex  justify-start items-center gap-3 md:hidden">
				<ProductCount />
				<div className="flex justify-start items-center gap-3">
					<p className={`text-xs font-semibold ${isInStock ? "text-green-600 " : "text-primary "}`}>{isInStock ? "In stock" : "Out of stock"}</p>
				</div>
				<p>|</p>
				<p className="text-sm font-semibold text-primary">Sold: 50</p>
				{/* wishlist, cart, buy buttons */}
			</div>

			{/* key features */}
			<div className="space-y-4 text-sm">
				<h1 className="text-sm uppercase font-semibold text-primary">Product Details</h1>
				<ol className="space-y-2 list-disc list-inside">
					<li>Model: G40</li>
					<li>Connection: Bluetooth and Wired</li>
					<li>Buttons: Programmable</li>
					<li>Battery capacity: 600 mAh</li>
					<li>Compatibility: Windows and Nintendo Switch</li>
				</ol>
			</div>
		</div>
	);
};

export default ProductKeyFeatures;
