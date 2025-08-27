import Rating from "@/components/ui/Rating";

const ProductsRating = () => {
  const progressValues = [
    { label: " 1", value: 30 },
    { label: " 2", value: 40 },
    { label: " 3", value: 60 },
    { label: " 4", value: 80 },
    { label: " 5", value: 100 },
  ];

  return (
    <div className="space-y-4 bg-white max-w-[500px] md:max-w-full p-4 lg:p-8 rounded-xl">
      <h1 className="text-xl font-semibold">Rating and Reviews</h1>
      <div className="flex flex-col md:flex-row items-start justify-start gap-10 md:gap-20">
        <div className="space-y-2">
          <h4 className="text-6xl">4.7</h4>
          <Rating value={4} className="text-lg" />
          <p className="text-base text-center text-gray-500">9,01,152</p>
        </div>

        {/* progressbar */}
        <div>
          <div className=" flex w-[260px] sm:w-[280px] md:w-[400px] flex-col gap-2">
            {progressValues.map((item, index) => (
              <div key={index} className="flex flex-col gap-1">
                <div className="flex justify-center items-center gap-2 md:gap-5">
                  <span className="font-bold">{item.label}</span>
                  <div className="flex h-3 w-full items-center justify-center rounded-full bg-gray-200">
                    <div
                      style={{ width: `${item.value}%` }}
                      className=" mr-auto h-4 rounded-full bg-yellow-500 duration-500"
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsRating;
