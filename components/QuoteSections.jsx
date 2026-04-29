// "use client";
// import React, { useState, useEffect, useContext } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Image from "next/image";
// import { DoorContext } from "./DoorOverlay";

// const nikkahReferences = [
//     {
//     source: "Quran (78:8)",
//     text: "Aur humne tumhe jodon mein paida kiya.",
//     theme: "نِكَاح",
//   },
//   {
//    source: "Quran (30:21)",
//     text: "Usne tumhare liye tumhari hi jins se jode banaye taake tum unse sukoon pao.",
//     theme: "NIKKAH",
//   },
//    {
//     source: "Quran (24:26)",
//     text: "Paakizah auratein paakizah mardon ke liye hain aur paakizah mard paakizah auraton ke liye.",
//     theme: "लग्न",
//   },
//   {
//     source: "Sahih Bukhari",
//     text: "Nikah meri sunnat hai, aur jisne meri sunnat se mooh moda woh mujh mein se nahi.",
//     theme: "निकाह",
//   },
//   {
//     source: "Mishkat al-Masabih",
//     text: "Jab koi shaks nikah karta hai toh usne apna aadha deen mukammal kar liya.",
//     theme: "NIKKAH",
//   },
//   {
//     source: "Sahih Muslim",
//     text: "Duniya ki behtareen mataa (sarmaya) ek neik biwi hai.",
//     theme: "نِكَاح",
//   },
//   {
//     source: "Quran (24:32)",
//     text: "Agar woh gareeb honge toh Allah unhe apne fazal se gani kar dega.",
//     theme: "NIKKAH",
//   },
//   {
//     source: "Musnad Ahmad",
//     text: "Sab se zyada barkat wala nikah woh hai jisme kharcha sab se kam ho.",
//     theme: "लग्न",
//   },
// ];

// const QuoteSections = ({ startAnimation: manualStart }) => {
//   const [index, setIndex] = useState(0);
//   const { hasOpened } = useContext(DoorContext);

//   // Safety effect: Reset index if it goes out of bounds
//   useEffect(() => {
//     if (index >= nikkahReferences.length) {
//       setIndex(0);
//     }
//   }, [index]);

//   // Safe getter
//   const currentQuote = nikkahReferences[index] || nikkahReferences[0] || {};
//   // Use either the prop or the door context
//   const shouldAnimate = manualStart ?? hasOpened;

//   useEffect(() => {
//     if (!shouldAnimate) return;
//     const timer = setInterval(() => {
//       setIndex((prev) => (prev + 1) % nikkahReferences.length);
//     }, 6000);
//     return () => clearInterval(timer);
//   }, [shouldAnimate]);

//   return (
//     <section className="relative h-[450px] flex items-center justify-center  bg-[#f8f4ea] overflow-hidden border-y border-[#d6c7af]/50">
//       {/* Decorative Background Florals */}
   

//       <div className="max-w-7xl mx-auto relative z-10">
//         <div className="flex flex-col md:flex-row items-center gap-8 md:gap-8">
          
//           {/* Section Heading / Title Box */}
//           <motion.div 
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
//             className="w-full md:w-[40%] h-[220px] flex flex-col items-center justify-center p-10 bg-[#EEEADF]/40 backdrop-blur-sm border border-[#c5a059]/20 shadow-[0_15px_35px_rgba(98,61,2,0.05)] relative"
//           >
//             {/* <div className="absolute inset-2 border border-[#c5a059]/10 rounded-[55px_12px_55px_12px]" /> */}
//             <span className="text-[15px] uppercase tracking-[0.2em] text-[#9a6a2e] font-bold pb-6">Divine Wisdom</span>
//             <h2 className="text-4xl md:text-7xl  text-[#623D02] font-medium text-center">
//           {currentQuote?.theme}
//             </h2>
//             <div className="w-12 h-[1px] bg-[#c5a059] mt-0" />
//           </motion.div>

//           {/* Quote Content Box */}
//           <div className="w-full md:w-[60%] h-[220px] flex flex-col justify-center items-center px-10 md:px-10 py-8 bg-white/40 backdrop-blur-md border border-[#c5a059]/20 shadow-[0_20px_50px_rgba(98,61,2,0.08)] relative">

         

//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//                 transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
//                 className="flex flex-col justify-start items-center"
//               >
//                 <div className="relative">
//                   <p className="text-2xl md:text-3xl tracking-[0.1em] text-[#623D02]  text-center md:text-left px-0 pb-3">
//                     {currentQuote?.text}
//                   </p>
//                 </div>
                
//                 <motion.div 
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: 0.5 }}
//                   className="flex w-full items-start justify-start gap-3"
//                 >
               
//                   <p className="text-[#9a6a2e] font-serif text-lg md:text-lg font-medium tracking-wide ">
//                     — {currentQuote?.source}
//                   </p>
//                 </motion.div>
//               </motion.div>
//             </AnimatePresence>
            
