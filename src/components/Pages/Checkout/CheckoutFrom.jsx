"use client";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import TextSelect from "@/components/ui/TextSelect";
import { useState } from "react";
import { useForm } from "react-hook-form";


const CheckoutFrom = () => {
    const [country, settCountry] = useState('')
    const [district, setDistrict] = useState('')
    const [thana, setThana] = useState('')
    const city = [
        "Dhaka",
        "Khulna",
        "Chattogram",
        "Barishal",
        "Mymensingh",
        "Rajshahi",
        "Rangpur",
        "Sylhet"
    ];
    const Country = [
        "Bangladesh",
        "India",
        "Russia",
    ];
    const Thana = [
        "Dhaka",
        "Khulna",
        "Chattogram",
        "Barishal",
        "Mymensingh",
        "Rajshahi",
        "Rangpur",
        "Sylhet"
    ];
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();

    // submit function --------

    const onSubmit = (data) => {
        const value = {
            ...data, activityAutomaticBooking
        };
        console.log("value", value);
    };
    return (
			<div className="space-y-10">
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
					<h1 className="font-semibold text-sm">Personal Details</h1>
					<Input register={register} name="yourName" placeholder="Your Name" />
					<Input register={register} name="email" placeholder="Enter your email address" />
					<Input register={register} name="phone" placeholder="Phone Number" />
					<h1 className="font-semibold text-sm">Shipping Details</h1>
					<TextSelect options={city} defaultValue="Select Country" setValue={settCountry} name="Country" className="z-30" />
					<TextSelect options={Country} defaultValue="Select District/City" setValue={setDistrict} name="District" className="z-20" />
					<TextSelect options={Thana} defaultValue="Select Thana" setValue={setThana} name="District" className="z-10" />
					<Input register={register} name="address" placeholder="Street Address" />
					<Input register={register} name="address" placeholder="note" />
				</form>
			</div>
		);
};

export default CheckoutFrom;