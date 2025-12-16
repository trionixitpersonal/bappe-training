import Image from "next/image";
import Link from "next/link";
import { UsersRound } from "lucide-react";
import { BookOpen } from "lucide-react";

export default function CourseCard({
  id, 
  title ,
  instructor ,
  total_lessons ,
  imageUrl ,
  courseUrl = "#",
  priority = false,
}) {
  return (
    <div className="box-border basis-full sm:basis-[360px] lg:basis-[calc(33.333%-1rem)] xl:basis-[calc(25%-1.5rem)] grow-0 shrink-0 snap-center px-2 md:px-0">
      <div className="box-border max-w-full w-full">
        <Link
          href={courseUrl}
          className="block group transition-transform duration-300 hover:scale-[1.02]"
        >
          {/* Image Container with Aspect Ratio */}
          <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-gray-200">
            <Image
              src={imageUrl}
              alt={`${title} course thumbnail`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
              priority={priority}
            />
          </div>

          {/* Course Info */}
          <div className="mt-4 space-y-2.5">
            {/* Title and Instructor */}
            <div>
              <h3 className="text-lg md:text-xl font-medium tracking-[0.25px] leading-tight line-clamp-2 transition-colors group-hover:text-blue-600">
                {title}
              </h3>
              <p className="text-gray-600 text-base mt-1.5 tracking-[0.35px] line-clamp-1">
                {instructor}
              </p>
            </div>

            {/* Enrollment Count */}
            <div className="flex items-center gap-x-2 text-zinc-500">
              <BookOpen className="w-4 h-5 flex-shrink-0" aria-hidden="true" />
              <span className="text-base tracking-[0.35px] leading-5">
                {total_lessons} Lessons
              </span>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
