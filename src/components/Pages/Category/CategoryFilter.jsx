'use client'
import SelectBrand from "@/components/ui/Select/SelectBrand";
import { useState } from "react";
import PriceRange from "./PriceRange";
import SelectWarranty from "@/components/ui/Select/SelectWarranty";

const CategoryFilter = () => {
    const [active, setActive] = useState(0);
    const ratings = ["1 Star", "2 Star", "3 Star", "4 Star", "5 Star", "All Rating"]
    const handleClick = (idx) => {
        setActive(idx);
    };
    return (
        <div className=" bg-white lg:sticky top-[100px] mx-auto w-[280px] lg:w-[400px] p-5 border border-gray-300 space-y-5 drop-shadow-sm">
            <h1>Price Range</h1>
            <PriceRange />
            <SelectBrand />
            <SelectWarranty />
            <h1>Rating</h1>
            <div className="flex flex-wrap gap-3">
                {ratings?.map((rating, idx) => (
                    <div
                        key={idx}
                        onClick={() => handleClick(idx)}
                        className={`px-6 py-2 rounded-md bg-gray-100 font-semibold cursor-pointer flex justify-start items-center gap-2 text-xs md:text-sm ${idx === active ? "py-2 bg-red-600 text-white" : ""
                            }`}>
                        {rating}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategoryFilter;