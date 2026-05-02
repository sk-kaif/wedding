"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, createContext } from "react";

export const DoorContext = createContext({ hasOpened: false });

const DoorOverlay = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <DoorContext.Provider value={{ hasOpened }}>
      <AnimatePresence onExitComplete={() => setHasOpened(true)}>
        {!isOpen && (
          <motion.div
            key="door-overlay"
            className="fixed inset-0 z-[100] flex overflow-hidden cursor-pointer"
          >
            {/* Left Door */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 1.5, ease: [0.45, 0, 0.55, 1] }}
              className="relative w-1/2 h-full bg-[#9a6a2e] border-r border-[#f8f4ea]/20 shadow-2xl flex items-center justify-end"
            >
              {/* Door Pattern/Texture */}
              {/* mobile bg image */}
              {/* <div className="absolute inset-0 bg-[url('/new-left-mobile-door-bgtexture.png')] bg-cover bg-right" /> */}

              {/* desktop bg image */}

              {/* <div className="absolute inset-0 bg-[url('/new-left-door-bgtexture.png')] bg-cover bg-right" /> */}

              {/* Mobile BG */}
              <div className="absolute inset-0 bg-[url('/new-left-mobile-door-bgtexture.png')] bg-cover bg-right md:hidden" />

              {/* Desktop BG */}
              <div className="absolute inset-0 hidden md:block bg-[url('/new-left-door-bgtexture.png')] bg-cover bg-right" />
            </motion.div>

            {/* Right Door */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 1.5, ease: [0.45, 0, 0.55, 1] }}
              className="relative w-1/2 h-full bg-[#9a6a2e] border-l border-[#f8f4ea]/20 shadow-2xl flex items-center justify-start"
            >
              {/* mobile bg image */}
              {/* <div className="absolute inset-0 bg-[url('/new-right-mobile-door-bgtexture.png')] bg-cover bg-left" /> */}

              {/* desktop bg image */}
              {/* <div className="absolute inset-0 bg-[url('/new-right-door-bgtexture.png')] bg-cover bg-left" /> */}

              {/* Mobile BG */}
              <div className="absolute inset-0 bg-[url('/new-right-mobile-door-bgtexture.png')] bg-cover bg-left md:hidden" />

              {/* Desktop BG */}
              <div className="absolute inset-0 hidden md:block bg-[url('/new-right-door-bgtexture.png')] bg-cover bg-left" />
            </motion.div>

            {/* Center Prompt */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
            >
              <motion.div
                onClick={() => setIsOpen(true)}
                exit={{ pointerEvents: "none" }}
                className="pointer-events-auto relative w-24 h-24 md:w-36 md:h-36 rounded-full flex flex-col items-center justify-center bg-[#EEEADF] text-[#623D02] shadow-[0_8px_24px_rgba(143,100,48,0.08)] border-2 border-[#623D02]/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0 0 30px rgba(0,0,0,0.5)",
                    "0 0 50px rgba(197,160,89,0.2)",
                    "0 0 30px rgba(0,0,0,0.5)",
                  ],
                }}
                transition={{
                  boxShadow: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              >
                {/* Decorative Rotating Rings */}
                <motion.div
                  className="absolute inset-2 rounded-full border border-[#c5a059]/10"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Inner Gold Ring */}
                <div className="absolute inset-[6px] rounded-full border border-[#c5a059]/20" />
                <div className="absolute inset-[14px] rounded-full border border-[#c5a059]/10" />

                {/* Text Content */}
                <div className="z-10 flex items-center justify-center text-center px-4">
                  <p className="text-[#c5a059] h-full text-center text-[12px] md:text-[15px] tracking-[0.2em] font-bold  uppercase">
                    Tap to Open
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div
        className={`${!isOpen ? "h-screen overflow-hidden" : "min-h-screen"}`}
      >
        {children}
      </div>
    </DoorContext.Provider>
  );
};

export default DoorOverlay;
