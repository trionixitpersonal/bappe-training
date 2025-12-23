import Image from "next/image";
import Link from "next/link";
import { BookOpen, User } from "lucide-react";

/**
 * CourseCard Component
 * A modern, responsive card design for displaying course information
 * Features: Hover effects, smooth transitions, accessibility, and responsive layout
 */
export default function CourseCard({
  id,
  title,
  instructor,
  total_lessons,
  imageUrl,
  courseUrl = "#",
  priority = false,
}) {
  return (
    <article className="group relative w-full max-w-sm mx-auto">
      <Link
        href={courseUrl}
        className="block h-full"
        aria-label={`View ${title} course by ${instructor}`}
      >
        {/* Card Container with Shadow and Hover Effects */}
        <div className="relative h-full bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border hover:border-purple-200 dark:hover:border-purple-800">
          
          {/* Image Section with Overlay Effect */}
          <div className="relative w-full aspect-[16/10] overflow-hidden bg-gradient-to-br from-purple-50 to-blue-50">
            <Image
              src={imageUrl}
              alt={`${title} course thumbnail`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              priority={priority}
            />
            
            {/* Subtle gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content Section */}
          <div className="p-5 space-y-3">
            {/* Title with line clamp */}
            <h3 className="text-lg font-semibold text-card-foreground leading-snug line-clamp-2 group-hover:text-purple-700 dark:group-hover:text-purple-400 transition-colors duration-200">
              {title}
            </h3>

            {/* Instructor with icon */}
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="w-4 h-4 flex-shrink-0" strokeWidth={2} />
              <p className="text-sm font-medium truncate">
                {instructor}
              </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-border via-border to-border" />

            {/* Lessons count with icon */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-foreground">
                <BookOpen className="w-4 h-4 flex-shrink-0 text-purple-600 dark:text-purple-400" strokeWidth={2} />
                <span className="text-sm font-medium">
                  {total_lessons} {total_lessons === 1 ? 'Lesson' : 'Lessons'}
                </span>
              </div>

              {/* View course link indicator */}
              <span className="text-sm font-medium text-purple-700 dark:text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                View Course →
              </span>
            </div>
          </div>

          {/* Accent line at bottom on hover */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </div>
      </Link>
    </article>
  );
}