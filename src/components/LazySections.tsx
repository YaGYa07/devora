"use client";

import dynamic from "next/dynamic";
import { useInView } from "@/hooks/useInView";

function createLazySection(
  importFn: () => Promise<{ default: React.ComponentType }>,
  minHeight = "24rem"
) {
  const Component = dynamic(importFn, { ssr: false });

  return function LazySection() {
    const { ref, inView } = useInView({ rootMargin: "150px" });

    return (
      <div ref={ref} style={{ minHeight: inView ? undefined : minHeight }}>
        {inView ? <Component /> : null}
      </div>
    );
  };
}

export const LazyGrid = createLazySection(() => import("@/components/Grid"));
export const LazyRecentProjects = createLazySection(
  () => import("@/components/RecentProjects"),
  "32rem"
);
export const LazyExperience = createLazySection(
  () => import("@/components/Experience"),
  "28rem"
);
export const LazyApproach = createLazySection(
  () => import("@/components/Approach"),
  "28rem"
);
export const LazyFooter = createLazySection(
  () => import("@/components/Footer"),
  "16rem"
);
