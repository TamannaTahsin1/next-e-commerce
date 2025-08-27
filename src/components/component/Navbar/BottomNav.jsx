"use client";

import { IoMdHeartEmpty } from "react-icons/io";
import { LuCalendar, LuUser2 } from "react-icons/lu";
import { PiPlusSquareBold } from "react-icons/pi";

import { BsCart } from "react-icons/bs";
import ActiveLink from "@/components/ui/ActiveLink";
import Link from "next/link";
import { GoHome } from "react-icons/go";
import CategoryModal from "@/components/AllModals/CategoryModal";
import CartModal from "@/components/AllModals/CartModal";
import { usePathname } from "next/navigation";
import { BsCurrencyDollar } from "react-icons/bs";
// import { useToast } from "@/components/ui/use-toast";
// import { useDispatch } from 'react-redux';
// import { addToCart } from '@/redux/features/cartSlice';
import { useSelector } from "react-redux";

const BottomNav = () => {

;
	const pathname = usePathname();
	const id = pathname.split('/').pop()
	const isDetailsPage = pathname.includes("/product/");

	const navMenuArray = [
		{
			path: "/wishlist",
			icon: <IoMdHeartEmpty />,
		},
		{
			path: "/",
			icon: <GoHome />,
		},
	];
	//   const dispatch = useDispatch();
	// const { toast } = useToast();

	// const handleAddToCart = () => {
	// 	 dispatch(addToCart(data))
	// 	toast({
	// 			variant: "success",
	// 			title: `Item was added to the cart`,
	// 		});	
	// };



	return (
		<div className="fixed bottom-0 left-0 right-0 py-4 lg:hidden z-50 border-t bg-[#85171A]">
			{isDetailsPage ? (
				<div className="flex justify-around text-">
					<div >
						<span className="text-base sm:text-2xl">
							<BsCart className="text-base sm:text-2xl text-gray-100" />
						</span>
					</div>
					<div>
						<span className="text-base sm:text-2xl">
							<BsCurrencyDollar className="text-base sm:text-2xl text-gray-100" />
						</span>
					</div>
				</div>
			) : (
				<div className={`flex items-center justify-around px-4 `}>
					<CategoryModal />
					{navMenuArray.map((item, idx) => {
						return (
							<ActiveLink key={idx} href={item.path} className="text-gray-100 capitalize px-0" activeClassName="text-gray-200 capitalize text-sm sm:text-xl px-0">
								<div className="space-y-1 ">
									<span className="text-base sm:text-2xl">{item.icon}</span>
								</div>
							</ActiveLink>
						);
					})}
					<CartModal />

					<Link href="/login" className="space-y-1 grid place-items-center text-gray-100 lg:hidden cursor-pointer">
						<span className="">
							<LuUser2 className="text-base sm:text-2xl" />
						</span>
					</Link>
				</div>
			)}
		</div>
	);
};

export default BottomNav;
