import CartItems from "@/components/Pages/Cart/CartItems";
import Container from "@/components/ui/Container";


const page = () => {
    return (

        <Container>
            <div className="hidden lg:block my-10">
                <CartItems />
            </div>
        </Container>

    );
};

export default page;