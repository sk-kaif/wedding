// import Image from "next/image";
// import React from "react";

// const HeroSection = () => {
//   return (
//     <section className="relative overflow-hidden bg-[#f8f4ea]">
//       <div className="relative min-h-screen ">
//         {/* Background */}
//         <Image
//           src="/fullFlowerbgofkhuas.png"
//           alt=""
//           fill
//           priority
//           // sizes=""
//           className="object-cover object-center"
//         />

//         <div className="relative z-10 min-h-screen flex flex-col items-center justify-content px-6 pt-10 pb-20 text-[#9a6a2e]">
//           {/* Arabic */}
//           <Image
//             src="/heroSectionArabic.png"
//             alt="Bismillah"
//             width={340}
//             height={120}
//             className="w-[180px] md:w-[320px] h-auto"
//           />

//           {/* Diagonal Names Layout */}
//           <div className="w-full max-w-5xl mt-24 md:mt-20">
//             {/* Arshad left */}
//             <div className="flex justify-start">
//               <h1 className="text-[58px] md:text-[120px] leading-none font-light">
//                 Arshad
//               </h1>
//             </div>

//             {/* Weds centered */}
//             <div className="relative flex items-center justify-center my-2">
//               <Image
//                 src="/wedsText.png"
//                 alt="Weds"
//                 width={900}
//                 height={80}
//                 className="relative z-10  h-auto"
//               />
//             </div>

//             {/* Afira right */}
//             <div className="flex justify-end mt-2 md:-mt-1">
//               <h1 className="text-[58px] md:text-[120px] leading-none font-light">
//                 Afira
//               </h1>
//             </div>
//           </div>

//           {/* Invite text */}
//           <div className="mt-8 md:mt-2 text-center h-[150px] md:h-auto  flex flex-col items-center justify-end">
//             <h2 className="text-[22px] display-none md:text-[42px] font-light">
//               From Nakwhwa Family
//             </h2>

//             <p className="text-[16px] md:text-[28px] font-light">
//               " With the blessings of Allah, we begin our forever, united in
//               love and faith.”
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;


//path /components\HeroSection.jsx
"use client";

import Image from "next/image";
import React, { useContext } from "react";
import { motion } from "framer-motion";
import { DoorContext } from "./DoorOverlay";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.6,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const backgroundFade = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 2.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const HeroSection = () => {
  const { hasOpened } = useContext(DoorContext);

  return (
    <section className="relative overflow-hidden bg-[#f8f4ea]">
      <div className="relative min-h-screen">
        {/* Background */}
        <motion.div
          variants={backgroundFade}
          initial="hidden"
          animate={hasOpened ? "visible" : "hidden"}
          className="absolute inset-0"
        >
          <Image
            src="/fullFlowerbgofkhuas.png"
            alt=""
            fill
            priority
            className="object-cover object-center"
          />
        </motion.div>

        <div className="relative z-10 min-h-screen flex flex-col items-center justify-content px-6 pt-10 pb-20 text-[#9a6a2e]">
          {/* Arabic */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={hasOpened ? "visible" : "hidden"}
            custom={0.1}
          >
            <Image
              src="/heroSectionArabic.png"
              alt="Bismillah"
              width={340}
              height={120}
              className="w-[180px] md:w-[320px] h-auto"
            />
          </motion.div>

          {/* Names */}
          <div className="w-full max-w-5xl mt-24 md:mt-20">
            {/* Arshad */}
            <motion.div
              className="flex justify-start"
              variants={fadeUp}
              initial="hidden"
              animate={hasOpened ? "visible" : "hidden"}
              custom={0.25}
            >
              <h1 className="text-[58px] md:text-[120px] leading-none font-light">
                Arshad
              </h1>
            </motion.div>

            {/* Weds */}
            <motion.div
              className="relative flex items-center justify-center my-2"
              variants={fadeUp}
              initial="hidden"
              animate={hasOpened ? "visible" : "hidden"}
              custom={0.45}
            >
              <Image
                src="/wedsText.png"
                alt="Weds"
                width={900}
                height={80}
                className="relative z-10 h-auto"
              />
            </motion.div>

            {/* Afira */}
            <motion.div
              className="flex justify-end mt-2 md:-mt-1"
              variants={fadeUp}
              initial="hidden"
              animate={hasOpened ? "visible" : "hidden"}
              custom={0.65}
            >
              <h1 className="text-[58px] md:text-[120px] leading-none font-light">
                Afira
              </h1>
            </motion.div>
          </div>

          {/* Invite text */}
          <motion.div
            className="mt-8 md:mt-2 text-center h-[150px] md:h-auto flex flex-col items-center justify-end"
            variants={fadeUp}
            initial="hidden"
            animate={hasOpened ? "visible" : "hidden"}
            custom={0.85}
          >
            <h2 className="text-[22px] md:text-[42px] font-light">
              From Nakwhwa Family
            </h2>

            <p className="text-[16px] md:text-[28px] font-light">
              " With the blessings of Allah, we begin our forever, united in
              love and faith.”
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;



