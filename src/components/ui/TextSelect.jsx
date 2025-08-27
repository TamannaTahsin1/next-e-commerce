'use client'
import { cn } from '@/lib/utils';
import { useState } from 'react';

const TextSelect = ({ className, name, setValue, last, label, defaultValue, options = ['Apple', 'banana', 'chips'] }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(defaultValue);

    return (
        <div className={cn('relative  w-full', className)}>
            {/* dropdown - btn */}
            <div onClick={() => setIsOpen(!isOpen)} className="flex">
                <div className="border border-slate-300 bg-white  rounded-xl px-3 py-2 w-full flex  justify-between">
                    <div>
                        <label className="text-[13px]" htmlFor={label}>
                            {label}
                        </label>
                        <h1 className="text-sm text-gray-400">{selectedValue}</h1>
                    </div>
                    <svg
                        className={`${isOpen ? '-rotate-180' : 'rotate-0'} duration-300`}
                        width={25}
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <g strokeWidth="0"></g>
                        <g
                            id="SVGRepo_tracerCarrier"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        ></g>
                        <g id="SVGRepo_iconCarrier">
                            <path
                                d="M7 10L12 15L17 10"
                                stroke="#4B5563"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            ></path>
                        </g>
                    </svg>
                </div>
            </div>
            {/* dropdown - options  */}
            <div
                className={`absolute w-full ${isOpen ? (last ? 'visible -top-[380px] opacity-100 z-50' : 'visible top-14 opacity-100') : last ? 'invisible -top-[410px] opacity-0 ' : 'invisible top-10 opacity-0'}  mx-auto my-4 rounded-xl py-4 border duration-300 bg-white max-h-[350px] overflow-y-auto `}
            >
                {options?.map((option, idx) => (
                    <div
                        key={idx}
                        onClick={(e) => {
                            setSelectedValue(e.target.textContent);
                            setValue(e.target.textContent);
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

export default TextSelect;