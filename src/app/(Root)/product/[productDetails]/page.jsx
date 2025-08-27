import ProductDescription from "@/components/Pages/Products/ProductDescription/ProductDescription";
import ProductDetails from "@/components/Pages/Products/ProductDetails/ProductDetails";
import ProductSlider from "@/components/Pages/Products/ProductDetails/ProductSlider";
import RelatedProducts from "@/components/Pages/Products/RelatedProducts/RelatedProducts";
import Container from "@/components/ui/Container";

const page = () => {
	return (
		<Container>
			<div className="flex w-full flex-col lg:flex-row justify-center items-center lg:items-start gap-20 my-10">
				<div className="w-full lg:w-[40%] overflow-hidden">
					<ProductSlider />
				</div>
				<div className="w-full  lg:w-[60%]">
					<ProductDetails />
				</div>
			</div>
			<div className="mt-20 mb-8 ">
				<hr />
			</div>
			<div>
				<ProductDescription />
			</div>
			<div>
				<RelatedProducts />
			</div>
		</Container>
	);
};

export default page;
