import { BookOpen, Clock, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VideoPlayerLesson from "../components/VideoPlayer";
import { InstructorHoverCard } from "../components/InstructorHoverCard";
import ProgramOverview from "../components/ProgramOverview";
import Lesson from "../components/lesson";
import Resourse from "../components/Resourse";
import { BreadcrumbResponsive } from "../components/BreadcrumbResponsive";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LessonList from "../components/LessonList";
import { ResourseList } from "../components/ResourseList";

export default function CourseOverviewPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-6xl">
        <BreadcrumbResponsive />
        {/* Video Player Section */}
        <div className="mb-6 lg:mb-8 animate-in fade-in slide-in-from-top-2">
          <div className="rounded-lg overflow-hidden shadow-md transition-shadow duration-300 hover:shadow-lg">
            <VideoPlayerLesson />
          </div>
        </div>

        {/* Course Header Section */}
        <div className="mb-8 lg:mb-10 animate-in fade-in">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
            {/* Left Section - Title, Instructor, Stats */}
            <div className="flex-1 space-y-6">
              {/* Title */}
              <h1 className="scroll-m-20 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground text-balance leading-tight">
                Taxing Laughter: The Joke Tax Chronicles
              </h1>

              {/* Instructor */}
              <div className="flex items-center">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <InstructorHoverCard />
              </div>

              {/* Stats Section */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-2">
                {/* Lessons Stat */}
                <div className="flex items-center gap-2 text-muted-foreground group hover:text-foreground transition-colors duration-200">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-primary transition-transform duration-200 group-hover:scale-110" />
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg sm:text-xl font-semibold text-foreground">
                      12
                    </span>
                    <p className="text-sm sm:text-base leading-7">Lessons</p>
                  </div>
                </div>

                {/* Hours Stat */}
                <div className="flex items-center gap-2 text-muted-foreground group hover:text-foreground transition-colors duration-200">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-primary transition-transform duration-200 group-hover:scale-110" />
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg sm:text-xl font-semibold text-foreground">
                      7
                    </span>
                    <p className="text-sm sm:text-base leading-7">Hours</p>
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
                <ProgramOverview />
              </div>
            </TabsContent>

            <TabsContent
              value="lessons"
              className="mt-0 animate-in fade-in duration-300"
            >
              <div className="space-y-4">
                <LessonList />
                {/* <Lesson /> */}
              </div>
            </TabsContent>

            <TabsContent
              value="resourses"
              className="mt-0 animate-in fade-in duration-300"
            >
              <div className="space-y-4">
                <ResourseList />
                {/* <Resourse /> */}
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
