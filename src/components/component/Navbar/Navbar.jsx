"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { Heart, Search, ShoppingCart } from "lucide-react";

import { RxAvatar } from "react-icons/rx";
import { RiMenu3Fill } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import Container from "@/components/ui/Container";
import ActiveLink from "@/components/ui/ActiveLink";
import Link from "next/link";
import { useSelector } from "react-redux";

const Navbar = () => {
	const navItems = [
		{
			label: "home",
			route: "/",
		},
		{
			label: "Best Selling",
			route: "/best-selling",
		},
		{
			label: "Products",
			route: "/products",
		},
		{
			label: "Events",
			route: "/events",
		},
		{
			label: "FAQ",
			route: "/faq",
		},
	];

	const [isOpen, setIsOpen] = useState(false);
    const [cartItems, setCartItems] = useState(null); // Use state for cartItems
		const cartDependency = useSelector((state) => state.cartState);

		useEffect(() => {
			const cartItemString = localStorage.getItem("cartItem");
			if (cartItemString) {
				const parsedCartItems = JSON.parse(cartItemString);
				setCartItems(parsedCartItems); // Update state with parsed items
			}
		}, [cartDependency]); 

	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth > 1020) {
				setIsOpen(false);
			}
		};
		handleResize();
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

		

	return (
		<div className=" relative  bg-primary py-3 md:sticky md:top-0 z-50">
			{/* black overlay for mobile device  */}

			<div onClick={() => setIsOpen(false)} className={` ${isOpen ? "visible" : "invisible"} fixed inset-0  bg-black/50 h-screen z-[9998]`}></div>

			<Container>
				<div className="flex justify-between items-center z-10 bg-primary">
					{/* Logo part nav start  */}

					<div className="flex items-center gap-2">
						<Image src={logo} width={40} height={50} alt="logo" />
						<h4 className="text-white font-medium">E-commerce</h4>
					</div>

					{/* Nav menus part nav center  */}

					<div className=" ">
						{/* responsive  toggler */}
						<button className="text-white lg:hidden " onClick={() => setIsOpen(!isOpen)}>
							{isOpen ? <RxCross2 className="text-[30px] " /> : <RiMenu3Fill className="text-[30px]" />}
						</button>

						{/* mobile device nav menu - */}

						<div
							className={`lg:hidden z-[9999] shadow-lg flex py-8 px-4 flex-col gap-6 w-[300px] fixed bg-white duration-300 h-screen top-0 ${
								isOpen ? "left-0 visible opacity-100" : "-left-[300px] invisible opacity-0"
							}`}>
							<div className="border border-primary/50 rounded-lg pl-4 py-2 gap-4 flex">
								<input placeholder="Search product..." className="focus:border-none focus:outline-none  bg-transparent text-sm" type="text" />
								<button className="text-slate-500 ">
									<Search />
								</button>
							</div>

							<div className="flex flex-col gap-2">
								{navItems?.map((item, idx) => (
									<ActiveLink key={idx} href={item.route} className="px-4 text-xs text-slate-700" activeClassName="bg-primary text-white text-xs  rounded-lg">
										{item.label}
									</ActiveLink>
								))}
							</div>
						</div>

						{/* large device navMenu */}

						<div className="hidden lg:block">
							{navItems?.map((item, idx) => (
								<ActiveLink key={idx} href={item.route} className="px-4 text-xs" activeClassName="bg-white text-xs text-primary rounded-lg">
									{item.label}
								</ActiveLink>
							))}
						</div>
					</div>
					{/* Nav search bar and rest icons part nav end  */}
					<div className=" items-center gap-8  lg:flex hidden">
						<div className="border rounded-lg  px-4 py-2  gap-4 hidden lg:flex">
							<input placeholder="Search product..." className="focus:border-none placeholder:text-white focus:outline-none text-white bg-transparent" type="text" />
							<button className="text-white">
								<Search />
							</button>
						</div>
						<div className="text-white flex items-center gap-3  ">
							<Heart className="text-[30px]" />
							<Link className="relative" href="/cart">
								{" "}
								<ShoppingCart className="text-[30px]" />{" "}
								<span className=" size-5 bg-white  absolute -top-3 -right-2 grid place-items-center text-sm rounded-full text-primary">{cartItems?.totalItem ? cartItems?.totalItem : 0}</span>
							</Link>
							<Link href="/register">
								<RxAvatar className="text-[30px]" />
							</Link>
						</div>
					</div>
				</div>
			</Container>
		</div>
	);
};

export default Navbar;
