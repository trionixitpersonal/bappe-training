import Image from "next/image";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Lesson() {
  return (
    <>
      <div>
        <div className="group relative flex items-center gap-4 md:gap-6 rounded-xl bg-white dark:bg-gray-900 p-3 md:p-4 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer border border-gray-100 dark:border-gray-800">
          {/* Thumbnail Section */}
          <div className="relative flex-shrink-0 w-32 sm:w-40 md:w-48 lg:w-56">
            <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg">
              <Image
                src="/imgs/course_1.jpg"
                alt="What is Money EQ?"
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </AspectRatio>

            {/* Preview Badge - Positioned on top of image */}
            <div className="absolute top-2 left-2">
              <Badge
                variant="secondary"
                className="bg-blue-500 text-white dark:bg-blue-600 dark:text-white backdrop-blur-sm text-xs font-mono px-2 py-1 shadow-sm"
              >
                PREVIEW
              </Badge>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 min-w-0 flex flex-col justify-center gap-1 md:gap-1">
            <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide font-medium">
              Intro 1
            </p>
            <h4 className="text-base md:text-lg lg:text-xl font-semibold tracking-tight text-gray-900 dark:text-white line-clamp-2 transition-colors duration-200 group-hover:text-primary">
              What is Money EQ?
            </h4>
            <p className="text-xs md:text-sm text-muted-foreground">8 mins</p>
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
      </div>
    </>
  );
}
