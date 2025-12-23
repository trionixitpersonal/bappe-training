import ActiveProgram from "./components/ActiveProgram";
import { CategoryFilter } from "./components/AllCorses";
import {  TrendingUp } from "lucide-react";

export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50/30">
      {/* Main Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Welcome Section */}
        <div className="mb-8 md:mb-12">
          {/* <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Sparkles className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-purple-200 via-transparent to-transparent max-w-xs" />
          </div> */}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-2">
            Continue Learning
          </h1>

          <p className="text-base sm:text-lg text-gray-600 max-w-2xl">
            Pick up where you left off and keep making progress on your learning
            journey
          </p>
        </div>

        {/* Active Programs Section */}
        <section className="mb-16 md:mb-20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp
                className="w-5 h-5 text-purple-600"
                strokeWidth={2.5}
              />
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Your Active Programs
              </h2>
            </div>

            {/* Optional: View All Link */}
            {/* <button className="text-sm font-semibold text-purple-700 hover:text-purple-800 transition-colors hidden sm:block">
              View All →
            </button> */}
          </div>

          {/* Active Programs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            <ActiveProgram />
            <ActiveProgram />
            <ActiveProgram />
            <ActiveProgram />
            <ActiveProgram />
          </div>
        </section>

        {/* Divider */}
        <div className="relative mb-16 md:mb-20">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 py-2 bg-white text-sm font-semibold text-gray-500 rounded-full border border-gray-200">
              Explore More Courses
            </span>
          </div>
        </div>

        {/* All Courses Section */}
        <section>
          <CategoryFilter />
        </section>
      </div>
    </div>
  );
}
