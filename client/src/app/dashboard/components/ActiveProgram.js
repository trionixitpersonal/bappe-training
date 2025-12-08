import Image from "next/image";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import ProgressBar from "./ProgressBar";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronDown, Timer } from "lucide-react";

export default function ActiveProgram() {
  return (
    <div className="w-full max-w-md mx-auto bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg">
      {/* Header Section */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-100 dark:border-gray-800">
        <div className="relative flex-shrink-0 w-16 h-16 overflow-hidden bg-gradient-to-br from-purple-600 to-purple-800">
          <Image
            src="/imgs/course_1.jpg"
            alt="Mindvalley Logo"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
            Full Stack Developement For Every one in the world who whats to
            Joined
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            0 of 10 lessons completed
          </p>
          <ProgressBar />
        </div>
      </div>
      <div className="rounded-3xl">
        {/* Featured Image Section with Overlay */}
        <div className="relative w-full aspect-video">
          <Image
            src="/imgs/course_1.jpg"
            alt="Create Your Mindvalley Profile"
            fill
            className="object-cover "
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 " />

          {/* Text Overlay */}
          {/* <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h2 className="text-white font-bold text-2xl md:text-3xl lg:text-4xl tracking-tight mb-1">
              CREATE YOUR
            </h2>
            <h1 className="text-white font-bold text-3xl md:text-4xl lg:text-5xl tracking-tight mb-1">
              MINDVALLEY
            </h1>
            <h2 className="text-white font-bold text-2xl md:text-3xl lg:text-4xl tracking-tight">
              PROFILE
            </h2>
          </div> */}

          {/* Down Arrow */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <ChevronDown className="w-6 h-6 text-white animate-bounce" />
          </div>
        </div>

        {/* Lesson Section */}
        <div className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200 cursor-pointer group">
          <div className="flex items-center gap-4">
            {/* Content Section */}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-900 dark:text-white mb-1">
                Lesson 1
              </p>
              <h4 className="text-sm md:text-base font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                Create Your Mindvalley Profile
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">6 mins</p>
            </div>

            {/* Arrow Icon */}
            <div className="flex-shrink-0">
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-200" />
            </div>
          </div>
        </div>

        {/* Info Badge */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2">
            <div className="w-4 h-4  flex items-center justify-center">
              <span className="text-[8px] font-bold">
                <Timer className="w-full "/>
              </span>
            </div>
            <span>Consistancy is the key of success</span>
          </div>
        </div>
      </div>
    </div>
  );
}
