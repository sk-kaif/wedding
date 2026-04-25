import Image from "next/image";
import React from "react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#f8f4ea]">
      <div className="relative min-h-screen">
        {/* Background */}
        <Image
          src="/fullFlowerbgofkhuas.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="relative z-10 min-h-screen flex flex-col items-center px-6 pt-10 pb-20 text-[#9a6a2e]">
          {/* Arabic */}
          <Image
            src="/heroSectionArabic.png"
            alt="Bismillah"
            width={340}
            height={120}
            className="w-[180px] md:w-[320px] h-auto"
          />

          {/* Diagonal Names Layout */}
          <div className="w-full max-w-5xl mt-14 md:mt-20">
            {/* Nawab left */}
            <div className="flex justify-start">
              <h1 className="text-[58px] md:text-[120px] leading-none font-light">
                Nawab
              </h1>
            </div>

            {/* Weds centered */}
            <div className="relative flex items-center justify-center my-2">
              <Image
                src="/wedsText.png"
                alt="Weds"
                width={900}
                height={80}
                className="relative z-10  h-auto"
              />
            </div>

            {/* Lily right */}
            <div className="flex justify-end mt-2 md:-mt-1">
              <h1 className="text-[58px] md:text-[120px] leading-none font-light">
                Lily
              </h1>
            </div>
          </div>

          {/* Invite text */}
          <div className="mt-20 md:mt-2 text-center">
            <h3 className="text-[22px] md:text-[42px] font-light">
              To Ahmed Jamil Sahab
            </h3>

            <p className="text-[13px] md:text-[28px] font-light">
              &amp; Respective Family Members
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
