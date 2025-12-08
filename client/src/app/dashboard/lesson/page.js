"use client";
import * as React from "react";
import { BreadcrumbResponsive } from "../components/BreadcrumbResponsive";
import { ToggleGroupSpacing } from "../components/ToggleGroupSpacing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import {
  NotebookPen,
  ArrowLeft,
  BookOpenText,
  MoveLeft,
  MoveRight,
  Check,
} from "lucide-react";
import VideoPlayerLesson from "../components/VideoPlayer";
import courseData from "@/data/course.json";

export default function LessonPage() {
  const [progress, setProgress] = React.useState(13);
  const course_title = courseData.course.title;
  const course_parts = courseData.course.parts;
  console.log(course_parts);
  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500);
    return () => clearTimeout(timer);
  }, []);
  return (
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
            <Button
              size="sm"
              variant="secondary"
              className="transition-all hover:scale-105"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Course
            </Button>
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
            <div className="bg-card text-card-foreground rounded-lg shadow-sm border border-border p-6 lg:p-8 mb-6 transition-shadow hover:shadow-md">
              {/* Title and Spacing Control */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <h1 className="scroll-m-20 text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">
                  Taxing Laughter: The Joke Tax Chronicles
                </h1>
                <div className="shrink-0">
                  <ToggleGroupSpacing />
                </div>
              </div>

              {/* Video Player */}
              <div className="mb-8 rounded-lg overflow-hidden shadow-md">
                <VideoPlayerLesson
                  video_url="/imgs/3740-174173800_small.mp4"
                  video_thumbnail="/imgs/course_1.jpg"
                />
              </div>

              {/* Lesson Content */}
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <p className="text-muted-foreground text-lg leading-7">
                  Once upon a time, in a far-off land, there was a very lazy
                  king who spent all day lounging on his throne. One day, his
                  advisors came to him with a problem: the kingdom was running
                  out of money.
                </p>

                <h2 className="mt-10 scroll-m-20 border-b border-border pb-2 text-2xl sm:text-3xl font-semibold tracking-tight transition-colors first:mt-0">
                  The King's Plan
                </h2>
                <p className="leading-7 mt-6 text-foreground">
                  The king thought long and hard, and finally came up with{" "}
                  <a
                    href="#"
                    className="text-primary font-medium underline underline-offset-4 transition-colors hover:text-primary/80"
                  >
                    a brilliant plan
                  </a>
                  : he would tax the jokes in the kingdom.
                </p>

                <blockquote className="mt-6 border-l-4 border-primary/30 pl-6 italic text-muted-foreground bg-muted py-4 rounded-r">
                  "After all," he said, "everyone enjoys a good joke, so it's
                  only fair that they should pay for the privilege."
                </blockquote>

                <h3 className="mt-8 scroll-m-20 text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                  The Joke Tax
                </h3>
                <p className="leading-7 mt-6 text-foreground">
                  The king's subjects were not amused. They grumbled and
                  complained, but the king was firm:
                </p>
                <ul className="my-6 ml-6 list-disc space-y-2 text-foreground">
                  <li className="leading-7">1st level of puns: 5 gold coins</li>
                  <li className="leading-7">
                    2nd level of jokes: 10 gold coins
                  </li>
                  <li className="leading-7">
                    3rd level of one-liners: 20 gold coins
                  </li>
                </ul>
                <p className="leading-7 mt-6 text-foreground">
                  As a result, people stopped telling jokes, and the kingdom
                  fell into a gloom. But there was one person who refused to let
                  the king's foolishness get him down: a court jester named
                  Jokester.
                </p>

                <h3 className="mt-8 scroll-m-20 text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                  Jokester's Revolt
                </h3>
                <p className="leading-7 mt-6 text-foreground">
                  Jokester began sneaking into the castle in the middle of the
                  night and leaving jokes all over the place: under the king's
                  pillow, in his soup, even in the royal toilet. The king was
                  furious, but he couldn't seem to stop Jokester.
                </p>
                <p className="leading-7 mt-6 text-foreground">
                  And then, one day, the people of the kingdom discovered that
                  the jokes left by Jokester were so funny that they couldn't
                  help but laugh. And once they started laughing, they couldn't
                  stop.
                </p>

                <h3 className="mt-8 scroll-m-20 text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                  The People's Rebellion
                </h3>
                <p className="leading-7 mt-6 text-foreground">
                  The people of the kingdom, feeling uplifted by the laughter,
                  started to tell jokes and puns again, and soon the entire
                  kingdom was in on the joke.
                </p>

                <div className="my-8 w-full overflow-x-auto rounded-lg border border-border shadow-sm bg-card">
                  <table className="w-full">
                    <thead className="bg-muted">
                      <tr className="border-b border-border">
                        <th className="px-4 py-3 text-left font-semibold text-foreground">
                          King's Treasury
                        </th>
                        <th className="px-4 py-3 text-left font-semibold text-foreground">
                          People's Happiness
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="px-4 py-3 text-foreground">Empty</td>
                        <td className="px-4 py-3 text-foreground">
                          Overflowing
                        </td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="px-4 py-3 text-foreground">Modest</td>
                        <td className="px-4 py-3 text-foreground">Satisfied</td>
                      </tr>
                      <tr className="hover:bg-muted/50 transition-colors">
                        <td className="px-4 py-3 text-foreground">Full</td>
                        <td className="px-4 py-3 text-foreground">Ecstatic</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="leading-7 mt-6 text-foreground">
                  The king, seeing how much happier his subjects were, realized
                  the error of his ways and repealed the joke tax. Jokester was
                  declared a hero, and the kingdom lived happily ever after.
                </p>
                <p className="leading-7 mt-6 text-muted-foreground italic">
                  The moral of the story is: never underestimate the power of a
                  good laugh and always be careful of bad ideas.
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
              <Button
                variant="outline"
                className="transition-all hover:scale-105 hover:shadow-md"
              >
                <MoveLeft className="mr-2 h-4 w-4" />
                Previous Lesson
              </Button>
              <Button
                variant="default"
                className="transition-all hover:scale-105 hover:shadow-md"
              >
                <Check className="mr-2 h-4 w-4" />
                Mark as Complete
              </Button>
              <Button
                variant="outline"
                className="transition-all hover:scale-105 hover:shadow-md"
              >
                Next Lesson
                <MoveRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Side Panel */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="max-h-[calc(100vh-8rem)] bg-card text-card-foreground rounded-lg shadow-sm border border-border p-4 sticky top-24 flex flex-col overflow-hidden">
              <div className="shrink-0 mb-4">
                <h4 className="font-semibold text-sm mb-3 text-muted-foreground">
                  LESSON PROGRESS
                </h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1 text-foreground">
                      <span>
                        <p className="text-muted-foreground text-sm">
                          0 of 7 Lesson completed
                        </p>
                      </span>
                      <span className="font-medium">45%</span>
                    </div>
                    <Progress value={progress} className="w-full" />
                  </div>
                </div>
              </div>

              <div className="flex-1 min-h-0 pt-4 border-t border-border overflow-hidden">
                <ScrollArea className="h-[calc(100vh-22rem)] w-full">
                  <div className="space-y-6 pr-4">
                    {course_parts.map((item, partIndex) => {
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
                              {/* {item.description && (
                                <p className="text-sm text-muted-foreground">
                                  {item.description}
                                </p>
                              )} */}
                            </div>
                          </div>

                          {/* Lessons List */}
                          <div className="space-y-2  pl-2 border-l-2 border-muted">
                            {item?.lessons?.map((lesson, lessonIndex) => {
                              return (
                                <div
                                  key={lessonIndex}
                                  className="group cursor-pointer p-2 rounded-md hover:bg-muted/50 transition-colors"
                                >
                                  <div className="flex items-start gap-2">
                                    <span className="text-xs font-medium text-muted-foreground mt-1 min-w-[24px]">
                                      Lesson: {lesson.serial_no}
                                    </span>
                                    <div className="flex-1">
                                      <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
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
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
