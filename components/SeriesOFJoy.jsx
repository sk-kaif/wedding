// import React from "react";

// const events = [
//   {
//     name: "Nikah",
//     subtitle: "June 14, 10:00 AM at <br /> Bride's Home",
//     side: "left",
//     top: "18%",
//   },
//   {
//     name: "Walima",
//     subtitle: "June 14, 10:00 AM at <br /> Bride's Home",
//     side: "right",
//     top: "40%",
//   },
//   {
//     name: "Dawat",
//     subtitle: "June 14, 10:00 AM at <br /> Bride's Home",
//     side: "left",
//     top: "62%",
//   },
//   {
//     name: "Rukhsati",
//     subtitle: "June 14, 10:00 AM at <br /> Bride's Home",
//     side: "right",
//     top: "86%",
//   },
// ];

// // Tailwind responsive left positions
// const dotPositions = [
//   "left-[50%]",
//   "left-[50.8%]",
//   "left-[46%] md:left-[48%]",
//   "left-[50%]",
// ];

// export const SeriesOFJoy = () => {
//   return (
//     <section className="bg-[#fffdfa] px-6 pt-4 pb-16 text-[#623D02] sm:px-10 sm:py-24">
//       <div className="mx-auto max-w-5xl">
//         <h2 className="text-[1.5rem]  text-center leading-tight font-light text-[#623D02] sm:text-[2.25rem] mt-6 md:mt-0">
//           A Series of{" "}
//           <span className="font-medium text-[2rem] sm:text-[3.25rem]">
//             Joyful Moments
//           </span>{" "}
//         </h2>

//         <div className="relative mx-auto mt-12 h-[380px] w-full max-w-[420px] sm:h-[420px]">
//           <svg
//             viewBox="0 0 120 420"
//             className="absolute left-1/2 top-0 h-full w-[100px] -translate-x-1/2"
//           >
//             <path
//               d="M60 28 C58 70,72 116,64 168 C58 212,42 252,50 304 C55 346,58 378,60 394"
//               fill="none"
//               stroke="#623D02"
//               strokeWidth="1.4"
//               strokeLinecap="round"
//             />
//           </svg>

//           {events.map((event, i) => (
//             <div
//               key={event.name}
//               className="absolute w-full"
//               style={{ top: event.top }}
//             >
//               {/* DOT */}
//               <div className={`absolute -translate-x-1/2 ${dotPositions[i]}`}>
//                 <div className="h-4 w-4 rounded-full bg-[#623D02]" />
//               </div>

//               {/* TEXT */}
//               <div
//                 className={`absolute top-1/2 -translate-y-1/2 ${
//                   event.side === "left"
//                     ? "md:right-[58%] right-[50%] -translate-x-10 sm:-translate-x-14"
//                     : "md:left-[58%] left-[50%] translate-x-10 sm:translate-x-14"
//                 }`}
//               >
//                 <p className="text-[1.85rem] sm:text-[3rem]">{event.name}</p>

//                 <p className="text-sm sm:text-base font-sans">
//                   {event.subtitle.split("<br />").map((part, index) => (
//                     <React.Fragment key={index}>
//                       {part}
//                       {index < event.subtitle.split("<br />").length - 1 && (
//                         <br />
//                       )}
//                     </React.Fragment>
//                   ))}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
// afteranioamtioann

"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const PATH =
  "M60 28 C58 70,72 116,64 168 C58 212,42 252,50 304 C55 346,58 378,60 394";

function TimelinePath() {
  const pathRef = useRef(null);
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true });

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = inView ? "0" : length;
    path.style.transition = inView
      ? "stroke-dashoffset 2s ease-in-out"
      : "none";
  }, [inView]);

  return (
    <svg
      ref={containerRef}
      viewBox="0 0 120 420"
      className="absolute left-1/2 top-0 h-full w-[100px] -translate-x-1/2"
    >
      <path
        ref={pathRef}
        d={PATH}
        fill="none"
        stroke="#623D02"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const events = [
  {
    name: "Haldi",
    subtitle: "June 10, 06:00 PM at <br /> Bride's Home",
    side: "left",
    top: "18%",
  },
  {
    name: "Mehdi",
    subtitle: "June 11, 06:00 PM at <br /> Bride's Home",
    side: "right",
    top: "40%",
  },
  {
    name: "Nikah",
    subtitle: "June 12, 07:00 PM at <br /> Saltanat Banquet Hall",
    side: "left",
    top: "62%",
  },
  {
    name: "Dawat",
    subtitle: "June 12, 08:00 PM at <br /> Saltanat Banquet Hall",
    side: "right",
    top: "86%",
  },
];

const dotPositions = [
  "left-[50%]",
  "left-[50.8%]",
  "left-[47%] md:left-[48%]",
  "left-[50%]",
];

export const SeriesOFJoy = () => {
  return (
    <section className="bg-[#fffdfa] px-6 pt-4 pb-16 text-[#623D02] sm:px-10 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-[1.5rem] text-center leading-tight font-light text-[#623D02] sm:text-[2.25rem] mt-6 md:mt-0"
        >
          A Series of{" "}
          <span className="font-medium text-[2rem] sm:text-[3.25rem]">
            Joyful Moments
          </span>
        </motion.h2>

        <div className="relative mx-auto mt-12 h-[380px] w-full max-w-[420px] sm:h-[420px]">
          {/* Timeline line draw */}
          <TimelinePath />

          {events.map((event, i) => (
            <div
              key={event.name}
              className="absolute w-full"
              style={{ top: event.top }}
            >
              {/* Dot */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.25,
                  duration: 0.5,
                }}
                className={`absolute -translate-x-1/2 ${dotPositions[i]}`}
              >
                <div className="h-4 w-4 rounded-full bg-[#623D02]" />
              </motion.div>

              {/* Text */}
              <motion.div
                initial={{
                  opacity: 0,
                  x: event.side === "left" ? -40 : 40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.25 + 0.2,
                  duration: 0.9,
                }}
                className={`absolute top-1/2 -translate-y-1/2 ${
                  event.side === "left"
                    ? "md:right-[58%] right-[46%] -translate-x-10 sm:-translate-x-14"
                    : "md:left-[58%] left-[46%] translate-x-10 sm:translate-x-14"
                }`}
              >
                <p className="text-[1.85rem] sm:text-[3rem]">{event.name}</p>

                <p className="text-sm sm:text-base font-sans tracking-[1.7px] leading-relaxed">
                  {event.subtitle.split("<br />").map((part, index) => (
                    <React.Fragment key={index}>
                      {part}
                      {index < event.subtitle.split("<br />").length - 1 && (
                        <br />
                      )}
                    </React.Fragment>
                  ))}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
