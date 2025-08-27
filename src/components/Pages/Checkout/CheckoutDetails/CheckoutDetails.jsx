import Image from 'next/image';
import p1 from '../../../../assets/ProductImage/p1.webp'
import p2 from '../../../../assets/ProductImage/p3.png'
import Button from '@/components/ui/Button';
import TotalPrice from './TotalPrice';
import PaymentOptions from './PaymentOptions';

const CheckoutDetails = () => {
    const products = [
        { id: 1, name: 'LCD Monitor', color: "white", size: "32 inch", price: '$100', images: p1 },
        { id: 2, name: 'Mouse', color: "black", size: "120-129 mm", price: '$200', images: p2 },
    ];
    return (
			<div className="space-y-10 bg-white py-5 rounded-md border drop-shadow-sm">
				<h1 className="my-10 font-semibold text-base text-center">Order Summary</h1>
				{/* ordered product */}
				<div className="flex flex-col justify-center items-center space-y-3">
					{products?.map((product) => (
						<div key={product.id} className="grid grid-cols-4 gap-2 lg:gap-8 text-sm  px-4 md:px-8 lg:px-12">
							<Image src={product.images} className="max-w-[100%]  bg-white" alt="" />
							<p className="text-xs sm:text-sm md:text-base">{product.name}</p>
							<p className="text-xs sm:text-sm md:text-base">{product.color}</p>
							<p className="text-xs sm:text-sm md:text-base">{product.price}</p>
						</div>
					))}
				</div>
				{/* total price */}
				<TotalPrice />
				{/* payment options */}
				<PaymentOptions />
				<div className="space-y-5">
					{/* coupon */}
					<div className="flex justify-start items-center gap-2 px-4 md:px-8 lg:px-12">
						<div className="">
							{" "}
							<input type="text" placeholder="Coupon code" className="w-full rounded-lg border-2 border-dashed border-red-200 py-1 px-3 bg-white" />
						</div>
						<div className="w-max">
							<Button>Apply</Button>
						</div>
					</div>
					{/* confirm */}
					<div className="px-4 md:px-8 lg:px-12">
						<Button className="w-full">Place Order</Button>
					</div>
				</div>
			</div>
		);
};

export default CheckoutDetails;