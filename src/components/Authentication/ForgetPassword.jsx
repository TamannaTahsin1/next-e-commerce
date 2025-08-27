"use client";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import img from "../../assets/Authentication/ForgotPassword.png";
import Button from "../ui/Button";
import Input from "../ui/Input";

const ForgetPassword = () => {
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
    <div className="flex flex-col md:flex-row justify-around items-center gap-5 lg:gap-20 px-5 lg:px-20  mt-10  rounded-lg">
      <div className="md:block flex-1 hidden ">
        <Image src={img} alt="register image" />
      </div>
      <div className="space-y-10 flex-1">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Forgot Your Password ?</h1>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            register={register}
            name="email"
            placeholder="Enter your email address"
          />

          <div className="flex justify-between items-center gap-5">
            <Button className="px-10 w-full" type="submit">
              Reset Password
            </Button>
          </div>
        </form>
        <div>
          <p className="mt-20 text-center text-sm text-gray-500 font-semibold">
            Back to
            <span className="text-primary ml-1">
              <Link href="/register">Register</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
