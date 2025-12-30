"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";
import { useLessonContext } from "@/contexts/LessonContext";
// import VideoPlayerLesson from "../../../../components/VideoPlayer";
import { ToggleGroupSpacing } from "@/components/ui/ToggleGroupSpacing";
import ContentView from "@/app/dashboard/components/ContentView";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

const Player = dynamic(() => import("@/components/ui/YoutubePlayer"), {
  ssr: false,
  loading: () => (
    <div className="w-full aspect-video bg-muted rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Loading video player...</p>
    </div>
  ),
});

export default function LessonDetails() {
  const { isActiveLessonId } = useLessonContext();
  const [isLessonDetails, setIsLessonDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const params = useParams();

  const lessonID = params.lessonslug;

  useEffect(() => {
    if (!lessonID) return;

    const fetchLessonDetails = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${base_url}/user/lesson-detail/${lessonID}`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            `Failed to fetch lesson details: ${response.status} ${response.statusText}`
          );
        }

        const lessonDetails = await response.json();
        setIsLessonDetails(lessonDetails);
      } catch (error) {
        console.error("Error fetching lesson details:", error);
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLessonDetails();
  }, [lessonID]);

  if (isLoading) {
    return (
      <div className="bg-card text-card-foreground rounded-lg shadow-sm border border-border p-6 lg:p-8 mb-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-3/4"></div>
          <div className="aspect-video bg-muted rounded"></div>
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded"></div>
            <div className="h-4 bg-muted rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-card text-card-foreground rounded-lg shadow-sm border border-border p-6 lg:p-8 mb-6">
        <p className="text-destructive">Error loading lesson: {error}</p>
      </div>
    );
  }

  if (!isLessonDetails) {
    return null;
  }
  return (
    <>
      <div className="bg-card text-card-foreground rounded-lg shadow-sm border border-border p-6 lg:p-8 mb-6 transition-shadow hover:shadow-md">
        {/* Title and Spacing Control */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h1 className="scroll-m-20 text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">
            {isLessonDetails.title}
          </h1>
          <div className="shrink-0">
            <ToggleGroupSpacing />
          </div>
        </div>
        {/* Video Player */}
        {isLessonDetails.video_tutorial_link && (
          <div className="mb-8 rounded-lg overflow-hidden shadow-md">
            <Player video_url={isLessonDetails.video_tutorial_link} />
          </div>
        )}

        {/* Lesson Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <p className="text-muted-foreground text-lg leading-7">
            {isLessonDetails.short_overview}
          </p>
          <div>
            <ContentView content_view={isLessonDetails.main_content} />
          </div>
        </div>
        <div>{/* Space for resource card */}</div>
      </div>
    </>
  );
}
