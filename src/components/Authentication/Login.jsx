"use client";
import Image from "next/image";
import img from "../../assets/Authentication/login.jpg";
import Input from "../ui/Input";
import { useForm } from "react-hook-form";
import Button from "../ui/Button";
import Link from "next/link";

const Login = () => {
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
    <div className="flex flex-col md:flex-row justify-around items-center gap-5 lg:gap-20 md:px-5 lg:px-20 bg-white my-32 py-5 rounded-lg">
      <div className="md:block flex-1 hidden ">
        <Image src={img} alt="register image" />
      </div>
      <div className="space-y-10 flex-1">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Login</h1>
          <p className="text-xs text-gray-400 font-semibold">
            Please provide your registered information
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            register={register}
            name="firstName"
            placeholder="First Name"
          />

          <Input
            register={register}
            name="email"
            placeholder="Enter your email address"
          />
          <Input register={register} name="password" placeholder="Password" />
          <div className="flex justify-between items-center gap-5">
            <Button className="px-10" type="submit">
              Sign In
            </Button>
            <Link href="/forget-password">
              <p className="text-primary cursor-pointer text-xs md:text-sm font-semibold">
                Forget Password
              </p>
            </Link>
          </div>
        </form>
        <div>
          <p className="mt-20 text-center text-sm text-gray-500 font-semibold">
            Do not have an account? Please
            <span className="text-primary ml-1">
              <Link href="/register">Register</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
