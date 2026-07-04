import { navItems } from "@/data/nav";

import FloatingNav from "@/components/FloatingNav";
import Hero from "@/components/Hero";
import {
  LazyApproach,
  LazyExperience,
  LazyFooter,
  LazyGrid,
  LazyRecentProjects,
} from "@/components/LazySections";

const Home = () => {
  return (
    <main className="bg-black-100 relative mx-auto flex flex-col items-center justify-center overflow-hidden text-clip px-5 sm:px-10">
      <div className="w-full max-w-7xl">
        <FloatingNav navItems={navItems} />
        <Hero />
        <LazyGrid />
        <LazyRecentProjects />
        <LazyExperience />
        <LazyApproach />
        <LazyFooter />
      </div>
    </main>
  );
};

export default Home;
