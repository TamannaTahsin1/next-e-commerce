"use client";
import Image from "next/image";
import img from "../../assets/Authentication/registration.jpg";
import Input from "../ui/Input";
import { useForm } from "react-hook-form";
import Button from "../ui/Button";
import Link from "next/link";

const Registration = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  // submit function --------

  const onSubmit = (data) => {
    const value = {
      ...data,
    };
    console.log("value", value);
  };
  return (
    <div className="flex flex-col md:flex-row justify-around items-center gap-5 md:px-5 lg:px-20 bg-white lg:gap-20 my-32 py-5 rounded-lg">
      <div className="md:block flex-1 hidden ">
        <Image src={img} alt="register image" />
      </div>
      <div className="space-y-10 flex-1">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Register</h1>
          <p className="text-xs text-gray-400 font-semibold">
            Please provide your correct information
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            className="max-w-full"
            register={register}
            name="name"
            placeholder="Enter your name"
          />

          <Input
            register={register}
            name="email"
            placeholder="Enter your email address"
          />
          <Input
            register={register}
            name="phone"
            placeholder="Your Phone Number"
          />
          <Input register={register} name="password" placeholder="Password" />
          <Input
            register={register}
            name="confirmPassword"
            placeholder="Confirm Password"
          />
          <div className="">
            <Button className="px-10" type="submit">
              Sign Up
            </Button>
          </div>
        </form>
        <div>
          <p className="mt-20 text-center text-sm text-gray-500 font-semibold">
            Already have an account? Please
            <span className="text-primary ml-1">
              <Link href="/login">Login</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Registration;