//             {/* Custom Pagination dots */}
//             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
//                 {nikkahReferences.map((_, i) => (
//                     <button 
//                       key={i} 
//                       onClick={() => setIndex(i)}
//                       className={`transition-all duration-700 rounded-full border border-[#c5a059]/30 ${i === index ? "w-8 h-2 bg-[#9a6a2e]" : "w-2 h-2 bg-[#c5a059]/20 hover:bg-[#c5a059]/40"}`} 
//                     />
//                 ))}
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default QuoteSections;

// ================
// ================ grok trs
"use client";
import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DoorContext } from "./DoorOverlay";

const nikkahReferences = [
  {
    source: "Quran (78:8)",
    text: "Aur humne tumhe jodon mein paida kiya.",
    theme: "نِكَاح",
  },
  {
    source: "Quran (30:21)",
    text: "Usne tumhare liye tumhari hi jins se jode banaye taake tum unse sukoon pao.",
    theme: "NIKKAH",
  },
  {
    source: "Quran (24:26)",
    text: "Paakizah auratein paakizah mardon ke liye hain aur paakizah mard paakizah auraton ke liye.",
    theme: "लग्न",
  },
  {
    source: "Sahih Bukhari",
    text: "Nikah meri sunnat hai, aur jisne meri sunnat se mooh moda woh mujh mein se nahi.",
    theme: "निकाह",
  },
  {
    source: "Mishkat al-Masabih",
    text: "Jab koi shaks nikah karta hai toh usne apna aadha deen mukammal kar liya.",
    theme: "NIKKAH",
  },
  {
    source: "Sahih Muslim",
    text: "Duniya ki behtareen mataa (sarmaya) ek neik biwi hai.",
    theme: "نِكَاح",
  },
  {
    source: "Quran (24:32)",
    text: "Agar woh gareeb honge toh Allah unhe apne fazal se gani kar dega.",
    theme: "NIKKAH",
  },
  {
    source: "Musnad Ahmad",
    text: "Sab se zyada barkat wala nikah woh hai jisme kharcha sab se kam ho.",
    theme: "लग्न",
  },
];

const QuoteSections = ({ startAnimation: manualStart }) => {
  const [index, setIndex] = useState(0);
  const { hasOpened } = useContext(DoorContext);

  useEffect(() => {
    if (index >= nikkahReferences.length) {
      setIndex(0);
    }
  }, [index]);

  const currentQuote = nikkahReferences[index] || nikkahReferences[0] || {};
  const shouldAnimate = manualStart ?? hasOpened;

  useEffect(() => {
    if (!shouldAnimate) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % nikkahReferences.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [shouldAnimate]);

  return (
    /* Changed h-[450px] to md:h-[450px] and py-12 for mobile breathing room */
    <section className="relative min-h-[500px] md:h-[450px] flex items-center justify-center bg-[#f8f4ea] overflow-hidden border-y border-[#d6c7af]/50 py-12 md:py-0">
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
          
          {/* Section Heading / Title Box */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            /* Changed fixed height h-[220px] to min-h on mobile */
            className="w-full md:w-[40%] min-h-[180px] md:h-[220px] flex flex-col items-center justify-center p-6 md:p-10 bg-[#EEEADF]/40 backdrop-blur-sm border border-[#c5a059]/20 shadow-[0_15px_35px_rgba(98,61,2,0.05)] relative"
          >
            <span className="text-[13px] md:text-[15px] uppercase tracking-[0.2em] text-[#9a6a2e] font-bold pb-4 md:pb-6">Divine Wisdom</span>
            <h2 className="text-7xl md:text-7xl text-[#623D02] font-medium text-center">
              {currentQuote?.theme}
            </h2>
            <div className="w-12 h-[1px] bg-[#c5a059] mt-2 md:mt-0" />
          </motion.div>

          {/* Quote Content Box */}
          {/* Changed fixed h-[220px] to min-h-[280px] on mobile to prevent layout shift during text transitions */}
          <div className="w-full md:w-[60%] min-h-[280px] md:h-[220px] flex flex-col justify-center items-center px-6 md:px-10 py-10 md:py-8 bg-white/40 backdrop-blur-md border border-[#c5a059]/20 shadow-[0_20px_50px_rgba(98,61,2,0.08)] relative">

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-start items-center w-full"
              >
                <div className="relative w-full">
                  {/* Adjusted text size for mobile (text-xl) vs desktop (text-3xl) */}
                  <p className="text-xl md:text-3xl tracking-[0.05em] md:tracking-[0.1em] text-[#623D02] text-center md:text-left pb-4">
                    {currentQuote?.text}
                  </p>
                </div>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex w-full items-center justify-center md:justify-start gap-3"
                >
                  <p className="text-[#9a6a2e] font-serif text-base md:text-lg font-medium tracking-wide">
                    — {currentQuote?.source}
                  </p>
                </motion.div>
              </motion.div>
            </AnimatePresence>
            
            {/* Custom Pagination dots - slightly higher on mobile to avoid overlapping padding */}
            <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
                {nikkahReferences.map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => setIndex(i)}
                      className={`transition-all duration-700 rounded-full border border-[#c5a059]/30 ${i === index ? "w-8 h-2 bg-[#9a6a2e]" : "w-2 h-2 bg-[#c5a059]/20 hover:bg-[#c5a059]/40"}`} 
                    />
                ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default QuoteSections;   