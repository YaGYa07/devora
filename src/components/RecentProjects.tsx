"use client";

import { useState } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";
import { FaLocationArrow } from "react-icons/fa";

import { PinContainer } from "./ui/Pin";

const RecentProjects = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const handleExpandClick = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="py-16 px-4" id="projects">
      <h1 className="heading">
        A small selection of{" "}
        <span className="text-purple">recent projects</span>
      </h1>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-8 p-2 md:gap-x-24 md:p-4">
        {projects.map(({ id, title, des, img, iconLists, siteLink }) => (
          <div
            key={id}
            className="flex h-auto w-full max-w-[570px] items-center justify-center md:h-[41rem] md:w-[570px] lg:min-h-[32.5rem]"
          >
            <PinContainer
              title="Visit Site"
              href={siteLink}
              icon={<FaLocationArrow />}
            >
              <a
                href={siteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#13162d] md:mb-10 md:aspect-auto md:h-[40vh] md:max-h-[320px] md:w-[570px]">
                  <Image
                    src={img}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 570px"
                    loading="lazy"
                    className="object-cover object-top"
                  />
                </div>
                <h1 className="line-clamp-2 text-base font-bold md:line-clamp-1 md:text-xl lg:text-2xl">
                  {title}
                </h1>
              </a>
              <div
                className={`overflow-hidden transition-all duration-700 ease-in-out ${
                  expandedId === id ? "h-auto" : "h-16"
                }`}
              >
                <p
                  className="text-sm font-light lg:text-xl lg:font-normal"
                  style={{
                    color: "#BEC1DD",
                    margin: "1vh 0",
                  }}
                >
                  {des}
                </p>
              </div>
              <span
                className="text-purple cursor-pointer"
                onClick={(e) => handleExpandClick(e, id)}
              >
                {expandedId === id ? "Show less" : "More..."}
              </span>
              <div className="mb-3 mt-7 flex items-center justify-between gap-2">
                <div className="flex items-center">
                  {iconLists.map((icon, index) => (
                    <div
                      key={icon}
                      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/[0.2] bg-black lg:size-10"
                      style={{ transform: `translateX(-${5 * index + 2}px)` }}
                    >
                      <Image
                        src={icon.startsWith("/") ? icon : `/${icon}`}
                        alt=""
                        width={24}
                        height={24}
                        loading="lazy"
                        className="p-2"
                      />
                    </div>
                  ))}
                </div>
                <a
                  href={siteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex shrink-0 items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p className="text-purple flex text-sm md:text-xs lg:text-xl">
                    Visit Site
                  </p>
                  <FaLocationArrow className="ms-3" color="#CBACF9" />
                </a>
              </div>
            </PinContainer>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentProjects;
