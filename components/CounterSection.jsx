// "use client";

// import Image from "next/image";
// import React, { useEffect, useState } from "react";

// const TARGET_DATE = new Date(2026, 5, 15, 0, 0, 0).getTime();

// const getTimeLeft = () => {
//   const difference = TARGET_DATE - Date.now();

//   if (difference <= 0) {
//     return {
//       days: "00",
//       hours: "00",
//       minutes: "00",
//       seconds: "00",
//     };
//   }

//   const days = Math.floor(difference / (1000 * 60 * 60 * 24));
//   const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
//   const minutes = Math.floor((difference / (1000 * 60)) % 60);
//   const seconds = Math.floor((difference / 1000) % 60);

//   return {
//     days: String(days).padStart(2, "0"),
//     hours: String(hours).padStart(2, "0"),
//     minutes: String(minutes).padStart(2, "0"),
//     seconds: String(seconds).padStart(2, "0"),
//   };
// };

// const CounterCard = ({ value, label }) => (
//   <div className="flex h-30 w-30 flex-col items-center justify-center bg-[#EEEADF] text-[#623D02] shadow-[0_8px_24px_rgba(143,100,48,0.08)] sm:h-32 md:h-40 sm:w-32 md:w-40">
//     <p className="text-3xl leading-none sm:text-4xl">{value}</p>
//     <p className="md:mt-3 mt-1 text-lg tracking-wide sm:text-lg">{label}</p>
//   </div>
// );

// const CounterSection = () => {
//   const [timeLeft, setTimeLeft] = useState({
//     days: "00",
//     hours: "00",
//     minutes: "00",
//     seconds: "00",
//   });

//   useEffect(() => {
//     const updateTimeLeft = () => {
//       setTimeLeft(getTimeLeft());
//     };

//     updateTimeLeft();

//     const intervalId = window.setInterval(updateTimeLeft, 1000);

//     return () => window.clearInterval(intervalId);
//   }, []);

//   return (
//     <section className="relative overflow-hidden bg-[#fffdfa] px-6 py-20 sm:px-2 sm:py-28 border-x-none border-y-[1px] border-[#d6c7af]/80">
//       <Image
//         src="/leftSideofCounter.png"
//         alt=""
//         width={100}
//         height={100}
//         className="pointer-events-none absolute left-4 top-4 h-14 w-14 sm:left-0 sm:top-6 sm:h-55 sm:w-55"
//       />

//       <Image
//         src="/rigthSideofCounter.png"
//         alt=""
//         width={100}
//         height={100}
//         className="pointer-events-none absolute bottom-4 right-4 h-14 w-14 sm:bottom-6 sm:right-0 sm:h-55 sm:w-55"
//       />

//       <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
//         <p className="text-[1.5rem] leading-tight font-light text-[#623D02] sm:text-[2.25rem] mt-6 md:mt-0">
//           On{" "}
//           <span className="font-medium text-[2rem] sm:text-[3.25rem]">
//             15th
//           </span>{" "}
//           June 2026
//         </p>

//         <div className="mt-7 flex flex-wrap items-center justify-center gap-5 sm:mt-12 sm:gap-10">
//           <CounterCard value={timeLeft.days} label="Days" />
//           <CounterCard value={timeLeft.hours} label="Hours" />
//           <CounterCard value={timeLeft.minutes} label="Mins" />
//           <CounterCard value={timeLeft.seconds} label="Secs" />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CounterSection;

"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TARGET_DATE = new Date(2026, 5, 14, 0, 0, 0).getTime();

const getTimeLeft = () => {
  const difference = TARGET_DATE - Date.now();

  if (difference <= 0) {
    return {
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
    };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.92,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const CounterCard = ({ value, label }) => (
  <motion.div
    variants={cardVariants}
    className="flex h-30 w-30 flex-col items-center justify-center bg-[#EEEADF] text-[#623D02] shadow-[0_8px_24px_rgba(143,100,48,0.08)] sm:h-32 md:h-40 sm:w-32 md:w-40"
  >
    <motion.p
      key={value}
      initial={{ scale: 1.08, opacity: 0.7 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="text-3xl leading-none sm:text-4xl"
    >
      {value}
    </motion.p>

    <p className="md:mt-3 mt-1 text-lg tracking-wide sm:text-lg">{label}</p>
  </motion.div>
);

const CounterSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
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
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      variants={fadeUp}
      className="relative overflow-hidden bg-[#fffdfa] px-6 py-20 sm:px-2 sm:py-28 border-x-none border-y-[1px] border-[#d6c7af]/80"
    >
      {/* Corner florals */}
      <motion.div>
        <Image
          src="/leftSideofCounter.png"
          alt=""
          width={100}
          height={100}
          className="pointer-events-none absolute left-4 top-4 h-14 w-14 sm:left-0 sm:top-6 sm:h-55 sm:w-55"
        />
      </motion.div>

      <motion.div>
        <Image
          src="/rigthSideofCounter.png"
          alt=""
          width={100}
          height={100}
          className="pointer-events-none absolute bottom-4 right-4 h-14 w-14 sm:bottom-6 sm:right-0 sm:h-55 sm:w-55"
        />
      </motion.div>

      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.p
          variants={fadeUp}
          className="text-[1.5rem] leading-tight font-light text-[#623D02] sm:text-[2.25rem] mt-6 md:mt-0"
        >
          On{" "}
          <span className="font-medium text-[2rem] sm:text-[3.25rem]">
            14th
          </span>{" "}
          June 2026
        </motion.p>

        <motion.div
          variants={containerVariants}
          className="mt-7 flex flex-wrap items-center justify-center gap-5 sm:mt-12 sm:gap-10"
        >
          <CounterCard value={timeLeft.days} label="Days" />
          <CounterCard value={timeLeft.hours} label="Hours" />
          <CounterCard value={timeLeft.minutes} label="Mins" />
          <CounterCard value={timeLeft.seconds} label="Secs" />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CounterSection;
