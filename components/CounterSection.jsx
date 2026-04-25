"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

const TARGET_DATE = new Date(2027, 0, 23, 0, 0, 0).getTime();

const getTimeLeft = () => {
  const difference = TARGET_DATE - Date.now();

  if (difference <= 0) {
    return {
      days: "00",
      hours: "00",
      minutes: "00",
    };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
  };
};

const CounterCard = ({ value, label }) => (
  <div className="flex h-28 w-28 flex-col items-center justify-center bg-[#EEEADF] text-[#623D02] shadow-[0_8px_24px_rgba(143,100,48,0.08)] sm:h-32 sm:w-32">
    <p className="text-3xl leading-none sm:text-4xl">{value}</p>
    <p className="mt-3 text-sm tracking-wide sm:text-lg">{label}</p>
  </div>
);

const CounterSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
  });

  useEffect(() => {
    const updateTimeLeft = () => {
      setTimeLeft(getTimeLeft());
    };

    updateTimeLeft();

    const intervalId = window.setInterval(updateTimeLeft, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#fffdfa] px-6 py-20 sm:px-2 sm:py-28 border-x-none border-y-[1px] border-[#d6c7af]/80">
      <Image
        src="/leftSideofCounter.png"
        alt=""
        width={100}
        height={100}
        className="pointer-events-none absolute left-4 top-4 h-14 w-14 sm:left-0 sm:top-6 sm:h-55 sm:w-55"
      />

      <Image
        src="/rigthSideofCounter.png"
        alt=""
        width={100}
        height={100}
        className="pointer-events-none absolute bottom-4 right-4 h-14 w-14 sm:bottom-6 sm:right-0 sm:h-55 sm:w-55"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <p className="text-[2rem] leading-tight text-[#623D02] sm:text-[3.25rem]">
          On 23rd January 2027
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5 sm:mt-12 sm:gap-10">
          <CounterCard value={timeLeft.days} label="Days" />
          <CounterCard value={timeLeft.hours} label="Hours" />
          <CounterCard value={timeLeft.minutes} label="Mins" />
        </div>
      </div>
    </section>
  );
};

export default CounterSection;
