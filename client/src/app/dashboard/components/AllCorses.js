"use client";

import { useState, useEffect } from "react";
import {
  Loader2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  BookOpen,
} from "lucide-react";
import CourseCard from "./CourseCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

export const CategoryFilter = () => {
  const [programs, setPrograms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `${base_url}/public/read/programs/courses`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch programs");
        }

        const data = await response.json();
        setPrograms(data);
      } catch (err) {
        console.error("Error fetching programs:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrograms();
  }, []);

  // Loading State
  if (isLoading) {
    return (
      <div className="w-full min-h-[400px] flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-purple-600 dark:text-purple-400 mx-auto" />
          <p className="text-muted-foreground font-medium">
            Loading programs...
          </p>
          <p className="text-sm text-muted-foreground/80">
            Please wait while we fetch the latest content
          </p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="w-full min-h-[400px] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-red-50 border border-red-200 rounded-xl p-6 text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-red-600 mx-auto" />
          <div>
            <h3 className="text-lg font-semibold text-red-900 mb-2">
              Unable to Load Programs
            </h3>
            <p className="text-red-700 text-sm">{error}</p>
          </div>
          <Button
            onClick={() => window.location.reload()}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  // Empty State
  if (!programs || programs.length === 0) {
    return (
      <div className="w-full min-h-[400px] flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto">
            <Sparkles className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">
            No Programs Available
          </h3>
          <p className="text-muted-foreground max-w-sm mx-auto">
            We're working on bringing you exciting new programs. Check back
            soon!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-12 md:py-16 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {programs.map((program, programIndex) => (
          <section
            key={program.id}
            className={`${programIndex !== 0 ? "mt-20 md:mt-24" : ""}`}
          >
            {/* Program Header */}
            <div className="mb-8 md:mb-12">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  {/* Program Title */}
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 tracking-tight">
                    {program.title}
                  </h2>

                  {/* Program Description */}
                  {program.description && (
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-3xl">
                      {typeof program.description === "string"
                        ? program.description
                            .replace(/<[^>]*>/g, "")
                            .substring(0, 200) +
                          (program.description.length > 200 ? "..." : "")
                        : program.description}
                    </p>
                  )}
                </div>

                {/* Program Badge (optional) */}
                {program.course_list?.length > 0 && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium whitespace-nowrap">
                    <Sparkles className="w-4 h-4" />
                    <span>{program.course_list.length} Courses</span>
                  </div>
                )}
              </div>
            </div>

            {/* Course Cards */}
            {program.course_list && program.course_list.length > 0 ? (
              <>
                {/* Responsive Grid Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 mb-8">
                  {program.course_list.map((course, index) => (
                    <CourseCard
                      key={course.id}
                      id={course.id}
                      title={course.title}
                      instructor={course.instructor_name}
                      total_lessons={course.total_lessons}
                      imageUrl={
                        course.thumbnail_url || "/placeholder-image.jpg"
                      }
                      courseUrl={`/dashboard/course-details/${course.slug}`}
                      priority={programIndex === 0 && index < 4}
                    />
                  ))}
                </div>

                {/* View Program Button */}
                {/* <div className="flex justify-center mt-8">
                  <Link href={`/program/${program.slug}`}>
                    <Button
                      className="group relative px-8 py-6 bg-background text-purple-700 dark:text-purple-300 border-2 border-purple-700 dark:border-purple-500 hover:bg-purple-700 dark:hover:bg-purple-600 hover:text-white rounded-full font-semibold text-base transition-all duration-300 shadow-sm hover:shadow-lg"
                    >
                      <span className="flex items-center gap-2">
                        View Complete Program
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Button>
                  </Link>
                </div> */}
              </>
            ) : (
              // Empty State for Program with No Courses
              <div className="bg-muted border-2 border-dashed border-border rounded-xl p-12 text-center">
                <div className="max-w-sm mx-auto space-y-3">
                  <div className="w-16 h-16 bg-muted-foreground/10 rounded-full flex items-center justify-center mx-auto">
                    <BookOpen className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    No Courses Yet
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Courses for this program are coming soon. Stay tuned!
                  </p>
                </div>
              </div>
            )}

            {/* Divider between programs (except last one) */}
            {programIndex < programs.length - 1 && (
              <div className="mt-16 md:mt-20">
                <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
};
