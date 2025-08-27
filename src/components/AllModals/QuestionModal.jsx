"use client";
import { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { useForm } from "react-hook-form";
import Button from "../ui/Button";
import TextArea from "../ui/TextArea";




const QuestionModal = () => {
   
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
        className="rounded-md text-sm bg-primary px-6  text-white py-2"
      >
        Write a Question
      </button>
      <div
        className={`fixed z-[100] flex items-center justify-center ${
          openModal ? "opacity-1 visible" : "invisible opacity-0"
        } inset-0 bg-black/20 backdrop-blur-sm duration-100`}
      >
        <div
          className={`absolute w-80 lg:w-[400px]  rounded-lg bg-white p-3 text-center drop-shadow-2xl dark:bg-gray-800 dark:text-white ${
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
            <h1 className="mb-5 font-semibold text-lg">Your Question</h1>
            <form className="  space-y-5">
              <TextArea
                register={register}
                name="question"
                placeholder="Write your question"
              />
              <div className="flex justify-start">
                <Button>Submit Question</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionModal;
