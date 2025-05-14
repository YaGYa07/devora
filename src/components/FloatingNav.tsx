"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "@/utils/cn";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { FaArrowDown } from "react-icons/fa";

import { Button } from "./ui/MovingBorders";

type NavItem = {
  name: string;
  link: string;
  icon?: JSX.Element;
};

const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: NavItem[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();

  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current! - scrollYProgress.getPrevious()!;

      if (scrollYProgress.get() < 0.01) {
        setVisible(false);
      } else {
        setVisible(true);
      }
    }
  });

  const resumeLink =
    "https://drive.google.com/file/d/1wy2A4K5E3X9eqGMoMHSezUMkRTyBPi77/view?usp=drive_link";

  const handleDownload = async () => {
    try {
      const a = document.createElement("a");
      a.href = resumeLink;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (error) {
      console.error("Download failed", error);
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "flex max-w-fit md:min-w-[70vw] lg:min-w-fit fixed z-[5000] top-10 inset-x-0 mx-auto px-4 sm:px-10 py-2 sm:py-5 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] items-center justify-between space-x-2 sm:space-x-4 rounded-full",
          className
        )}
        style={{
          backdropFilter: "blur(16px) saturate(180%)",
          backgroundColor: "rgba(17, 25, 40, 0.75)",
          border: "1px solid rgba(255, 255, 255, 0.125)",
        }}
      >
        <div className="flex items-center mr-6">
          <img src="/devora-logo.png" alt="Devora Logo" className="h-8 w-8 rounded-full mr-2" />
          <span className="font-bold text-white text-lg tracking-wide">Devora</span>
        </div>
        <div className="flex items-center justify-center flex-1 space-x-6">
          {navItems.map((navItem: NavItem, idx: number) => (
            <Link
              key={`link=${idx}`}
              href={navItem.link}
              className={cn(
                "relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-300 dark:hover:text-neutral-100 hover:text-white transition-colors duration-200 px-2 py-1 rounded-md hover:bg-white/10"
              )}
            >
              <span className="block sm:hidden">{navItem.icon}</span>
              <span className="!cursor-pointer text-base font-medium">{navItem.name}</span>
            </Link>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FloatingNav;
