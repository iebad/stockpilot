
import React, { useEffect, useRef, useState } from "react";

const StepsTimeline = function Component({ milestones = [] }) {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate progress based on the middle of the screen
      const triggerPoint = windowHeight / 1.6;
      const totalHeight = rect.height;
      const scrolledPast = triggerPoint - rect.top;

      let progress = scrolledPast / totalHeight;
      progress = Math.max(0, Math.min(1, progress));

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="w-full max-w-4xl mx-auto px-4 py-12 font-sans"
      ref={containerRef}
    >
      <div className="relative">
        {/* Background line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-15 w-0.5 bg-neutral-200 dark:bg-neutral-800 -translate-x-1/2" />

        {/* Animated foreground line */}
        <div
          className="absolute left-4 md:left-1/2 top-0 w-0.5 bg-black dark:bg-[#019c59] -translate-x-1/2 transition-all duration-100 ease-out z-0"
          style={{ height: `${scrollProgress * 92.4}%` }}
        />

        <div className="flex flex-col gap-16 md:gap-24 relative z-10">
          {milestones.map((milestone, index) => {
            const itemThreshold = index / (milestones.length - 1 || 1);
            const isActive = scrollProgress >= itemThreshold - 0.05;
            const isEven = index % 2 === 0;

            const dotClasses = isActive
              ? "border-black bg-white dark:border-[#019c59] dark:bg-[#050505] scale-125"
              : "border-neutral-300 bg-neutral-300 dark:border-neutral-700 dark:bg-neutral-700 scale-100";

            return (
              <div
                key={milestone.id}
                className={`relative flex flex-col md:flex-row ${
                  isEven ? "md:flex-row-reverse" : ""
                } items-start w-full group`}
              >
                {/* The Dot */}
                <div
                  className={`absolute left-4 md:left-1/2 top-16 w-4 h-4 rounded-full border-2 -translate-x-1/2 mt-1.5 transition-all duration-500 z-20 ${dotClasses}`}
                />

                {/* Desktop Empty Space */}
                <div className="hidden md:block w-1/2" />

                {/* Content Card */}
                <div
                  className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                    isEven
                      ? "md:pr-12 md:text-right"
                      : "md:pl-12 md:text-left"
                  } transition-all duration-700 ease-out ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-30 translate-y-8"
                  }`}
                >
                    <div className="mb-3 border bg-linear-to-tl from-[#050505] relative to-[#0c0c0c] rounded-2xl py-2 inline-block">
                        <div className="inline-block pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.10),transparent_55%)]" />
                        <div className="px-3 py-1 text-6xl font-bold bg-linear-to-tr text-transparent bg-clip-text from-[#019c59] to-[#005530]">
                          {milestone.number}
                        </div>
                    </div>

                  <h3 className="text-4xl font-medium text-black dark:text-white">
                    {milestone.title}
                  </h3>

                  <p className="mt-3 text-light text-lg text-neutral-600 dark:text-neutral-400">
                    {milestone.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default StepsTimeline;