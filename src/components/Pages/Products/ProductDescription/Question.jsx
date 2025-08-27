import QuestionModal from "@/components/AllModals/QuestionModal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { TiMessages } from "react-icons/ti";

const Question = () => {
  const questions = [
    {
      question:
        "I mistakenly said RB LBAre there the buttons LT and RT available?",
      answer: "Dear customer Yes available Thanks",
    },
    {
      question: "Where is RB and LB?Is it available?Are there buttons missing?",
      answer:
        "Dear Customer, The Havit G171 PC-Series USB Black Vibration Game Pad typically includes the following buttons, LB (Left Bumper) and RB (Right Bumper) on the top edge.",
    },
    {
      question:
        "Do I need to install a driver for this gamepad? If yes then where can I get the driver? as it isn;t available on their website",
      answer:
        "Dear Sir, No need to use any driver for this game pad, just plug & play, Thanks for your query!",
    },
  ];
  return (
    <div className="bg-white p-8 rounded-xl">
      <div className=" flex flex-col md:flex-row justify-start md:justify-between  md:items-center gap-5">
        <div className="space-y-3">
          <h1 className="text-2xl font-bold ">Questions (0)</h1>
          <p className="text-sm">
            Have questions about our products? Get specific details from our
            experts
          </p>
        </div>
        <QuestionModal />
      </div>

      <div className="my-12">
        <hr />
      </div>
      <div className="flex flex-col bg-white rounded-md">
        {questions.map((info, index) => (
          <div
            key={index}
            className="flex flex-col gap-2  space-y-4 p-5"
          >
            <div className="space-y-1 flex justify-start  items-start md:items-center">
              <p className="size-10 p-4 lg:size-14 mr-3 bg-primary/80 text-white  rounded-full flex justify-center items-center">
                Q
              </p>
              <p className="md:text-base font-semibold text-sm"> {info.question} </p>
            </div>
            <div className="space-y-1 flex justify-start items-start md:items-center">
              <p className="size-10 p-4 mx-3 bg-orange-500 text-white flex justify-center items-center rounded-full">
                A
              </p>
              <p className="text-sm font-medium"> {info.answer} </p>
            </div>
            <div className="my-5">
              <hr />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Question;
