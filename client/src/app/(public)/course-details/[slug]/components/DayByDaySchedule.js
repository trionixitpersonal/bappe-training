"use client";

import { useState } from "react";
import Image from "next/image";

export default function DayByDaySchedule({ parts = [] }) {
  const [activePartIndex, setActivePartIndex] = useState(0);

  if (!parts || parts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No curriculum available</p>
      </div>
    );
  }

  return (
    <div className="box-border caret-transparent min-h-fit mt-16 md:mt-20">
      <div className="box-border caret-transparent min-h-fit">
        <div className="box-border caret-transparent max-w-none min-h-fit w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <div className="text-2xl font-bold box-border caret-transparent tracking-[0.250001px] leading-[30px] min-h-fit text-center mb-7 font-grotesk_bold md:text-[28px] md:tracking-[0.25px] md:leading-[34px] md:mb-9">
            <h3 className="text-2xl box-border caret-transparent tracking-[0.250001px] leading-[30px] md:text-[28px] md:tracking-[0.25px] md:leading-[34px]">
              The Curriculum
            </h3>
          </div>
        </div>

        {/* Mobile Navigation */}
        {parts.length > 1 && (
          <div className="box-border caret-transparent md:hidden">
            <nav className="text-base font-bold bg-gray-100 box-border caret-transparent flex tracking-[0.25px] leading-5 overflow-x-scroll overflow-y-auto w-full mb-10 px-6 font-grotesk_bold md:text-lg md:leading-[22px] md:px-8 snap-x snap-mandatory">
              {parts.map((part, index) => (
                <div
                  key={part.id}
                  className="text-base box-border caret-transparent basis-3/12 shrink-0 leading-5 min-h-[auto] min-w-[auto] snap-center mr-6 md:text-lg md:basis-[14%] md:leading-[22px] md:min-h-0 md:min-w-0"
                >
                  <button
                    onClick={() => setActivePartIndex(index)}
                    className={`text-base box-border caret-transparent block leading-5 min-h-[auto] min-w-[auto] py-6 w-full text-left md:text-lg md:leading-[22px] md:min-h-0 md:min-w-0 ${
                      activePartIndex === index
                        ? "text-purple-700 border-purple-700 border-b-2"
                        : "text-gray-700"
                    }`}
                  >
                    {part.title}
                  </button>
                </div>
              ))}
            </nav>
          </div>
        )}

        {/* Parts Content */}
        <div className="box-border caret-transparent">
          {parts.map((part, partIndex) => (
            <div
              key={part.id}
              className={`box-border caret-transparent grid auto-rows-min max-w-none gap-y-6 w-full mx-auto px-4 md:max-w-[1200px] md:px-0 ${
                partIndex !== activePartIndex ? "hidden md:block" : ""
              }`}
            >
              <div className="box-border caret-transparent">
                {/* Part Title */}
                <div className="text-xl font-bold box-border caret-transparent tracking-[0.25px] leading-6 mb-4 font-grotesk_bold md:text-[22px] md:tracking-[0.249999px] md:leading-[26px]">
                  <p className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 md:text-[22px] md:tracking-[0.249999px] md:leading-[26px]">
                    <span className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 md:text-[22px] md:tracking-[0.249999px] md:leading-[26px]">
                      {part.title}
                    </span>
                  </p>
                  {part.level && (
                    <p className="text-sm text-gray-600 font-normal mt-1">
                      Level: {part.level} • Duration: {part.duration}
                    </p>
                  )}
                </div>

                {/* Lessons Grid */}
                {part.lessons && part.lessons.length > 0 ? (
                  <div className="box-border caret-transparent gap-x-0 grid grid-cols-[repeat(1,minmax(0px,1fr))] grid-rows-none gap-y-0 w-full border border-zinc-200 mb-0 rounded-lg border-solid md:grid-cols-[repeat(auto-fill,14.2857%)] md:grid-rows-[minmax(150px,1fr)] md:border-neutral-900 md:mb-8 md:border-0">
                    {part.lessons.map((lesson, lessonIndex) => {
                      const isFirst = lessonIndex === 0;
                      const isLast = lessonIndex === part.lessons.length - 1;
                      const lessonNumber = lessonIndex + 1;

                      return (
                        <div
                          key={lesson.id}
                          className={`relative box-border caret-transparent grid grid-rows-[repeat(1,minmax(0px,1fr))] overflow-visible py-4 border-y-0 border-solid md:border-b-zinc-200 md:border-t-zinc-200 md:grid-rows-[58px_minmax(120px,1fr)] md:overflow-hidden md:py-0 md:border-b md:border-t
                            ${
                              isFirst
                                ? "md:border-l-zinc-200 md:border-l md:rounded-l-lg"
                                : ""
                            }
                            ${
                              isLast
                                ? "md:border-r-zinc-200 md:border-r md:rounded-r-lg"
                                : ""
                            }
                            before:accent-auto before:border-b-purple-700/30 before:caret-transparent before:text-neutral-900 before:block before:text-base before:h-auto before:tracking-[normal] before:leading-6 before:pointer-events-auto before:absolute before:text-start before:visible before:w-[calc(100%_-_16px)] before:border-r-0 before:border-b before:border-separate before:left-2/4 before:right-auto before:top-auto before:bottom-0 before:font-grotesk_regular before:md:border-b-neutral-900 before:md:border-r-purple-700/30 before:md:h-[calc(100%_-_16px)] before:md:translate-y-[-81px] before:md:w-0 before:md:border-b-0 before:md:border-r before:md:left-auto before:md:right-0 before:md:top-2/4
                            ${
                              isLast
                                ? "before:hidden"
                                : "before:-translate-x-[162.5px] md:before:translate-x-0"
                            }
                          `}
                        >
                          {/* Lesson Number */}
                          <div className="text-purple-700 text-sm font-bold items-center bg-transparent box-border caret-transparent flex h-full justify-normal tracking-[0.249999px] leading-[18px] text-start px-4 font-grotesk_bold md:text-base md:bg-purple-700/10 md:justify-center md:tracking-[0.25px] md:leading-5 md:text-center md:px-0">
                            <p className="text-sm box-border caret-transparent tracking-[0.249999px] leading-[18px] text-start md:text-base md:tracking-[0.25px] md:leading-5 md:text-center">
                              Lesson {lessonNumber}
                            </p>
                          </div>

                          {/* Lesson Content */}
                          <div className="text-sm font-bold items-center box-border caret-transparent flex justify-normal tracking-[0.249999px] leading-[18px] text-start px-4 py-0 font-grotesk_bold md:text-base md:justify-center md:tracking-[0.25px] md:leading-5 md:text-center md:px-2 md:py-4">
                            <div className="box-border caret-transparent w-full">
                              {lesson.thumbnail_url && (
                                <div className="mb-3 relative w-full aspect-video rounded-md overflow-hidden md:hidden">
                                  <Image
                                    src={lesson.thumbnail_url}
                                    alt={lesson.alt_text || lesson.title}
                                    fill
                                    className="object-cover"
                                    sizes="100vw"
                                  />
                                </div>
                              )}

                              <div className="text-sm font-normal box-border caret-transparent tracking-[0.249999px] leading-[18px] min-h-fit text-start font-grotesk_medium md:text-center">
                                <p className="box-border caret-transparent text-start md:text-center font-semibold">
                                  {lesson.title}
                                </p>
                                {lesson.short_overview && (
                                  <p className="box-border caret-transparent text-start md:text-center text-xs text-gray-600 mt-2 font-normal line-clamp-3">
                                    {lesson.short_overview}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No lessons available for this part
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
