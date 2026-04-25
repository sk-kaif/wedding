"use client";

import Image from "next/image";
import React, { useState } from "react";

const nonVegMenu = [
  {
    title: "Beverages",
    items:
      "Lemonade, Iced Tea, Cold Coffee, Fresh Juices, Soft Drinks, Mocktails, Lassi, Buttermilk, Coconut Water",
  },
  {
    title: "Starters",
    items:
      "Spring Rolls, Paneer Tikka, Chicken Wings, Samosas, Nachos, Kebabs, Garlic Bread, Bruschetta",
  },
  {
    title: "Main Course",
    items:
      "Butter Chicken, Mutton Biryani, Chicken Korma, Nihari, Dal Makhani, Roti, Naan, Pasta, Pizza",
  },
  {
    title: "Sweets",
    items:
      "Gulab Jamun, Rasmalai, Ice Cream, Brownies, Jalebi, Kheer, Cheesecake",
  },
  {
    title: "Fun Stalls",
    items:
      "Chaat Stall, Pasta Stall, Dosa Stall, Pani Puri Stall, Kulfi Falooda Stall, Mocktail Bar",
  },
];

const vegMenu = [
  {
    title: "Beverages",
    items:
      "Mango Lassi, Rose Sharbat, Fresh Lime Soda, Cold Coffee, Fruit Punch, Jaljeera, Buttermilk, Coconut Water",
  },
  {
    title: "Starters",
    items:
      "Paneer Tikka, Hara Bhara Kebab, Veg Spring Rolls, Cheese Balls, Dahi Puri, Crispy Corn, Veg Cutlets",
  },
  {
    title: "Main Course",
    items:
      "Paneer Butter Masala, Veg Biryani, Dal Makhani, Malai Kofta, Mix Veg, Shahi Paneer, Butter Naan, Tandoori Roti",
  },
  {
    title: "Sweets",
    items:
      "Gulab Jamun, Rasmalai, Jalebi Rabdi, Gajar Halwa, Kheer, Kulfi, Chocolate Mousse",
  },
  {
    title: "Fun Stalls",
    items:
      "Live Chaat Counter, Dosa Stall, Pav Bhaji Stall, Pasta Counter, Pani Puri Stall, Kulfi Falooda Stall",
  },
];

const Khuasekhidmat = () => {
  const [activeMenu, setActiveMenu] = useState("nonveg");

  const menuSections = activeMenu === "nonveg" ? nonVegMenu : vegMenu;

  return (
    <section className="relative overflow-hidden bg-[#fffdfa] px-6 py-20 sm:px-10 sm:py-24">
      <Image
        src="/fullFlowerbgofkhuas.png"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-95"
      />

      <div className="relative z-10 mx-auto max-w-6xl text-[#8f6430]">
        <h2 className="text-center text-[2rem] leading-tight sm:text-[3.25rem]">
          Khuas e Khidmat
        </h2>

        {/* Toggle */}
        <div className="mt-8 flex items-center justify-center gap-8 text-base sm:mt-10 sm:text-lg">
          <button
            onClick={() => setActiveMenu("nonveg")}
            type="button"
            className={`cursor-pointer transition-all duration-300 pb-1 ${
              activeMenu === "nonveg"
                ? "border-b border-[#8f6430]"
                : "opacity-70"
            }`}
          >
            Non - Veg
          </button>

          <button
            onClick={() => setActiveMenu("veg")}
            type="button"
            className={`cursor-pointer transition-all duration-300 pb-1 ${
              activeMenu === "veg" ? "border-b border-[#8f6430]" : "opacity-70"
            }`}
          >
            Vegetarian
          </button>
        </div>

        {/* Menu Table */}
        <div className="mt-8 overflow-hidden border border-[#d6c7af]/80 bg-[#fffdf8]/75  sm:mt-10">
          {menuSections.map((section, index) => (
            <div
              key={section.title}
              className={` grid min-h-16 grid-cols-[92px_1fr] sm:grid-cols-[140px_1fr] ${
                index !== menuSections.length - 1
                  ? "border-b border-[#d6c7af]/80"
                  : ""
              }`}
            >
              <div className="flex items-center justify-center bg-[#7b5418] px-3 py-4 text-center text-[1rem] text-[#fff8ee] sm:text-[1.5rem]">
                {section.title}
              </div>

              <div className="flex items-center px-4 py-4 text-[0.72rem] tracking-[1.7px] leading-relaxed sm:px-6 sm:text-[1.2rem]">
                {section.items}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Khuasekhidmat;
