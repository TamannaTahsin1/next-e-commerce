import CategoryFilter from "@/components/Pages/Category/CategoryFilter";
import CategoryProducts from "@/components/Pages/Category/CategoryProducts";
import Container from "@/components/ui/Container";


const page = () => {
    return (
        <Container className="">
            <div className="flex flex-col lg:flex-row items-start justify-center my-20 gap-10">
                <CategoryFilter />
                <CategoryProducts />
            </div>
        </Container>
    );
};

export default page;