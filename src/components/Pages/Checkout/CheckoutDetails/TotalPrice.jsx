import Button from "@/components/ui/Button";


const TotalPrice = () => {
    return (
			<div className="px-4 md:px-8 lg:px-12">
				<div className="border-b-2 flex justify-between gap-20 py-2 items-center">
					<p>Subtotal</p>
					<p>28000 BDT</p>
				</div>
				<div className="border-b-2 flex justify-between gap-20 py-2 items-center">
					<p>Shipping</p>
					<p>Free</p>
				</div>
				<div className=" flex justify-between gap-20 items-center">
					<p className="font-bold my-2">Total</p>
					<p>28000 BDT</p>
				</div>
			</div>
		);
};

export default TotalPrice;