import React from 'react';
import samsung from "@/assets/Companies/samsung.png";
import apple from "@/assets/Companies/apple.png";
import dell from "@/assets/Companies/dell.png";
import logitech from "@/assets/Companies/logitech.png";
import microsoft from "@/assets/Companies/microsoft.png";
import amazon from "@/assets/Companies/amazon.png";
import Image, { StaticImageData } from 'next/image';
import Container from '@/components/ui/Container';


const Companies = () => {
    const companies = [
      samsung,
      apple,
      dell,
      logitech,
      microsoft,
      amazon,
    ];
    return (
      <Container>
        <div className="flex flex-wrap justify-center items-center gap-8  px-4 bg-white shadow-sm rounded-xl mt-20">
        {companies.map((company, idx) => (
          <Image key={idx} width={130} height={130} src={company} alt={`${idx}`} />
        ))}
      </div>
      </Container>
    );
};

export default Companies;