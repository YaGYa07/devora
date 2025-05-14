import { FaLocationArrow } from "react-icons/fa";

import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const Hero = () => {
  return (
    <div className="pb-16 pt-7">
      <div>
        <Spotlight
          className="-left-10 -top-40 h-screen md:-left-32 md:-top-20"
          fill="white"
        />
        <Spotlight
          className="left-full top-10 h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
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
      <div className="relative z-10 mb-10 flex justify-center">
        <div className="flex max-w-[89vw] flex-col items-center justify-center md:max-w-2xl lg:max-w-[60vw]">
          {/* Logo container */}
          <div className="mb-6 flex justify-center">
            <div className="size-24 overflow-hidden rounded-full border-2 border-gray-300 md:size-32 lg:size-40">
              {/* Replace with Devora's logo */}
              <img
                src="/devora-logo.png"
                alt="Devora Logo"
                className="size-full object-cover"
              />
            </div>
          </div>
          <h2 className="max-w-80 text-center text-lg uppercase tracking-widest text-blue-100">
            <span className="font-bold">Devora</span> | Fullstack Web, App & Cloud Solutions
          </h2>
          <TextGenerateEffect
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
            words="Building Scalable Websites, Apps, and Cloud Solutions"
          />
          <p className="mb-4 text-center text-sm md:text-lg md:tracking-wider lg:text-2xl">
            Devora empowers businesses with robust fullstack development for web, mobile, and cloud platforms. We deliver end-to-end solutions—from modern websites and high-performance apps to scalable cloud infrastructure—tailored to your business needs.
          </p>
          <p className="mb-4 text-center text-sm md:text-lg md:tracking-wider lg:text-2xl">
            Whether you need a custom web application, a cross-platform mobile app, or cloud-native architecture, our team brings clarity, speed, and technical excellence to every project.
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
