import React from "react";

const events = [
  { name: "Nikah", side: "left", top: "18%" },
  { name: "Walima", side: "right", top: "40%" },
  { name: "Dawat", side: "left", top: "62%" },
  { name: "Rukhsati", side: "right", top: "86%" },
];

// exact x positions matching curve bends
const dotPositions = ["50%", "50.8%", "48%", "50%"];

export const SeriesOFJoy = () => {
  return (
    <section className="bg-[#fffdfa] px-6 py-20 text-[#623D02] sm:px-10 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-[2rem] sm:text-[3.25rem]">
          A Series of Joyful -
        </h2>

        <div className="relative mx-auto mt-12 h-[380px] w-full max-w-[420px] sm:h-[420px]">
          {/* CURVED LINE (unchanged) */}
          <svg
            viewBox="0 0 120 420"
            className="absolute left-1/2 top-0 h-full w-[100px] -translate-x-1/2"
          >
            <path
              d="M60 28 C58 70,72 116,64 168 C58 212,42 252,50 304 C55 346,58 378,60 394"
              fill="none"
              stroke="#623D02"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>

          {events.map((event, i) => (
            <div
              key={event.name}
              className="absolute w-full"
              style={{ top: event.top }}
            >
              {/* Dot aligned to curve */}
              <div
                className="absolute -translate-x-1/2"
                style={{ left: dotPositions[i] }}
              >
                <div className="h-4 w-4 rounded-full bg-[#623D02]" />
              </div>

              <p
                className={`absolute top-1/2 -translate-y-1/2 text-[1.85rem] sm:text-[3rem] ${
                  event.side === "left"
                    ? "right-[58%] -translate-x-10 sm:-translate-x-14"
                    : "left-[58%] translate-x-10 sm:translate-x-14"
                }`}
              >
                {event.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
