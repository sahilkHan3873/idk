"use client";

import { motion } from "motion/react";
import { Menu, ChevronDown } from "lucide-react";
const navs = [
  { name: "Product", path: "/products", dropdown: true },
  { name: "Solutions", path: "/solutions", dropdown: true },
  { name: "Developers", path: "/developers", dropdown: true },
  { name: "Pricing", path: "/pricing" },
  { name: "Blog", path: "/blog" },
];
export const Navbar = () => {


  return (
    <nav className="w-full h-20 border-b border-[#8e979f] text-[#000000]">
      <div className="border-l border-r h-full w-7xl mx-auto border-[#8e979f] flex">
        <button className="tracking-tight font-bold w-[150px]">SNOW</button>
        <div></div>
        <div className="h-full w-full px-10">
          <div className="flex justify-end items-center h-full gap-13">
            {navs.map((item, idx) => (
              <div key={idx}>{item.name}</div>
            ))}
          </div>
        </div>
        <motion.div
          className="relative group h-full w-[250px] border-l border-[#8e979f] flex items-center justify-center overflow-hidden"
          initial="rest"
          whileHover="hover"
        >
          <motion.div
            variants={{
              rest: { y: "100%" },
              hover: { y: "0%" },
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 bg-[#FFB101]"
          />
          <button className="tracking-tight z-10 px-12 py-7 rounded-full ">
            TALK TO ME
          </button>
        </motion.div>
      </div>
    </nav>
  );
};
