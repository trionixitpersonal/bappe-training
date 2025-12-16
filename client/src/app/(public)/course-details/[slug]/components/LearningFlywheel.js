"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { Repeat2, Lightbulb, Zap, Trophy, Target } from "lucide-react";

const flywheelStages = [
  {
    step: 1,
    title: "Inquire & Absorb",
    icon: Lightbulb,
    description:
      "Start by engaging with the core content. Use active reading/listening techniques (note-taking, summarizing) to build initial familiarity. Focus on 'Why' before 'How.'",
    color: "text-blue-600",
    bg: "bg-blue-50",
    ring: "ring-blue-300",
  },
  {
    step: 2,
    title: "Synthesize & Connect",
    icon: Zap,
    description:
      "Link new concepts to existing knowledge or real-life problems. Create mental models or simple diagrams. This phase moves information from short-term to working memory.",
    color: "text-purple-600",
    bg: "bg-purple-50",
    ring: "ring-purple-300",
  },
  {
    step: 3,
    title: "Apply & Implement",
    icon: Target,
    description:
      "The critical step. Immediately use the learning in a practical scenario (e.g., a project, a conversation, a task at work). Failure here is vital feedback for the next cycle.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    ring: "ring-amber-300",
  },
  {
    step: 4,
    title: "Reflect & Optimize",
    icon: Trophy,
    description:
      "Review the outcome of your application. What worked? What stalled? Adjust your strategy or re-read specific course sections. This closes the loop and drives momentum.",
    color: "text-green-600",
    bg: "bg-green-50",
    ring: "ring-green-300",
  },
];

export default function LearningFlywheel() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      // Animate the main circular icon
      tl.fromTo(
        ".flywheel-core",
        { scale: 0.5, opacity: 0, rotation: -90 },
        { scale: 1, opacity: 1, rotation: 0, duration: 0.8 }
      );

      // Staggered animation for stages
      tl.fromTo(
        ".flywheel-stage",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 },
        "-=0.4"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full py-12 md:py-20 px-4 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 md:mb-4">
            Beyond Learning: The Cycle of High-Impact Application
          </h2>
          <p className="text-base md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            True learning doesn't end when the video stops. This flywheel is
            your self-correction engine, turning theoretical knowledge into
            automatic, real-world competence that compounds over your entire
            career.
          </p>
        </div>

        <div ref={containerRef}>
          {/* Desktop: Circular Layout */}
          <div className="hidden lg:block relative min-h-[700px] w-full max-w-5xl mx-auto">
            {/* Connecting Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-full" />

            {/* The Four Stages - Positioned in circle */}
            {flywheelStages.map((stage, index) => {
              const positions = [
                "top-4 left-1/2 -translate-x-1/2", // Top
                "top-1/2 right-4 -translate-y-1/2", // Right
                "bottom-4 left-1/2 -translate-x-1/2", // Bottom
                "top-1/2 left-4 -translate-y-1/2", // Left
              ];

              return (
                <div
                  key={stage.step}
                  className={`flywheel-stage absolute w-80 ${positions[index]}`}
                >
                  <StageCard stage={stage} />
                </div>
              );
            })}
          </div>

          {/* Mobile & Tablet: Vertical Layout (No loop icon) */}
          <div className="lg:hidden space-y-6">
            {/* Stages - Vertical Stack */}
            {flywheelStages.map((stage) => (
              <div key={stage.step} className="flywheel-stage">
                <StageCard stage={stage} />
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-base md:text-lg text-slate-700 dark:text-slate-300">
            <span className="font-bold text-slate-900 dark:text-white">
              The result?
            </span>{" "}
            Every completed course becomes fuel, not just information, driving
            continuous{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              high-impact progress.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

// Separate component for stage cards
function StageCard({ stage }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-5 md:p-6 h-full hover:shadow-xl transition-shadow duration-300">
      {/* Icon & Step */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`flex-shrink-0 w-12 h-12 ${stage.bg} dark:bg-opacity-20 ${stage.color} flex items-center justify-center rounded-full ring-4 ${stage.ring} dark:ring-opacity-30 shadow-sm`}
        >
          <stage.icon className="w-6 h-6" strokeWidth={2} />
        </div>
        <span
          className={`text-xs font-bold uppercase tracking-wider ${stage.color}`}
        >
          Step {stage.step}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2">
        {stage.title}
      </h3>

      {/* Description */}
      <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
        {stage.description}
      </p>
    </div>
  );
}
