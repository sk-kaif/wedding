import React from "react";

const CounterSection = () => {
  return (
    <div>
      <div className="">
        <p>on 23rd January 2027</p>

        <div className="flex justify-center items-center">
          <div className="bg-gray-200 p-4 rounded-lg shadow-md">
            <p className="text-lg font-bold">Days</p>
            <p className="text-3xl font-bold">123</p>
          </div>
          <div className="bg-gray-200 p-4 rounded-lg shadow-md ml-4">
            <p className="text-lg font-bold">Hours</p>
            <p className="text-3xl font-bold">456</p>
          </div>
          <div className="bg-gray-200 p-4 rounded-lg shadow-md ml-4">
            <p className="text-lg font-bold">Minutes</p>
            <p className="text-3xl font-bold">789</p>
          </div>
          <div className="bg-gray-200 p-4 rounded-lg shadow-md ml-4">
            <p className="text-lg font-bold">Seconds</p>
            <p className="text-3xl font-bold">012</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounterSection;
