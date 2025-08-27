"use client";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";


const SelectBrand = ({ dropDownClassName }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState("Select a Brand");
    // array of options
    const options = ["Samsung", "Apple", "Dell", "Google", "Sony"];
    return (
        <div>

            {/* dropdown - btn */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                className={cn("z-10 flex w-full drop-shadow-sm items-center cursor-pointer justify-between rounded-xl bg-white px-4 py-2 border", dropDownClassName)}
            >
                <h1 className="font-medium text-sm text-gray-600 ">{selectedValue}</h1>
                <MdOutlineKeyboardArrowDown
                    className={`${isOpen ? "-rotate-180" : "rotate-0"} duration-300`}
                />
            </div>
            {/* dropdown - options  */}
            <div
                className={`${isOpen
                    ? "visible bg-white text-sm z-10  opacity-100 duration-300"
                    : "invisible  opacity-0"
                    } absolute mx-auto w-[85%] rounded-xl py-4 border duration-300`}
            >
                {options?.map((option, idx) => (
                    <div
                        key={idx}
                        onClick={(e) => {
                            setSelectedValue(e.target.textContent);
                            setIsOpen(false);
                        }}
                        className="px-6 py-2 text-gray-500 hover:bg-gray-100"
                    >
                        {option}
                    </div>
                ))}
            </div>

        </div>
    );
};

export default SelectBrand;