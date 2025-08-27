import React from 'react';
import { FaLinkedinIn } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import logo from '@/assets/logo.png'
import Image from 'next/image';

const Footer = () => {
    return (
        <div className='bg-[#85171A] mt-20'>
        <footer className="max-w-[1400px] mx-auto text-white w-full">
            <div className=" justify-between gap-6 px-4 py-8 flex  lg:flex-row flex-col">
                <div className="mb-6 md:mb-0">
                    <Image className='max-w-[50px] mb-4' src={logo} alt='logo'/>
                    <div className="mb-4">+1 (7635) 54-12-97</div>
                    <div className="mb-6">support@Ecommerce.agency</div>
                    <div className="flex gap-4">
                        <FaLinkedinIn className='text-white' />
                        <FaFacebookF className='text-white' />
                        <FaTwitter className='text-white' />
                    </div>
                </div>
                <div className=" grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 mb-6 md:gap-4 md:mb-0">
                    <div>
                        <h5 className="font-semibold mb-4">Quick Links</h5>
                        <ul className="space-y-2">
                            <li>Product</li>
                            <li>Information</li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-semibold mb-4">Company</h5>
                        <ul className="space-y-2">
                            <li>Ecommerce Media</li>
                        </ul>
                    </div>
                    <div className="md:col-span-1">
                        <h5 className="font-semibold mb-4">Subscribe</h5>
                        <div className="flex">
                            <input type="email" placeholder="Get product updates" className="w-full text-black bg-white placeholder:text-black px-4 py-2 bg-transparent border border-white rounded-l outline-none focus:border-blue-500" />
                            <button className="bg-red-500 rounded-r cursor-pointer px-[14px]">→</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className=" py-4 ">
                <div className="  px-4 flex flex-col items-center sm:flex-row  justify-between">
                    <div className="text-sm  invisible ">A product of [Logo]</div>
                    <div className="text-sm">© 2020 Ecommerce Media. All rights reserved</div>
                </div>
            </div>
        </footer>

        </div>


    );
};

export default Footer;