// import React from "react";

// const Footer = () => {
//   return (
//     <section
//       className="h-[280px] sm:h-[350px] md:h-[450px] bg-cover bg-left md:bg-center bg-no-repeat px-6 text-[#623D02]"
//       style={{ backgroundImage: "url('/footerBg.png')" }}
//     >
//       <div className="mx-auto flex h-full max-w-5xl items-center justify-center">
//         <h2 className="text-[1.5rem] leading-tight font-light text-[#623D02] sm:text-[2.25rem] mt-6 md:mt-0">
//           We can't wait <br className="hidden" /> to <br />
//           <span className="font-medium text-[2rem] sm:text-[3.25rem]">
//             celebrate with you!{" "}
//           </span>
//         </h2>
//       </div>
//     </section>
//   );
// };

// export default Footer;

// afteranioamtioann

// "use client";

// import React from "react";
// import { motion } from "framer-motion";

// const Footer = () => {
//   return (
//     <>
//       <section
//         className="relative overflow-hidden h-[150px] sm:h-[350px] md:h-[450px] bg-cover bg-left md:bg-center bg-no-repeat px-6 text-[#623D02]"
//         style={{ backgroundImage: "url('/footer4x.png')" }}
//         // style={{ backgroundImage: "url('/footerBg.png')" }}
//       >
//         {/* Soft background fade in */}
//         <motion.div
//           initial={{ scale: 1.08, opacity: 0 }}
//           whileInView={{ scale: 1, opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{
//             duration: 1.8,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//           className="absolute inset-0"
//         />

//         <div className="mx-auto flex h-full max-w-5xl items-center justify-center text-center">
//           <motion.h2
//             initial={{
//               opacity: 0,
//               y: 45,
//             }}
//             whileInView={{
//               opacity: 1,
//               y: 0,
//             }}
//             viewport={{ once: true, amount: 0.5 }}
//             transition={{
//               duration: 1.3,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//             animate={{
//               y: [0, -4, 0],
//             }}
//             className="text-[1.5rem] leading-tight font-light text-[#623D02] sm:text-[2.25rem] mt-6 md:mt-0"
//           >
//             We can't wait <br className="hidden sm:block" />
//             to <br />
//             <motion.span
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               viewport={{ once: true }}
//               transition={{
//                 delay: 0.45,
//                 duration: 1,
//               }}
//               className="font-medium text-[2rem] sm:text-[3.25rem] inline-block"
//             >
//               celebrate with you!
//             </motion.span>
//           </motion.h2>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Footer;

"use client";

import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <>
      <section
        className="relative overflow-hidden h-[150px] sm:h-[350px] md:h-[250px] bg-cover bg-left md:bg-center bg-no-repeat px-6 text-[#623D02]"
        style={{ backgroundImage: "url('/footer4x.png')" }}
      >
        {/* Soft background fade in (faster & smoother) */}
        <motion.div
          initial={{ scale: 1.05, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="absolute inset-0"
        />

        <div className="mx-auto flex h-full max-w-5xl items-center justify-center text-center">
          <motion.h2
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            animate={{
              y: [0, -3, 0], // subtle floating effect
            }}
            className="text-[1.5rem] leading-tight font-light text-[#623D02] sm:text-[2.25rem] mt-6 md:mt-0"
          >
            We can't wait <br className="hidden sm:block" />
            to <br />
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.2,
                duration: 0.6,
              }}
              className="font-medium text-[2rem] sm:text-[3.25rem] inline-block"
            >
              celebrate with you!
            </motion.span>
          </motion.h2>
        </div>
      </section>
    </>
  );
};

export default Footer;
