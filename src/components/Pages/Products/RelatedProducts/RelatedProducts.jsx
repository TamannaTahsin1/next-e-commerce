import ProductCard from "@/components/ui/ProductCard";
import p1 from "@/assets/ProductImage/p1.webp";
import p2 from "@/assets/ProductImage/p2.jpg";
import p3 from "@/assets/ProductImage/p3.jpg";

const RelatedProducts = () => {
	const relatedProducts = [
		{
			id: 1,
			image: p1,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: "$2099",
			originalPrice: "$3499",
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
			quantity: 1
		},
		{
			id: 2,
			image: p2,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: "$2099",
			originalPrice: "$3499",
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
			quantity: 1
		},
		{
			id: 3,
			image: p3,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: "$2099",
			originalPrice: "$3499",
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
			quantity: 1
		},
		{
			id: 2,
			image: p2,
			title: "Lenovo Tab P10",
			description: "A great description goes here",
			rating: 4.9,
			price: "$2099",
			originalPrice: "$3499",
			sizes: ["S", "M", "L", "XL", "XXL"],
			isFavorite: false,
      quantity:1
		},
    ]
    return (

		<div>
			<h1 className="font-bold text-lg md:text-2xl mt-10 mb-5 px-10 md:px-0">
				Related Products
			</h1>
			<div className="flex flex-wrap gap-y-8 justify-center items-center md:justify-between">
				{relatedProducts?.map((per, idx) => (
					<ProductCard key={idx} data={per} />
				))}
			</div>
		</div>

	);
};

export default RelatedProducts;