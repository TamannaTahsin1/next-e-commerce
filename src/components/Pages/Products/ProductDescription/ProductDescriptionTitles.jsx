"use client";
import { useState } from "react";

const ProductDescriptionTitles = ({ setActive, active }) => {
  const titles = [
    {
      name: "Description",
    },
    {
      name: "Questions",
    },
    {
      name: "Reviews",
    },
  ];

  const handleClick = (idx) => {
    setActive(idx);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-start items-start md:items-center gap-3 md:gap-10 my-10 bg-white p-3 lg:p-8 rounded-xl">
        {titles.map((title, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(idx)}
            className={`px-4 md:px-6 py-3 font-semibold w-full md:w-auto cursor-pointer flex justify-start items-center gap-2  shadow-2xl rounded-md text-xs md:text-sm ${idx === active ? "bg-red-700 text-white" : "bg-white"
              }`}
          >
            {title.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductDescriptionTitles;
