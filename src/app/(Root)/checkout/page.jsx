import CheckoutDetails from "@/components/Pages/Checkout/CheckoutDetails/CheckoutDetails";
import CheckoutFrom from "@/components/Pages/Checkout/CheckoutFrom";
import Container from "@/components/ui/Container";


const page = () => {
    return (
        <Container>
            <div className="my-20 flex flex-col lg:flex-row gap-10 justify-between items-start">
                <div className="w-full lg:w-[50%]"> <CheckoutFrom /></div>
                <div className="w-full lg:w-[50%]">
                    <CheckoutDetails />
                </div>
            </div>
        </Container>
    );
};

export default page;