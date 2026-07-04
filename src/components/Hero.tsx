import Image from "next/image";
import dynamic from "next/dynamic";
import { FaLocationArrow } from "react-icons/fa";

import MagicButton from "./MagicButton";

const Spotlight = dynamic(
  () => import("./ui/Spotlight").then((m) => ({ default: m.Spotlight })),
  { ssr: false }
);

const TextGenerateEffect = dynamic(
  () =>
    import("./ui/TextGenerateEffect").then((m) => ({
      default: m.TextGenerateEffect,
    })),
  {
    ssr: false,
    loading: () => (
      <h1 className="text-center text-[28px] font-bold sm:text-[32px] md:text-5xl lg:text-6xl">
        Building Scalable Websites, Apps, and Cloud Solutions
      </h1>
    ),
  }
);

const Hero = () => {
  return (
    <div className="pb-16 pt-7">
      <div>
        <Spotlight
          className="-left-10 -top-40 h-screen md:-left-32 md:-top-20"
          fill="white"
        />
      </div>
      <div
        className="dark:bg-black-100 dark:bg-grid-white/[0.06] bg-grid-black-100/[0.2] absolute left-0 top-0
       flex h-screen w-full items-center justify-center bg-white"
      >
        <div
          className="dark:bg-black-100 pointer-events-none absolute inset-0 flex items-center justify-center
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>
      <div className="relative z-10 mb-10 flex justify-center px-4">
        <div className="flex max-w-[95vw] flex-col items-center justify-center md:max-w-2xl lg:max-w-[60vw]">
          <div className="mb-4 flex justify-center md:mb-6">
            <div className="size-20 overflow-hidden rounded-full border-2 border-gray-300 sm:size-24 md:size-32 lg:size-40">
              <Image
                src="/devora-logo.webp"
                alt="Devora Logo"
                width={160}
                height={160}
                priority
                className="size-full object-cover"
              />
            </div>
          </div>
          <h2 className="max-w-[90vw] text-center text-sm uppercase tracking-wide text-blue-100 sm:text-base md:text-lg md:tracking-widest">
            <span className="font-bold">Devora</span> | Fullstack Web, App &
            Cloud Solutions
          </h2>
          <TextGenerateEffect
            className="text-center text-[28px] sm:text-[32px] md:text-5xl lg:text-6xl"
            words="Building Scalable Websites, Apps, and Cloud Solutions"
          />
          <p className="mb-3 max-w-[90vw] text-center text-xs leading-relaxed sm:text-sm md:mb-4 md:text-lg md:tracking-wider lg:text-xl">
            Devora empowers businesses with robust fullstack development for
            web, mobile, and cloud platforms. We deliver end-to-end
            solutions—from modern websites and high-performance apps to scalable
            cloud infrastructure—tailored to your business needs.
          </p>
          <p className="mb-6 max-w-[90vw] text-center text-xs leading-relaxed sm:text-sm md:mb-4 md:text-lg md:tracking-wider lg:text-xl">
            Whether you need a custom web application, a cross-platform mobile
            app, or cloud-native architecture, our team brings clarity, speed,
            and technical excellence to every project.
          </p>

          <a href="#experience">
            <MagicButton
              title="Explore Our Services"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
