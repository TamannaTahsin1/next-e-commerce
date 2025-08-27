"use client";
import { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import Button from "../ui/Button";
import Input from "../ui/Input";
import TextArea from "../ui/TextArea";
import { useForm } from "react-hook-form";

const ReviewModal = () => {
  const [openModal, setOpenModal] = useState(false);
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
    <div>
      <button
        onClick={() => setOpenModal(true)}
        className="rounded-md text-sm bg-primary px-5 py-[6px] text-white"
      >
        Write a Review
      </button>
      <div
        className={`fixed z-[100] flex items-center justify-center ${
          openModal ? "opacity-1 visible" : "invisible opacity-0"
        } inset-0 bg-black/20 backdrop-blur-sm duration-100`}
      >
        <div
          className={`absolute w-80 lg:w-[400px]   rounded-lg bg-white p-3 text-center drop-shadow-2xl dark:bg-gray-800 dark:text-white ${
            openModal
              ? "scale-1 opacity-1 duration-300"
              : "scale-0 opacity-0 duration-150"
          } `}
        >
          <IoCloseOutline
            onClick={() => setOpenModal(false)}
            className="mx-auto mr-0 text-xl cursor-pointer fill-black dark:fill-white"
          />

          <div className=" p-6">
            <h1 className="mb-5 font-semibold text-lg">Your Review</h1>
            <form className="  space-y-5">
              <Input register={register} className="" placeholder="Your Name" />
              <Input register={register} className="" placeholder="Rating" />
              <TextArea
                register={register}
                name="details"
                placeholder="Write your review"
              />
              <div className="flex justify-start">
                <Button>Submit Review</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
