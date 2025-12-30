"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Image from "next/image";

export function HeroSection({ course }) {
  return (
    <div className="flex flex-col overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <ContainerScroll
        titleComponent={
          <>
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white leading-tight">
                {course?.title || "Master Your Skills"}
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                {course?.description ||
                  "Learn from industry experts and transform your career"}
              </p>
            </div>
          </>
        }
      >
        <Image
          src={`/imgs/thumbnail.jpg`}
          alt="hero"
          height={720}
          width={1400}
          className="mx-auto rounded-lg object-cover h-full object-center"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
