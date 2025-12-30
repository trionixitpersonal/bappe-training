"use client";

import { HeroSection } from "./section/HeroSection";
import StatsBar from "./section/StatsBar";
import IntroContent from "./components/IntroContent";
import InstructorBio from "./components/InstructorBio";
import DayByDaySchedule from "./components/DayByDaySchedule";
import AcademicFocusCards from "./components/ImpactCards";
import LearningFlywheel from "./components/LearningFlywheel";
import FAQ from "@/sections/FAQSection";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

const Player = dynamic(() => import("@/components/ui/YoutubePlayer"), {
  ssr: false,
  loading: () => (
    <div className="w-full aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
      <p className="text-gray-500">Loading video player...</p>
    </div>
  ),
});

export default function CourseItem() {
  const params = useParams();
  const slug = params?.slug;
  const [courseData, setCourseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourseData = async () => {
      if (!slug) return;

      try {
        setLoading(true);
        setError(null);

        // Step 1: Fetch programs with courses to find course_id (UUID) from slug
        const programsResponse = await fetch(
          `${base_url}/public/read/programs/courses`
        );

        if (!programsResponse.ok) {
          const errorText = await programsResponse.text();
          throw new Error(
            `Failed to fetch programs with courses: ${programsResponse.status} ${errorText}`
          );
        }

        const programs = await programsResponse.json();

        if (!Array.isArray(programs)) {
          throw new Error(
            "Invalid response format: expected array of programs"
          );
        }

        // Search through all programs and their courses to find the matching course
        // Handle both 'course_list' and 'courses_list' property names
        let foundCourse = null;
        for (const program of programs) {
          const courses = program.course_list || program.courses_list;
          if (courses && Array.isArray(courses)) {
            foundCourse = courses.find(
              (course) => course && course.slug === slug
            );
            if (foundCourse) break;
          }
        }

        if (!foundCourse) {
          console.error(
            "Course not found. Available courses:",
            programs.flatMap((p) =>
              (p.course_list || p.courses_list || []).map((c) => ({
                slug: c.slug,
                title: c.title,
              }))
            )
          );
          throw new Error(`Course with slug "${slug}" not found`);
        }

        if (!foundCourse.id) {
          throw new Error("Course found but missing ID");
        }

        // Step 2: Use the course_id (UUID) to fetch full course details
        const courseId = foundCourse.id;
        const response = await fetch(
          `${base_url}/public/read/course-details/${courseId}`
        );

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(
            `Failed to fetch course details: ${response.status} ${errorText}`
          );
        }

        const data = await response.json();
        setCourseData(data);
      } catch (err) {
        console.error("Error fetching course:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCourseData();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading course...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-red-600 mb-4">
            <svg
              className="w-16 h-16 mx-auto"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold mb-2 text-gray-900">
            Error Loading Course
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-purple-700 hover:bg-purple-800 text-white font-semibold px-6 py-2 rounded-lg transition-colors duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!courseData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-600 text-lg">No course data available</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 text-purple-700 hover:text-purple-800 underline"
          >
            Refresh page
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <main className="box-border caret-transparent">
        <HeroSection course={courseData} />

        <section className="box-border caret-transparent min-h-fit">
          <span className="box-border caret-transparent hidden"></span>
          <div className="box-border caret-transparent min-h-fit">
            <section className="bg-gray-100 box-border caret-transparent min-h-fit">
              <span className="box-border caret-transparent hidden"></span>
              <StatsBar
                course_slug={courseData.slug}
                duration={courseData.estimated_duration}
                enrollLink={`${base_url}/user/enrollment/${courseData.id}`}
              />
            </section>
          </div>
        </section>

        <section className="box-border caret-transparent min-h-fit my-12">
          <span className="box-border caret-transparent hidden"></span>
          <div className="box-border caret-transparent min-h-fit mt-8 md:mt-16">
            <section className="box-border caret-transparent min-h-fit">
              <span className="box-border caret-transparent hidden"></span>
              <IntroContent
                course_overview={courseData.overview}
                total_lessons={courseData.total_lessons}
              />
            </section>
          </div>

          {courseData.video_tutorial_link && (
            <div className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
              <section className="box-border caret-transparent min-h-fit">
                <span className="box-border caret-transparent hidden"></span>
                <div className="items-start box-border caret-transparent flex flex-wrap max-w-none min-h-fit w-full mx-auto px-4 md:items-center md:max-w-[1200px] md:px-0">
                  <Player video_url={courseData.video_tutorial_link} />
                </div>
              </section>
            </div>
          )}
        </section>

        <section className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <DayByDaySchedule parts={courseData.parts} />
        </section>

        {/* {courseData.instructor_name && (
          <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0 mt-20 md:mt-32">
            <div className="box-border caret-transparent min-h-fit text-center w-full">
              <div className="text-2xl font-bold box-border caret-transparent tracking-[0.250001px] leading-[30px] min-h-fit w-auto mb-8 mx-auto font-grotesk_bold md:text-[28px] md:tracking-[0.25px] md:leading-[34px] md:w-[66.6667%] md:mb-14">
                <h3 className="text-2xl box-border caret-transparent tracking-[0.250001px] leading-[30px] md:text-[28px] md:tracking-[0.25px] md:leading-[34px]">
                  About {courseData.instructor_name}
                </h3>
              </div>
            </div>

            <InstructorBio
              instructor_name={courseData.instructor_name}
              instructor_bio={courseData.instructor_bio}
              instructor_thumbnail_url={courseData.instructor_thumbnail_url}
            />
          </div>
        )} */}

        <LearningFlywheel />

        <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
          <span className="box-border caret-transparent hidden"></span>
          <div className="box-border caret-transparent min-h-fit">
            <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
              <div className="box-border caret-transparent grid min-h-fit gap-y-4 text-center w-full mx-auto md:gap-y-6 md:w-[66.6667%]">
                <div className="text-[28px] font-bold box-border caret-transparent tracking-[0.25px] leading-[34px] min-h-fit font-grotesk_bold md:text-4xl md:leading-[44px]">
                  <h3 className="text-[28px] box-border caret-transparent leading-[34px] md:text-4xl md:leading-[44px]">
                    The Methodology
                  </h3>
                </div>
                <div className="text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] min-h-fit font-grotesk_medium md:text-xl md:leading-6">
                  <p className="header-desc text-lg text-slate-600 leading-relaxed font-light mx-auto max-w-2xl">
                    We reject the notion that learning requires burnout.
                    Instead, we utilize the principles of{" "}
                    <span className="text-slate-900 font-medium">
                      neuroplasticity
                    </span>{" "}
                    and{" "}
                    <span className="text-slate-900 font-medium">
                      flow states
                    </span>{" "}
                    to integrate this curriculum into your life. This is your
                    protocol for absorbing knowledge without sacrificing your
                    mental equilibrium.
                  </p>
                </div>
              </div>
            </div>
            <div className="box-border caret-transparent max-w-none min-h-fit w-full mt-8 mx-auto px-4 md:max-w-[1200px] md:mt-16 md:px-0">
              <AcademicFocusCards />
            </div>
          </div>
        </section>

        {/* <FAQ /> */}
      </main>
    </>
  );
}
