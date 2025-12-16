import { Clock, CalendarDays } from "lucide-react";
import Link from "next/link";

export default function StatsBar({ duration = "7 Hours", enrollLink = "#" }) {
  return (
    <section className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 py-6 md:py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Stats Group */}
          <div className="flex items-center gap-8 md:gap-12">
            {duration && (
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-slate-500 flex-shrink-0" />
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
              <CalendarDays className="w-5 h-5 text-slate-500 flex-shrink-0" />
              <div>
                <p className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Start Today
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Instant Access
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            href={enrollLink}
            className="w-full md:w-auto text-center bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold px-8 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap"
          >
            Enroll in this Course
          </Link>
        </div>
      </div>
    </section>
  );
}
