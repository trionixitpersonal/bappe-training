"use client";

import { useState, useEffect } from "react";
import { UsersRound } from "lucide-react";
import CourseCard from "../../../../components/ui/CourseCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

export const CategoryFilter = () => {
  const [programs, setPrograms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `${base_url}/public/read/programs/courses`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch programs");
        }

        const data = await response.json();
        setPrograms(data);
      } catch (err) {
        console.error("Error fetching programs:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrograms();
  }, []);
  return (
    <div className="box-border caret-transparent min-h-fit">
      <div className="box-border caret-transparent min-h-fit mt-8">
        <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <div className="items-center box-border caret-transparent flex justify-center mb-4 md:hidden">
            {/* <button className="text-gray-600 text-sm items-center bg-transparent caret-transparent flex justify-center tracking-[0.25px] leading-[18px] min-h-[auto] min-w-[auto] text-center border border-zinc-400 px-3 py-2 rounded-full border-solid font-grotesk_medium md:min-h-0 md:min-w-0">
              Areas of growth
              <span className="box-border caret-transparent flex min-h-[auto] min-w-[auto] w-3 ml-2 md:min-h-0 md:min-w-0 before:accent-auto before:bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2714%27%20height=%279%27%20fill=%27none%27%3E%3Cpath%20fill=%27%23595e67%27%20d=%27M11.855.75%206.994%205.6%202.133.75a1.25%201.25%200%200%200-1.766%200%201.242%201.242%200%200%200%200%201.762l5.75%205.737a1.25%201.25%200%200%200%201.766%200l5.75-5.737a1.242%201.242%200%200%200%200-1.762c-.489-.475-1.29-.488-1.779%200z%27/%3E%3C/svg%3E)] before:bg-no-repeat before:bg-contain before:caret-transparent before:text-gray-600 before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:h-2 before:tracking-[0.25px] before:leading-[18px] before:list-outside before:list-disc before:min-h-[auto] before:min-w-[auto] before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:w-3 before:border-separate before:font-grotesk_medium before:md:min-h-0 before:md:min-w-0"></span>
            </button> */}
          </div>
          <div className="items-center box-border caret-transparent hidden flex-col justify-center md:flex">
            <div className="box-border caret-transparent gap-x-2 flex flex-wrap justify-center gap-y-2 md:hidden">
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Access (Learning)
                </div>
              </div>

              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Achievement
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💪 Aging Better
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🪷 Altered States of Consciousness
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Authenticity
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Beauty
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💋Better Sex
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😴 Better Sleep
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🎨 Boost Creativity
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  📈 Career Growth
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🏆 Coaching
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧠 Cognition
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🎤 Communication
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😎 Confidence
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Connection (Sharing)
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  👫 Creating Community
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🥄 Eating Well
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😇 Emotional Mastery
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Engagement
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😎 Entrepreneurial Mindset
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Equanimity
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  ❤️ Finding Relationships
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Fitness
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🏃‍♀️ Fitness
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🏄 Flow
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  👨‍💻 Focus
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Freedom
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🥋 Habits &amp; Discipline
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😀 Happiness
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  ❤️‍🩹 Healing Heartbreak
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Health
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  ⚡ Impact
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🌞 Influence
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Influence (Teaching)
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Intelligence
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😌 Intuition
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧗 Leadership
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Legacy (Contribution)
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Lifestyle
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😍 Look Good
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧘 Meditation
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🍵 Mind-Body Healing
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧠 Mind Management
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  ✨ Mind Power
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧠 Mindset
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💰 Money &amp; Finance
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🌎 Oneness
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  👩‍👦‍👦 Parenting
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🌈 Passion
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😊 Positive Optimism
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💡Problem Solving
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Productivity
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧭 Purpose
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🏄‍♂️ Quality of Life
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🩹 Recovery &amp; Healing
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Resilience
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💪 Resilience
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💼 Running a Business
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💖 Self-Love
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💞 Social Life &amp; Relationships
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🤓 Speed Learning
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🦋 Spirituality
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💌 Strengthening Relationships
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🏅 Strength of Character
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧑‍🏫 Teaching &amp; Training
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Transcendence
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Vision
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🔭 Vision
                </div>
              </div>
              <div className="box-border caret-transparent">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🌿 Wellness
                </div>
              </div>
              <div className="text-black/20 items-center bg-black/10 shadow-[rgb(235,237,239)_0px_0px_0px_2px_inset] box-border caret-transparent flex h-12 justify-center tracking-[0.25px] leading-5 min-h-fit min-w-full pointer-events-none text-center w-fit mt-3 px-6 py-3 rounded-[999px] font-grotesk_medium md:min-w-[220px] hover:shadow-none">
                View results
              </div>
            </div>
            <div className="box-border caret-transparent gap-x-2 hidden flex-wrap justify-center min-h-0 min-w-0 gap-y-2 md:flex md:min-h-[auto] md:min-w-[auto]">
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Access (Learning)
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Achievement
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💪 Aging Better
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🪷 Altered States of Consciousness
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Authenticity
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Beauty
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💋Better Sex
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😴 Better Sleep
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🎨 Boost Creativity
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  📈 Career Growth
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🏆 Coaching
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧠 Cognition
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🎤 Communication
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😎 Confidence
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Connection (Sharing)
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  👫 Creating Community
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🥄 Eating Well
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😇 Emotional Mastery
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Engagement
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😎 Entrepreneurial Mindset
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Equanimity
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  ❤️ Finding Relationships
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Fitness
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🏃‍♀️ Fitness
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🏄 Flow
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  👨‍💻 Focus
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Freedom
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🥋 Habits &amp; Discipline
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😀 Happiness
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  ❤️‍🩹 Healing Heartbreak
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Health
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  ⚡ Impact
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🌞 Influence
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Influence (Teaching)
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Intelligence
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😌 Intuition
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧗 Leadership
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Legacy (Contribution)
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Lifestyle
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😍 Look Good
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧘 Meditation
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🍵 Mind-Body Healing
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧠 Mind Management
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  ✨ Mind Power
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧠 Mindset
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💰 Money &amp; Finance
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🌎 Oneness
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  👩‍👦‍👦 Parenting
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🌈 Passion
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  😊 Positive Optimism
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💡Problem Solving
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Productivity
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧭 Purpose
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🏄‍♂️ Quality of Life
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🩹 Recovery &amp; Healing
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Resilience
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💪 Resilience
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💼 Running a Business
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💖 Self-Love
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💞 Social Life &amp; Relationships
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🤓 Speed Learning
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🦋 Spirituality
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  💌 Strengthening Relationships
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🏅 Strength of Character
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🧑‍🏫 Teaching &amp; Training
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Transcendence
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  Vision
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🔭 Vision
                </div>
              </div>
              <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                <div className="relative text-xs items-center box-border caret-transparent flex tracking-[0.35px] leading-4 border border-zinc-200 px-4 py-2 rounded-full border-solid font-grotesk_medium hover:bg-sky-100 hover:border-sky-100">
                  🌿 Wellness
                </div>
              </div>
            </div>
            <p className="text-red-500 text-sm box-border caret-transparent tracking-[0.25px] leading-[18px] min-h-0 min-w-0 my-4 font-grotesk_medium md:min-h-[auto] md:min-w-[auto]"></p>
            <button className="text-xs bg-gray-200 caret-transparent hidden tracking-[0.35px] leading-4 text-center mt-1 px-4 py-2 rounded-full font-grotesk_medium">
              Clear all
            </button>
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent mt-8 md:mt-16">
        {/* <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
          <h3 className="text-[22px] font-bold box-border caret-transparent tracking-[0.25px] leading-[26px] font-grotesk_bold md:text-2xl md:leading-[30px]">
            Mind
          </h3>
          <p className="text-gray-800 box-border caret-transparent tracking-[0.35px] mt-2">
            Upgrade your belief systems and inner programming. Retune your
            mindset. Harness your mind to transform your reality.
          </p>
        </div> */}
        <section className="box-border caret-transparent max-w-none w-full mx-auto px-0 md:max-w-[1200px] md:px-9">
          {isLoading ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Loading programs...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-red-500">Error loading programs: {error}</p>
            </div>
          ) : (
            <>
              {programs.map((program) => (
                <div key={program.id} className="mb-12">
                  <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-[1200px] md:px-0 mb-4">
                    <h3 className="text-[22px] font-bold box-border caret-transparent tracking-[0.25px] leading-[26px] font-grotesk_bold md:text-2xl md:leading-[30px]">
                      {program.title}
                    </h3>
                    <p className="text-gray-800 box-border caret-transparent tracking-[0.35px] mt-2">
                      {program.description &&
                      typeof program.description === "string"
                        ? program.description
                            .replace(/<[^>]*>/g, "")
                            .substring(0, 150) + "..."
                        : program.description}
                    </p>
                  </div>
                  {program.course_list && program.course_list.length > 0 ? (
                    <>
                      <div className="box-border caret-transparent gap-x-[normal] flex grid-cols-[repeat(3,minmax(0px,1fr))] overflow-x-scroll overflow-y-auto gap-y-[normal] w-full mt-6 pl-6 pb-4 md:gap-x-6 md:grid md:overflow-x-visible md:overflow-y-visible md:gap-y-6 md:pl-0 md:pb-0">
                        {program.course_list.map((course, index) => (
                          <CourseCard
                            key={course.id}
                            title={course.title}
                            instructor={course.instructor_name}
                            total_lessons={course.total_lessons}
                            imageUrl={
                              course.thumbnail_url || "/placeholder-image.jpg"
                            }
                            courseUrl={`/course-details/${course.slug}`}
                            priority={index < 3}
                          />
                        ))}
                      </div>
                      <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-[1200px] md:px-0">
                        <Link href={`/program/${program.slug}`}>
                          <Button className="text-purple-700 text-xs items-center shadow-[rgb(122,18,212)_0px_0px_0px_2px_inset] box-border caret-transparent flex h-9 justify-center tracking-[0.35px] leading-4 min-h-fit min-w-full text-center w-fit mt-4 mx-auto px-[18px] py-[9px] rounded-[999px] font-grotesk_medium md:min-w-40 md:mt-6 hover:bg-purple-700/10">
                            View Program
                          </Button>
                        </Link>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-4 text-gray-500">
                      <p>No courses available for this program.</p>
                    </div>
                  )}
                </div>
              ))}
            </>
          )}
        </section>
      </div>
    </div>
  );
};
