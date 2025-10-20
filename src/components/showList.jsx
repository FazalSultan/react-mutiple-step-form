import React, { useState } from "react";
const messages = [
  "First Learn React 😊",
  "Apply to a Job 💻",
  "Enjoy Your life with family 🎉",
];
const ShowList = () => {
    const [currentStep , setCurrentStep] =useState(1)
  const handlePrevious = () => {
   if(currentStep > 1) setCurrentStep( currentStep - 1)
  };
  const handleNext = () => {
   if(currentStep < 3) setCurrentStep(currentStep + 1);
   
  };
  return (
    <>
      <div className="flex justify-between items-center max-w-2xl mx-auto ">
        <div
          className={`${
            messages.length >= 1
              ? "bg-indigo-600  rounded-full w-8 h-8 flex items-center justify-center text-white"
              : "bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center"
          } `}
        >
          1
        </div>
        <div
          className={`${
            currentStep >= 2
              ? "bg-indigo-600  rounded-full w-8 h-8 flex items-center justify-center text-white"
              : "bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center"
          } `}
        >
          2
        </div>
        <div
          className={`${
            currentStep >= 3
              ? "bg-indigo-600  rounded-full w-8 h-8 flex items-center justify-center text-white"
              : "bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center"
          } `}
        >
          3
        </div>
      </div>
      <p className=" my-8 text-center font-bold text-2xl">
        Step:{currentStep} {messages[currentStep - 1]}
      </p>

      <div className="flex items-center justify-between max-w-2xl mx-auto ">
        <button
          className={` ${
            currentStep == 1
              ? "bg-gray-500 cursor-not-allowed px-4 py-[3px] rounded-full"
              : "text-white bg-indigo-700 px-4 py-[3px] rounded-full cursor-pointer"
          }`}
          onClick={handlePrevious}
        >
          Previous
        </button>
        <button
          className={` ${
            messages.length == currentStep
              ? "bg-gray-500 cursor-not-allowed px-4 py-[3px] rounded-full"
              : "text-white bg-indigo-700 px-4 py-[3px] rounded-full cursor-pointer"
          }`}
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default ShowList;
