"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { BrainCircuit, Scale, Clock, Zap } from "lucide-react";

const strategies = [
  {
    title: "Cultivate Deep Work Rituals",
    description:
      "Focus is not a switch; it is a muscle. Instead of relying on fleeting motivation, we build 'cognitive fortresses.' By dedicating specific time blocks to single-tasking—free from digital fragmentation—you enter a flow state where complex course concepts are synthesized into long-term memory instantly.",
    icon: BrainCircuit,
    color: "text-teal-600",
    bg: "bg-teal-50",
    border: "group-hover:border-teal-200",
  },
  {
    title: "Systematize Your Recovery",
    description:
      "In academia, we know that learning happens during rest, not just study. To maintain balance, you must treat sleep, exercise, and social connection as non-negotiable physiological requirements. This component ensures your neural pathways have the downtime required to undergo neuroplasticity and cement new knowledge.",
    icon: Scale,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "group-hover:border-indigo-200",
  },
  {
    title: "The Compound Effect of Micro-Habits",
    description:
      "Grand goals often lead to burnout. We replace the 'all-or-nothing' approach with atomic habits. By committing to just 15 minutes of course engagement daily, you create a momentum loop. Consistency beats intensity every time, preventing the dreaded academic backlog and keeping your stress levels regulated.",
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "group-hover:border-amber-200",
  },
  {
    title: "Active Application & Real-World Transfer",
    description:
      "Theory without practice is stagnation. We bridge the gap between abstract course material and your daily life. By immediately applying one concept you learned to a real-world scenario, you move from passive consumption to active mastery, ensuring your education serves your life, not the other way around.",
    icon: Zap,
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "group-hover:border-rose-200",
  },
];

export default function AcademicFocusCards() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered entrance animation
      gsap.fromTo(
        ".strategy-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="w-full py-12 px-4 md:px-6">
      <div
        ref={containerRef}
        className="grid gap-y-8 w-full mx-auto md:w-[75%] lg:w-[66%]"
      >
        {strategies.map((item, index) => (
          <div
            key={index}
            className="strategy-card group relative flex flex-col md:flex-row items-start gap-4 p-4 rounded-2xl transition-all duration-300 hover:bg-slate-50"
          >
            {/* Icon Container with dynamic colors */}
            <div
              className={`flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-xl ${item.bg} ${item.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-sm border border-transparent ${item.border}`}
            >
              <item.icon className="w-7 h-7" strokeWidth={1.5} />
            </div>

            {/* Content Container */}
            <div className="flex flex-col gap-y-2">
              <h3 className="text-xl font-bold font-grotesk text-slate-900 leading-snug tracking-tight">
                {item.title}
              </h3>

              <p className="text-base text-slate-600 leading-relaxed tracking-wide font-light">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
