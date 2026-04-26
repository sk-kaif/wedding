// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// const venueImages = [
//   {
//     id: 1,
//     image: "/grandplace1.jpeg",
//   },
//   {
//     id: 2,
//     image: "/grandplace2.jpeg",
//   },
//   {
//     id: 3,
//     image: "/grandplace3.jpeg",
//   },
// ];

// const Venue = () => {
//   return (
//     <section className="bg-[#fffdfa] px-6 pt-2 pb-10 sm:px-10 sm:py-24 border-y-[1px] border-[#d6c7af]/80">
//       <div className="mx-auto max-w-6xl text-center">
//         <p className="text-[1.5rem] leading-tight font-light text-[#623D02] sm:text-[2.25rem] mt-6 md:mt-0">
//           At{" "}
//           <span className="font-medium text-[2rem] sm:text-[3.25rem]">
//             Saltanat
//           </span>{" "}
//           Banquet Hall
//         </p>

//         <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
//           {venueImages.map((item) => (
//             <div
//               key={item.id}
//               className="relative aspect-[4/4.2] overflow-hidden bg-[#efe7d9]"
//             >
//               <Image
//                 src={item.image}
//                 alt="Grand Palace Hotel venue view"
//                 fill
//                 sizes="(max-width: 640px) 100vw, 33vw"
//                 className="object-cover"
//               />
//             </div>
//           ))}
//         </div>

//         <Link
//           href="https://maps.app.goo.gl/J9JPkWiPifqJVQYR7"
//           target="_blank"
//           rel="noreferrer"
//           className="mt-8 inline-block text-2xl text-[#623D02] underline underline-offset-4 transition-opacity duration-200 hover:opacity-70 sm:mt-10"
//         >
//           View On Google Map
//         </Link>
//       </div>
//     </section>
//   );
// };

// export default Venue;

// after anioamtioann

"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";

const venueImages = [
  {
    id: 1,
    image: "/grandplace1.jpeg",
  },
  {
    id: 2,
    image: "/grandplace2.jpeg",
  },
  {
    id: 3,
    image: "/grandplace3.jpeg",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.22,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageReveal = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.95,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Venue = () => {
  return (
    <section className="bg-[#fffdfa] px-6 pt-2 pb-10 sm:px-10 sm:py-24 border-y-[1px] border-[#d6c7af]/80">
      <div className="mx-auto max-w-6xl text-center">
        {/* Heading */}
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUp}
          className="text-[1.5rem] leading-tight font-light text-[#623D02] sm:text-[2.25rem] mt-6 md:mt-0"
        >
          At{" "}
          <span className="font-medium text-[2rem] sm:text-[3.25rem]">
            Saltanat
          </span>{" "}
          Banquet Hall
        </motion.p>

        {/* Venue Images */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-5 md:mt-10 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5"
        >
          {venueImages.map((item) => (
            <motion.div
              key={item.id}
              variants={imageReveal}
              whileHover={{
                y: -6,
                transition: { duration: 0.35 },
              }}
              className="group relative aspect-[4/4.2] overflow-hidden bg-[#efe7d9]"
            >
              <motion.div
                whileHover={{
                  scale: 1.06,
                }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                }}
                className="h-full w-full"
              >
                <Image
                  src={item.image}
                  alt="Grand Palace Hotel venue view"
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700"
                />
              </motion.div>

              {/* soft overlay reveal */}
              <motion.div
                initial={{ opacity: 0.15 }}
                whileHover={{ opacity: 0 }}
                className="absolute inset-0 bg-[#fffdfa]/10"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Map Link */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.3,
          }}
        >
          <Link
            href="https://maps.app.goo.gl/J9JPkWiPifqJVQYR7"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block text-2xl text-[#623D02] underline underline-offset-4 transition-opacity duration-200 hover:opacity-70 sm:mt-10"
          >
            View On Google Map
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Venue;
