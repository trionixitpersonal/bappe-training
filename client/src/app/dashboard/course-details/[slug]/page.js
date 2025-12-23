"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  BookOpen,
  Clock,
  UsersRound,
  Loader2,
  AlertCircle,
} from "lucide-react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InstructorHoverCard } from "../../components/InstructorHoverCard";
import ContentView from "../../components/ContentView";
import { BreadcrumbResponsive } from "../../../../components/ui/BreadcrumbResponsive";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LessonList from "../../components/LessonList";
import { ResourseList } from "../../components/ResourseList";
import { toast } from "sonner";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

const Player = dynamic(() => import("@/components/ui/YoutubePlayer"), {
  ssr: false,
  loading: () => (
    <div className="w-full aspect-video bg-muted rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Loading video player...</p>
    </div>
  ),
});

export default function CourseOverviewPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug;
  const [courseData, setCourseData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourseDetails = async () => {


      // Check if slug is available
      if (!slug) {
        const errorMsg = "Course slug is missing";
        console.error(errorMsg);
        setError(errorMsg);
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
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

        const url = `${base_url}/user/course-details/${courseId}`;
        // console.log("Fetching course details from:", url);

        const response = await fetch(url, {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Course not found");
          }
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.detail ||
              errorData.message ||
              `Failed to fetch course details: ${response.status} ${response.statusText}`
          );
        }

        const data = await response.json();
        setCourseData(data);
        console.log(data);
      } catch (err) {
        console.error("Error fetching course details:", err);

        // Handle network errors specifically
        let errorMessage = err.message;
        if (err.message === "Failed to fetch" || err.name === "TypeError") {
          errorMessage =
            "Network error: Unable to connect to the server. Please check your connection and try again.";
        }

        setError(errorMessage);
        toast.error("Failed to load course", {
          description: errorMessage,
          position: "bottom-right",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourseDetails();
  }, [slug]);

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground font-medium">
            Loading course details...
          </p>
        </div>
      </div>
    );
  }

  // Error State
  if (error || !courseData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-card rounded-xl p-6 text-center space-y-4 border border-border">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto" />
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Unable to Load Course
            </h3>
            <p className="text-muted-foreground text-sm">
              {error || "Course not found"}
            </p>
          </div>
          <Button onClick={() => router.push("/dashboard")} variant="outline">
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-6xl">
        <BreadcrumbResponsive />
        {/* Video Player Section */}
        {courseData.video_tutorial_link && (
          <div className="mb-6 lg:mb-8 animate-in fade-in slide-in-from-top-2">
            <div className="rounded-lg overflow-hidden shadow-md transition-shadow duration-300 hover:shadow-lg">
              <Player video_url={courseData.video_tutorial_link} />
            </div>
          </div>
        )}

        {/* Course Header Section */}
        <div className="mb-8 lg:mb-10 animate-in fade-in">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
            {/* Left Section - Title, Instructor, Stats */}
            <div className="flex-1 space-y-6">
              {/* Title */}
              <h1 className="scroll-m-20 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground text-balance leading-tight">
                {courseData.title}
              </h1>

              {/* Instructor */}
              <div className="flex items-center">
                <Avatar>
                  <AvatarImage src={courseData.instructor_thumbnail_url} />
                  <AvatarFallback>
                    {courseData.instructor_name
                      ?.split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase() || "CN"}
                  </AvatarFallback>
                </Avatar>

                <InstructorHoverCard
                  instructor_name={courseData.instructor_name}
                  instructor_thumbnail_url={courseData.instructor_thumbnail_url}
                />
              </div>

              {/* Stats Section */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-2">
                {/* Lessons Stat */}
                <div className="flex items-center gap-2 text-muted-foreground group hover:text-foreground transition-colors duration-200">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-primary transition-transform duration-200 group-hover:scale-110" />
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg sm:text-xl font-semibold text-foreground">
                      {courseData.total_lessons}
                    </span>
                    <p className="text-sm sm:text-base leading-7">Lessons</p>
                  </div>
                </div>

                {/* Hours Stat */}
                <div className="flex items-center gap-2 text-muted-foreground group hover:text-foreground transition-colors duration-200">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-primary transition-transform duration-200 group-hover:scale-110" />
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg sm:text-xl font-semibold text-foreground">
                      {courseData.estimated_duration}
                    </span>
                    {/* <p className="text-sm sm:text-base leading-7">Hours</p> */}
                  </div>
                </div>

                {/* Participants Stat */}
                <div className="flex items-center gap-2 text-muted-foreground group hover:text-foreground transition-colors duration-200">
                  <UsersRound className="h-5 w-5 sm:h-6 sm:w-6 text-primary transition-transform duration-200 group-hover:scale-110" />
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg sm:text-xl font-semibold text-foreground">
                      12,000
                    </span>
                    <p className="text-sm sm:text-base leading-7">
                      Participants
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - CTA Button */}
            <div className="flex items-center lg:items-start shrink-0">
              <Button
                size="lg"
                className="w-full sm:w-auto px-8 py-6 text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 gradient-primary text-white"
              >
                Start Learning
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="animate-in fade-in">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="w-full sm:w-auto h-auto p-1 bg-muted/50 rounded-lg mb-6 lg:mb-8">
              <TabsTrigger
                value="overview"
                className="px-4 py-2 text-sm sm:text-base font-medium transition-all duration-200 data-[state=active]:shadow-sm"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="lessons"
                className="px-4 py-2 text-sm sm:text-base font-medium transition-all duration-200 data-[state=active]:shadow-sm"
              >
                Lessons
              </TabsTrigger>
              <TabsTrigger
                value="resourses"
                className="px-4 py-2 text-sm sm:text-base font-medium transition-all duration-200 data-[state=active]:shadow-sm"
              >
                Resources
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="px-4 py-2 text-sm sm:text-base font-medium transition-all duration-200 data-[state=active]:shadow-sm"
              >
                Reviews
              </TabsTrigger>
            </TabsList>

            <TabsContent
              value="overview"
              className="mt-0 animate-in fade-in duration-300"
            >
              <div className="bg-card rounded-lg p-6 lg:p-8 shadow-sm border border-border transition-shadow duration-300 hover:shadow-md">
                <ContentView content_view={courseData.overview} />
              </div>
            </TabsContent>

            <TabsContent
              value="lessons"
              className="mt-0 animate-in fade-in duration-300"
            >
              <div className="space-y-4">
                {courseData.parts && courseData.parts.length > 0 ? (
                  <LessonList parts={courseData.parts} courseSlug={slug} />
                ) : (
                  <div className="bg-card rounded-lg p-6 lg:p-8 shadow-sm border border-border text-center">
                    <p className="text-muted-foreground">
                      No lessons available yet.
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent
              value="resourses"
              className="mt-0 animate-in fade-in duration-300"
            >
              <div className="space-y-4">
                {courseData.resources && courseData.resources.length > 0 ? (
                  <ResourseList resources={courseData.resources} />
                ) : (
                  <div className="bg-card rounded-lg p-6 lg:p-8 shadow-sm border border-border text-center">
                    <p className="text-muted-foreground">
                      No resources available yet.
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent
              value="reviews"
              className="mt-0 animate-in fade-in duration-300"
            >
              <div className="bg-card rounded-lg p-6 lg:p-8 shadow-sm border border-border">
                <p className="text-muted-foreground text-center py-8">
                  Reviews section coming soon...
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
