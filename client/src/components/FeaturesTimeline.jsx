
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";


// Experience Card
const ExperienceCard = ({
  icon,
  title,
  points,
  description,
}) => {
    const Icon = icon;
  return (
    <div className="space-y-4 sm:ml-10">
      <div className="mb-2 sm:flex gap-3 sm:items-center">
        <div className="bg-[#050505] dark:bg-[#f1f1f1] max-sm:mb-3 flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted sm:size-18">
          <Icon
            className="size-8 sm:size-10 text-[#019c59]"
          />
        </div>

        <div>
            <Link to="/register" className="text-[13px] bg-[#019c59] text-[#f1f1f1] py-1 px-3 rounded-full">Try now</Link>
          <h3 className="text-lg text-[#050505] dark:text-[#f1f1f1] font-semibold sm:text-4xl mt-2">{title}</h3>
        </div>
      </div>


      <p className="max-w-145 max-sm:text-sm pt-3 text-gray-500">
        {description}
      </p>


      <div className="space-y-3 text-[#050505] dark:text-[#f1f1f1] text-sm sm:text-base">
        {points.map((points, index) => {    
            return (
  <motion.div
    key={index}
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.8 }}
    transition={{ duration: 0.5, delay: index * 0.15 }}
  >
    <p className="flex items-center gap-2 text-[14px]">
      {/* Animated circle and check */}
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
      >
        {/* Circle draws first */}
        <motion.circle
          cx="12"
          cy="12"
          r="9"
          stroke="#019c59"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: index * 0.15 + 0.45,
            ease: "easeInOut",
          }}
        />

        {/* Checkmark draws after circle */}
        <motion.path
          d="M8 12.5L10.5 15L16 9.5"
          stroke="#019c59"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.35,
            delay: index * 0.15 + 0.95,
            ease: "easeInOut",
          }}
        />
      </svg>

      {points}
    </p>
  </motion.div>
            )
        })}
      </div>
    </div>
  );
};

// Timeline Row
const TimelineRow = ({ index, content, isLast }) => {
  const rowRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 70%", "start 45%"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    mass: 0.5,
  });

  const opacity = useTransform(progress, [0, 1], [0, 1]);
  const y = useTransform(progress, [0, 1], [32, 0]);

  return (
    <li
      ref={rowRef}
      className={`relative ${!isLast ? "pb-10 sm:pb-56" : ""}`}
    >
        <div className="bg-[#f1f1f1] dark:bg-[#050505] w-10 flex left-5 -top-5 h-24 absolute"/>
      <motion.div
        style={{ opacity, y }}
        className="absolute left-7 text-[#050505] dark:text-[#f1f1f1] -translate-x-1/2 px-1 text-center text-4xl font-normal text-muted-foreground sm:left-9 sm:text-5xl"
      >
        {index}
      </motion.div>

      <motion.div
        style={{ opacity, y }}
        className="min-w-0 pl-16 sm:pl-20"
      >
        {content}
      </motion.div>
    </li>
  );
};

// Main Timeline
const FeaturesTimeline = ({
  data,
  eyebrow = "What StockPilot Offers",
  heading = "Powerful tools for everyday operations.",
  className = "",
}) => {

    const timelineRef = useRef(null);

const { scrollYProgress: timelineProgress } = useScroll({
  target: timelineRef,
  offset: ["start 70%", "end 70%"],
});
  return (
    <section className={`bg-background py-8 sm:py-16 lg:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl space-y-8 sm:px-6 lg:px-8">

        <div className="space-y-6">
          <p className="text-lg font-medium text-[#019c59] text-primary sm:text-xl">
            {eyebrow}
          </p>

          <h2 className="text-2xl text-[#050505] dark:text-[#f1f1f1] font-semibold sm:text-3xl lg:text-5xl">
            {heading}
          </h2>
        </div>

        <ol ref={timelineRef} className="relative list-none">

              {/* Background line */}
        <div className="absolute left-7 top-0 h-full w-0.5 bg-border sm:left-9" />
        
        {/* Animated line */}
        <motion.div
          style={{ scaleY: timelineProgress }}
          className="absolute left-7 top-0 h-full w-0.5 origin-top bg-[#019c59] sm:left-9"
        />

          <li className="h-16 sm:h-30" />

          {data.map((item, index) => (
            <TimelineRow
              key={item.id}
              index={item.id}
              isLast={index === data.length - 1}
              content={<ExperienceCard {...item} />}
            />
          ))}
        </ol>

      </div>
    </section>
  );
};

export default FeaturesTimeline;