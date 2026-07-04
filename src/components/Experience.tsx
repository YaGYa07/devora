import Image from "next/image";
import { workExperience } from "@/data";

import { Button } from "./ui/MovingBorders";

const Experience = () => {
  return (
    <section className="py-16 px-4" id="experience">
      <h1 className="heading">
        Our <span className="text-purple">Experience in Fullstack Web, App & Cloud Solutions</span>
      </h1>
      <div className="mt-8 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:mt-12 md:gap-10 lg:grid-cols-4">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            // className="flex-1 text-black transition-all duration-300 hover:bg-opacity-90 dark:text-white"
            borderRadius="1.75rem"
            style={{
              background:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              borderRadius: `calc(1.75rem * 0.96)`,
              boxShadow: "none",
            }}
          >
            <div className="flex flex-col gap-2 p-3 py-6 md:p-5 lg:flex-row lg:items-center lg:p-10">
              <Image
                src={card.thumbnail}
                alt={card.title}
                width={128}
                height={128}
                loading="lazy"
                className="w-16 md:w-20 lg:w-32 h-auto"
              />
              <div className="lg:ms-5">
                <h1 className="text-start text-xl font-bold md:text-2xl">
                  {card.title}
                </h1>
                <p className="text-white-100 mt-3 text-start font-semibold">
                  {card.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default Experience;
