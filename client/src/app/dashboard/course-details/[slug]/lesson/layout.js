"use client";
import * as React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { BreadcrumbResponsive } from "@/components/ui/BreadcrumbResponsive";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import LessonContext from "@/contexts/LessonContext";
import {
  NotebookPen,
  ArrowLeft,
  BookOpenText,
  MoveLeft,
  MoveRight,
  Check,
} from "lucide-react";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function LessonDetailsPageLayout({ children }) {
  const params = useParams();
  const slug = params.slug;

  const lessonSlug = params.lessonslug; // Get current lesson slug from URL

  const [iscourseId, setIsCourseId] = useState(null);
  const [isCourseSlug, setIsCourseSlug] = useState(null);
  const [allLessons, setAllLessons] = useState([]);
  const [isActiveLessonId, setIsActiveLessonId] = useState(null);
  const [isActiveLessonSlug, setIsActiveLessonSlug] = useState(null);
  const [isPreviousLessonId, setIsPreviousLessonId] = useState(null);
  const [isPreviousLessonSlug, setIsPreviousLessonSlug] = useState(null);
  const [isNextLessonId, setIsNextLessonId] = useState(null);
  const [isNextLessonSlug, setIsNextLessonSlug] = useState(null);
  const [isProgress, setProgress] = useState(0);
  const [courseData, setCourseData] = useState(null);
  const [courseTitle, setCourseTitle] = useState(null);
  const [courseParts, setCourseParts] = useState([]);

  console.log("Course ID:", iscourseId);
  console.log("Active Lesson ID:", isActiveLessonId);
  console.log("Active Lesson Slug:", isActiveLessonSlug);

  // Fetch course ID from slug and then fetch sidebar data
  useEffect(() => {
    const fetchCourseSidebar = async () => {
      try {
        // Step 1: Fetch programs with courses to find course_id (UUID) from slug
        const programsResponse = await fetch(
          `${base_url}/public/read/programs/courses`
        );

        if (!programsResponse.ok) {
          console.error("Failed to fetch programs with courses");
          return;
        }

        const programs = await programsResponse.json();

        if (!Array.isArray(programs)) {
          console.error("Invalid response format: expected array of programs");
          return;
        }

        // Search through all programs and their courses to find the matching course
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

        if (!foundCourse || !foundCourse.id) {
          console.error("Course not found or missing ID");
          return;
        }

        const fetchedCourseId = foundCourse.id;
        setIsCourseId(fetchedCourseId);
        setIsCourseSlug(foundCourse.slug);

        // Step 2: Fetch sidebar data using the course ID
        const url = `${base_url}/user/course/sidebar/${fetchedCourseId}`;
        const response = await fetch(url, {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Course sidebar not found");
          }
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.detail ||
              errorData.message ||
              `Failed to fetch course sidebar: ${response.status} ${response.statusText}`
          );
        }

        const data = await response.json();
        setCourseData(data);

        if (data.title) {
          setCourseTitle(data.title);
        }

        if (data.parts && Array.isArray(data.parts)) {
          setCourseParts(data.parts);

          // Flatten all lessons from all parts into a single array
          const flattenedLessons = [];
          data.parts.forEach((part) => {
            if (part.lessons && Array.isArray(part.lessons)) {
              part.lessons.forEach((lesson) => {
                flattenedLessons.push({
                  ...lesson,
                  part_id: part.id,
                  part_title: part.title,
                });
              });
            }
          });

          // Sort by serial_no to ensure correct order
          flattenedLessons.sort((a, b) => a.serial_no - b.serial_no);
          setAllLessons(flattenedLessons);
          console.log("All lessons", allLessons);
        }
      } catch (err) {
        console.error("Error fetching course sidebar:", err);
      }
    };

    fetchCourseSidebar();
  }, [slug]);

  // Update active lesson and navigation when lessonSlug or allLessons changes
  useEffect(() => {
    if (lessonSlug && allLessons.length > 0) {
      const currentLessonIndex = allLessons.findIndex(
        (lesson) => lesson.slug === lessonSlug
      );

      if (currentLessonIndex !== -1) {
        const currentLesson = allLessons[currentLessonIndex];

        // Set active lesson
        setIsActiveLessonId(currentLesson.id);
        setIsActiveLessonSlug(currentLesson.slug);

        // Set previous lesson (if exists)
        if (currentLessonIndex > 0) {
          const prevLesson = allLessons[currentLessonIndex - 1];
          setIsPreviousLessonId(prevLesson.id);
          setIsPreviousLessonSlug(prevLesson.slug);
        } else {
          setIsPreviousLessonId(null);
          setIsPreviousLessonSlug(null);
        }

        // Set next lesson (if exists)
        if (currentLessonIndex < allLessons.length - 1) {
          const nextLesson = allLessons[currentLessonIndex + 1];
          setIsNextLessonId(nextLesson.id);
          setIsNextLessonSlug(nextLesson.slug);
        } else {
          setIsNextLessonId(null);
          setIsNextLessonSlug(null);
        }
      }
    }
  }, [lessonSlug, allLessons]);

  useEffect(() => {
    if (
      courseData?.progress_percentage !== undefined &&
      courseData?.progress_percentage !== null
    ) {
      setProgress(courseData.progress_percentage);
    }
  }, [courseData]);

  const contextValue = {
    iscourseId,
    isCourseSlug,
    isActiveLessonId,
    isActiveLessonSlug,
    isPreviousLessonId,
    isPreviousLessonSlug,
    isNextLessonId,
    isNextLessonSlug,
    allLessons,
  };

  // const handleMarkCompleteFunction({lessonId}){

  // }

  return (
    <LessonContext.Provider value={contextValue}>
      <div className="min-h-screen bg-background">
        {/* Breadcrumb Header */}
        <div className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 border-border">
          <div className="container mx-auto px-5 py-3">
            <BreadcrumbResponsive />
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="bg-background border-border">
          <div className="container mx-auto px-4 py-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <Link href={`/dashboard/course-details/${isCourseSlug}`}>
                <Button
                  size="sm"
                  variant="secondary"
                  className="transition-all hover:scale-105"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Course
                </Button>
              </Link>

              <div className="flex gap-2 items-center">
                <Button
                  size="sm"
                  variant="ghost"
                  className="transition-colors hover:bg-muted"
                >
                  <NotebookPen className="mr-1 h-4 w-4" />
                  Notes
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="transition-colors hover:bg-muted"
                >
                  <BookOpenText className="mr-1 h-4 w-4" />
                  Lessons
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Content Column */}
            <div className="lg:col-span-8 xl:col-span-9">
              {children}

              {/* Navigation Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 mt-6">
                {/* Previous Lesson Button */}
                {isPreviousLessonSlug ? (
                  <Link
                    href={`/dashboard/course-details/${isCourseSlug}/lesson/${isPreviousLessonSlug}`}
                  >
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto transition-all hover:scale-105 hover:shadow-md"
                    >
                      <MoveLeft className="mr-2 h-4 w-4" />
                      Previous Lesson
                    </Button>
                  </Link>
                ) : (
                  <Button
                    variant="outline"
                    disabled
                    className="w-full sm:w-auto"
                  >
                    <MoveLeft className="mr-2 h-4 w-4" />
                    Previous Lesson
                  </Button>
                )}

                {/* Mark as Complete Button */}
                <Button
                  variant="default"
                  className="w-full sm:w-auto transition-all hover:scale-105 hover:shadow-md"
                >
                  <Check className="mr-2 h-4 w-4" />
                  Mark as Complete
                </Button>

                {/* Next Lesson Button */}
                {isNextLessonSlug ? (
                  <Link
                    href={`/dashboard/course-details/${isCourseSlug}/lesson/${isNextLessonSlug}`}
                  >
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto transition-all hover:scale-105 hover:shadow-md"
                    >
                      Next Lesson
                      <MoveRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                ) : (
                  <Button
                    variant="outline"
                    disabled
                    className="w-full sm:w-auto"
                  >
                    Next Lesson
                    <MoveRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Side Panel */}
            <div className="lg:col-span-4 xl:col-span-3">
              <div className="max-h-[calc(100vh-8rem)] bg-card text-card-foreground rounded-lg shadow-sm border border-border p-4 sticky top-24 flex flex-col overflow-hidden">
                <div className="shrink-0 mb-4">
                  <h4 className="font-semibold text-sm mb-3 text-muted-foreground">
                    {courseTitle}
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1 text-foreground">
                        <span>
                          <p className="text-muted-foreground text-sm">
                            {courseData?.completed_lessons} of{" "}
                            {courseData?.total_lessons} Lesson completed
                          </p>
                        </span>
                        <span className="font-medium">{isProgress}%</span>
                      </div>
                      <Progress value={isProgress} className="w-full" />
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-h-0 pt-4 border-t border-border overflow-hidden">
                  <ScrollArea className="h-[calc(100vh-22rem)] w-full">
                    <div className="space-y-6 pr-4">
                      {courseParts && courseParts.length > 0 ? (
                        courseParts.map((item, partIndex) => {
                          return (
                            <div
                              key={partIndex}
                              className="space-y-3 pb-4 border-b border-border last:border-b-0 last:pb-0"
                            >
                              {/* Part Header */}
                              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                                <div className="space-y-2 flex-1">
                                  <div className="flex items-center gap-2">
                                    <small className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                      {item.duration}
                                    </small>
                                    <Badge
                                      variant="secondary"
                                      className="bg-blue-500 text-white dark:bg-blue-600 text-xs"
                                    >
                                      {item.level}
                                    </Badge>
                                  </div>
                                  <h3 className="scroll-m-20 text-base font-semibold tracking-tight text-foreground">
                                    {item.title}
                                  </h3>
                                </div>
                              </div>

                              {/* Lessons List */}
                              <div className="space-y-2 pl-2 border-l-2 border-muted">
                                {item?.lessons?.map((lesson, lessonIndex) => {
                                  const lessonUrl = lesson.slug
                                    ? `/dashboard/course-details/${isCourseSlug}/lesson/${lesson.id}`
                                    : "#";
                                  const isActive =
                                    lesson.slug === isActiveLessonSlug;

                                  return (
                                    <Link
                                      key={lessonIndex}
                                      href={lessonUrl}
                                      className="block"
                                    >
                                      <div
                                        className={`group cursor-pointer p-2 rounded-md transition-colors ${
                                          isActive
                                            ? "bg-primary/10 border-l-2 border-primary"
                                            : "hover:bg-muted/50"
                                        }`}
                                      >
                                        <div className="flex items-start gap-2">
                                          <span className="text-xs font-medium text-muted-foreground mt-1 min-w-[24px]">
                                            Lesson {lesson.serial_no}:
                                          </span>
                                          <div className="flex-1">
                                            <h4
                                              className={`text-sm font-medium transition-colors ${
                                                isActive
                                                  ? "text-primary"
                                                  : "text-foreground group-hover:text-primary"
                                              }`}
                                            >
                                              {lesson.title}
                                            </h4>
                                            {lesson.short_overview && (
                                              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                                {lesson.short_overview}
                                              </p>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-muted-foreground text-sm">
                            No course parts available yet.
                          </p>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LessonContext.Provider>
  );
}
