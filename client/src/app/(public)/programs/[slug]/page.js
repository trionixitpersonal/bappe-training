"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { HeroParallax } from "@/components/ui/hero-parallax";
import CourseCard from "../../../../components/ui/CourseCard";
import { CardsCarousel } from "@/sections/CardsCarousel";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function ProgramDetails() {
  const params = useParams();
  const slug = params?.slug;
  const [program, setProgram] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProgram = async () => {
      if (!slug) return;

      try {
        setIsLoading(true);
        setError(null);

        // Step 1: Fetch programs list to find program_id (UUID) from slug
        const programsResponse = await fetch(
          `${base_url}/public/read/programs`
        );

        if (!programsResponse.ok) {
          throw new Error("Failed to fetch programs list");
        }

        const programs = await programsResponse.json();
        const foundProgram = programs.find((p) => p.slug === slug);

        if (!foundProgram) {
          throw new Error("Program not found");
        }

        // Step 2: Use the program_id (UUID) to fetch full program details
        const programId = foundProgram.id;
        const response = await fetch(
          `${base_url}/public/read/program/${programId}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch program details");
        }

        const data = await response.json();
        setProgram(data);
      } catch (err) {
        console.error("Error fetching program:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProgram();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="w-full h-full py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-600">Loading program...</p>
        </div>
      </div>
    );
  }

  if (error || !program) {
    return (
      <div className="w-full h-full py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-red-500">{error || "Program not found"}</p>
        </div>
      </div>
    );
  }

  // Transform courses to products format for HeroParallax
  const products =
    program.courses_list?.map((course) => ({
      title: course.title,
      link: `/course-details/${course.slug}`,
      thumbnail: course.thumbnail_url || "/imgs/thumbnail_1.jpg",
    })) || [];

  // Create header from program data
  const header = {
    title: program.title,
    description: program.description,
  };

  return (
    <>
      <HeroParallax header={header} products={products} />
      <section className="box-border caret-transparent max-w-none w-full mx-auto px-0 md:max-w-[1200px] md:px-9">
        <div className="box-border caret-transparent gap-x-[normal] flex grid-cols-[repeat(3,minmax(0px,1fr))] overflow-x-scroll overflow-y-auto gap-y-[normal] w-full mt-6 pl-6 pb-4 md:gap-x-6 md:grid md:overflow-x-visible md:overflow-y-visible md:gap-y-6 md:pl-0 md:pb-0">
          {program.courses_list?.map((course, index) => (
            <CourseCard
              key={course.id}
              title={course.title}
              instructor={course.instructor_name}
              total_lessons={course.total_lessons}
              imageUrl={course.thumbnail_url || "/imgs/thumbnail_1.jpg"}
              courseUrl={`/course-details/${course.slug}`}
              priority={index < 3}
            />
          ))}
        </div>
      </section>
      <div>
        <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
          Explore other categories
        </h2>
        <CardsCarousel noBottomPadding={true} />
      </div>
    </>
  );
}
