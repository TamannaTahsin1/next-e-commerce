import Rating from "@/components/ui/Rating";
import Image from "next/image";
import man from "../../../../assets/ProductDescription/images.jpg";
import ReviewModal from "@/components/AllModals/ReviewModal";
const Reviews = () => {
  const allReviews = [
    {
      name: "Alice Johnson",
      img: man,
      rating: 5,
      details:
        "I love this product. It is very easy to use. I will recommend it to my friends.",
      time: "2 days ago",
    },
    {
      name: "Mark Thompson",
      img: man,
      rating: 4.9,
      details:
        "I love this product. It is very easy to use. I will recommend it to my friends.",
      time: "3 days ago",
    },
    {
      name: "Joan Perkins",
      img: man,
      rating: 4.7,
      details:
        "I love this product. It is very easy to use. I will recommend it to my friends.",
      time: "2 days ago",
    },
    {
      name: "David Brown",
      img: man,
      rating: 5,
      details:
        "I love this product. It is very easy to use. I will recommend it to my friends.",
      time: "1 days ago",
    },
  ];
  return (
    <div className=" bg-white rounded-lg p-8">
      <div className=" flex flex-col md:flex-row justify-start md:justify-between  md:items-center gap-5">
        <div className="space-y-3">
          <h1 className="text-2xl font-bold ">Review (5)</h1>
          <p className="text-sm">
            See the review of our previous customers
          </p>
        </div>
        <ReviewModal />
      </div>
      <div className="my-12">
        <hr />
      </div>
      <div className="grid grid-cols-1 bg-white rounded-md">
        {allReviews.map((info, index) => (
          <div key={index} className=" flex flex-col gap-3   space-y-4 p-5">
            <div className="flex flex-col md:flex-row  md:items-center justify-start md:justify-between">
              <div className="flex items-start md:items-center gap-3">
                <p className="bg-primary text-white rounded-full text-xs md:text-base size-10 text-center px-3 py-3 lg:py-2">
                  {info.name.charAt(0)}
                </p>
                <div className="space-y-3">
                  <p className="md:text-lg text-xs font-semibold">
                    {info.name}
                  </p>
                  <div className="flex flex-col md:flex-row justify-start md:justify-center items-start gap-3">
                    <Rating value={info.rating} />
                    <p className="text-xs font-semibold">({info.rating})</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-gray-400 text-xs md:text-sm ml-5">{info.time}</p>
              </div>
            </div>
            <p className="text-xs md:text-base">{info.details}</p>
            <div className="my-5">
              <hr />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
