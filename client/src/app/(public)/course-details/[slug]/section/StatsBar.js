"use client";

import { Clock, CalendarDays } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useUser } from "@/contexts/user-context";
import { toast } from "sonner";

export default function StatsBar({ course_slug, duration, enrollLink }) {
  const router = useRouter();
  const { isAuthenticated } = useUser();
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  const handleEnrollment = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      router.push("/auth/sign-in");
      return;
    }

    // If user is signed in, proceed with enrollment
    setIsEnrolling(true);

    try {
      const response = await fetch(enrollLink, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.detail ||
            errorData.message ||
            `Enrollment failed: ${response.status} ${response.statusText}`
        );
      }

      const result = await response.json();

      // Show success toast
      toast.success("Enrollment successful!", {
        description: "You have been successfully enrolled in this course.",
        position: "bottom-right",
      });
      setIsEnrolled(true);
    } catch (error) {
      // Show error toast
      toast.error("Enrollment failed", {
        description:
          error.message || "An unexpected error occurred. Please try again.",
        position: "bottom-right",
      });
      console.error("Error during enrollment:", error);
    } finally {
      setIsEnrolling(false);
    }
  };

  const handleStartCourse = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      router.push("/auth/sign-in");
      return;
    }

    if (!isEnrolled) {
      toast.error("Enrollment required", {
        description: "Please enroll in this course first before starting.",
        position: "bottom-right",
      });
      return;
    }

    // Show prompt saying - Starting the course
    toast.success("Starting the course", {
      description: "Redirecting to course dashboard...",
      position: "bottom-right",
    });

    router.push(`/dashboard/course-details/${course_slug}`);
  };

  return (
    <section className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 py-6 md:py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Stats Group */}
          <div className="flex items-center gap-8 md:gap-12">
            {duration && (
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-slate-500 shrink-0" />
                <div>
                  <p className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                    {duration}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    of Training
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <CalendarDays className="w-5 h-5 text-slate-500 shrink-0" />
              <div>
                <p className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Start Today
                </p>
                {/* <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Instant Access
                </p> */}
              </div>
            </div>
          </div>

          {/* CTA Button */}
          {isEnrolled ? (
            <Button
              onClick={handleStartCourse}
              className="w-full md:w-auto text-center bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold px-8 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Start Now
            </Button>
          ) : (
            <Button
              onClick={handleEnrollment}
              disabled={isEnrolling}
              className="w-full md:w-auto text-center bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold px-8 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isEnrolling ? "Enrolling..." : "Enroll Now"}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
