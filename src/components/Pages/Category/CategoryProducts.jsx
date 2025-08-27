import ProductCard from "@/components/ui/ProductCard";
import { allCategoryData } from "@/lib/Data/CategoryCardData";


const CategoryProducts = ({ categoryTitle }) => {
    // Filter products based on the category title
    const filteredProducts = allCategoryData?.filter(product => product.category === categoryTitle);
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">
            {filteredProducts?.map((data, idx) => (
                <ProductCard key={idx} data={data} />
            ))}
        </div>
    );
};

export default CategoryProducts;