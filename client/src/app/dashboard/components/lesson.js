"use client";

import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ChevronRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

// Helper function to format video duration from seconds
function formatDuration(seconds) {
  if (!seconds) return "N/A";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs > 0 ? `${secs}s` : ""}`;
  } else {
    return `${secs}s`;
  }
}

export default function Lesson({ lesson, courseSlug }) {
  if (!lesson) {
    return null;
  }

  // Handle thumbnail URL - if it starts with /, prepend base_url, otherwise use as is
  const getThumbnailUrl = () => {
    if (!lesson.thumbnail_url) {
      return "/imgs/course_1.jpg";
    }
    if (lesson.thumbnail_url.startsWith("/")) {
      return base_url
        ? `${base_url}${lesson.thumbnail_url}`
        : lesson.thumbnail_url;
    }
    if (
      lesson.thumbnail_url.startsWith("http://") ||
      lesson.thumbnail_url.startsWith("https://")
    ) {
      return lesson.thumbnail_url;
    }
    return lesson.thumbnail_url;
  };

  const thumbnailUrl = getThumbnailUrl();
  const duration = formatDuration(lesson.video_duration_seconds);
  const lessonUrl = `/dashboard/course-details/${courseSlug}/lesson/${lesson.slug}`;

  return (
    <Link href={lessonUrl} className="block">
      <div className="group relative flex items-center gap-4 md:gap-6 rounded-xl bg-card dark:bg-card p-3 md:p-4 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer border border-border">
        {/* Thumbnail Section */}
        <div className="relative flex-shrink-0 w-32 sm:w-40 md:w-48 lg:w-56">
          <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg">
            <Image
              src={thumbnailUrl}
              alt={lesson.alt_text || lesson.title || "Lesson thumbnail"}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </AspectRatio>

          {/* Preview Badge - Positioned on top of image */}
          {lesson.is_free_preview && (
            <div className="absolute top-2 left-2">
              <Badge
                variant="secondary"
                className="bg-blue-500 text-white dark:bg-blue-600 dark:text-white backdrop-blur-sm text-xs font-mono px-2 py-1 shadow-sm"
              >
                PREVIEW
              </Badge>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="flex-1 min-w-0 flex flex-col justify-center gap-1 md:gap-1">
          {lesson.short_overview && (
            <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide font-medium line-clamp-1">
              {lesson.short_overview}
            </p>
          )}
          <h4 className="text-base md:text-lg lg:text-xl font-semibold tracking-tight text-foreground line-clamp-2 transition-colors duration-200 group-hover:text-primary">
            {lesson.title}
          </h4>
          <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{duration}</span>
          </div>
        </div>

        {/* Arrow Icon */}
        <div className="flex-shrink-0 ml-auto">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 md:h-10 md:w-10 rounded-full transition-all duration-200 group-hover:bg-primary/10 group-hover:text-primary flex items-center justify-center"
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </Link>
  );
}
