"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/utils/cn";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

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
      if (scrollYProgress.get() < 0.01) {
        setVisible(false);
      } else {
        setVisible(true);
      }
    }
  });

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
          "flex max-w-fit md:min-w-[70vw] lg:min-w-fit fixed z-[5000] top-4 sm:top-6 md:top-10 inset-x-0 mx-auto px-2 sm:px-4 md:px-10 py-1 sm:py-2 md:py-5 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] items-center justify-between space-x-1 sm:space-x-2 md:space-x-4 rounded-full",
          className
        )}
        style={{
          backdropFilter: "blur(16px) saturate(180%)",
          backgroundColor: "rgba(17, 25, 40, 0.75)",
          border: "1px solid rgba(255, 255, 255, 0.125)",
        }}
      >
        <div className="flex items-center mr-2 sm:mr-4 md:mr-6">
          <Image
            src="/devora-logo.webp"
            alt="Devora Logo"
            width={32}
            height={32}
            className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 rounded-full mr-1 sm:mr-2"
          />
          <span className="font-bold text-white text-sm sm:text-base md:text-lg tracking-wide">Devora</span>
        </div>
        <div className="flex items-center justify-center flex-1 space-x-2 sm:space-x-4 md:space-x-6">
          {navItems.map((navItem: NavItem, idx: number) => (
            <Link
              key={`link=${idx}`}
              href={navItem.link}
              className={cn(
                "relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-300 dark:hover:text-neutral-100 hover:text-white transition-colors duration-200 px-1 py-1 sm:px-2 rounded-md hover:bg-white/10"
              )}
            >
              <span className="block sm:hidden">{navItem.icon}</span>
              <span className="!cursor-pointer text-xs sm:text-sm md:text-base font-medium">{navItem.name}</span>
            </Link>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FloatingNav;
