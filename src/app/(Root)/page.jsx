
import Banner from "@/components/Pages/Home/Banner/Banner";
import BestDeals from "@/components/Pages/Home/BestDeals/BestDeals";
import Categories from "@/components/Pages/Home/Categories/Categories";
import Companies from "@/components/Pages/Home/Companies/Companies";
import FeaturedProduct from "@/components/Pages/Home/FeaturedProduct/FeaturedProduct";
import OurFeature from "@/components/Pages/Home/OurFeature/OurFeature";
import PopularEvents from "@/components/Pages/Home/PopularEvents/PopularEvents";

export default function Home() {
  return (
    <div className=" overflow-x-hidden">
      <Banner />
      <OurFeature />  
      <Categories />
      <BestDeals />
      <PopularEvents />
      <FeaturedProduct />
      <Companies />
    </div>
  );
}
