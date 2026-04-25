import Image from "next/image";
import React from "react";

const venueImages = [1, 2, 3];

const Venue = () => {
  return (
    <section className="bg-[#fffdfa] px-6 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-[2rem] leading-tight text-[#623D02] sm:text-[3.25rem]">
          At Grand Palace Hotel
        </p>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
          {venueImages.map((item) => (
            <div
              key={item}
              className="relative aspect-[4/4.2] overflow-hidden bg-[#efe7d9]"
            >
              <Image
                src="/grandplace.png"
                alt="Grand Palace Hotel venue view"
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Grand+Palace+Hotel"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block text-lg text-[#623D02] underline underline-offset-4 transition-opacity duration-200 hover:opacity-70 sm:mt-10"
        >
          View On Google Map
        </a>
      </div>
    </section>
  );
};

export default Venue;
