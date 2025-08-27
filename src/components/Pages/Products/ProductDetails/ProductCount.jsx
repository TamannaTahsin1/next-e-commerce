"use client";
import { useState } from "react";
import { HiOutlinePlusSm, HiOutlineMinusSm } from "react-icons/hi";

const ProductCount = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  return (
    <div className="flex justify-between w-2/4 lg:w-1/4 bg-white border items-center gap-10 border-r p-2">
      <HiOutlineMinusSm className="cursor-pointer" onClick={handleDecrement} />
      <span className="text-sm">{count}</span>
      <HiOutlinePlusSm className="cursor-pointer" onClick={handleIncrement} />
    </div>
  );
};

export default ProductCount;
