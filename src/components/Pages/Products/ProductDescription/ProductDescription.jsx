"use client";
import { useState } from "react";
import Description from "./Description";
import ProductDescriptionTitles from "./ProductDescriptionTitles";
import ProductsRating from "./ProductsRating";
import Question from "./Question";
import Reviews from "./Reviews";

const ProductDescription = () => {
  const [active, setActive] = useState(0);
  const Comps = [
    <Description key="1" />,
    <Question key="2" />,
    <Reviews key="3" />,
  ];
  return (
    <div className="space-y-10 ">
      {/* rating */}
      <ProductsRating />

      {/* routes */}

      <ProductDescriptionTitles setActive={setActive} active={active} />
      {/* active components  */}
      {Comps?.map((comp, idx) => (
        <div key={idx}>{active === idx && comp}</div>
      ))}
    </div>
  );
};

export default ProductDescription;
