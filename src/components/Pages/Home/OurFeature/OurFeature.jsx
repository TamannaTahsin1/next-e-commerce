import React from "react";
import { BsCartCheck } from "react-icons/bs";
import { ImGift } from "react-icons/im";
import { BsTrophy } from "react-icons/bs";
import { ShieldCheck } from "lucide-react";
import Container from "@/components/ui/Container";


const OurFeature = () => {
  const features= [
    {
      icon: <BsCartCheck />,
      title: "Free Shipping",
      subTitle: "From on all orders over 100$",
    },
    {
      icon: <ImGift />,
      title: "Daily Surprise Offers",
      subTitle: "Save up to 25% off",
    },
    {
      icon: <BsTrophy />,
      title: "Affordable Prices",
      subTitle: "Get Factory direct price",
    },
    {
      icon: <ShieldCheck size={35} />,
      title: "Secure Payments",
      subTitle: "100% protected payments",
    },
  ];

  return (
    <Container>
      <div className="bg-white my-20  px-10 py-5 shadow-md rounded-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-wrap items-center justify-center md:justify-between gap-8">
          {features.map((feature, idx) => (
            <div className="flex items-center gap-6" key={idx}>
              {/* Added 'p-4' for padding */}
              <span className="text-primary text-[35px]">{feature.icon}</span>
              <div className="space-y-1">
                <h2 className="text-lg text-slate-800 font-medium">{feature.title}</h2>
                <h6 className="text-sm text-slate-500">{feature.subTitle}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default OurFeature;
