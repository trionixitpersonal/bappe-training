import { BookOpen, Users, Award } from "lucide-react"; // Added Users and Award for the commented sections if you decide to uncomment them

export default function StatsCards({ total_lessons }) {
  // Utility function to format numbers (optional, but good practice for stats)
  const formatNumber = (num) => {
    return num.toLocaleString();
  };

  // Define the base card styling for clarity
  const BaseCard = ({ icon: Icon, value, label, iconColor, iconBg }) => (
    <div
      className="
      /* Mobile: Horizontal, minimal styling */
      bg-transparent shadow-none box-border caret-transparent gap-x-3 grid grid-cols-[30px_minmax(min-content,1fr)] gap-y-2 border-neutral-900 p-0 rounded-none border-0 border-solid 
      
      /* Desktop: Card style, center aligned, box shadow */
      md:bg-white md:shadow-lg md:shadow-zinc-100/50 md:gap-x-4 md:grid-cols-[55px_minmax(min-content,1fr)] md:gap-y-3 md:border md:border-zinc-200 md:px-6 md:py-5 md:rounded-2xl
      transition-all duration-300 hover:shadow-xl hover:border-slate-300
    "
    >
      {/* Icon Container */}
      <div
        className={`
        flex items-center justify-center 
        w-[30px] h-[35px] md:w-[55px] md:h-[55px] 
        ${iconBg} rounded-full 
        flex-shrink-0
        
        /* Desktop icon sizing */
        md:rounded-xl md:shadow-md
      `}
      >
        <Icon
          className={`w-5 h-5 md:w-8 md:h-8 ${iconColor}`}
          strokeWidth={1.5}
        />
      </div>

      {/* Text Content */}
      <div
        className="
        items-center box-border caret-transparent flex text-start pl-1 
        md:grid md:justify-center md:text-center md:pl-0
      "
      >
        {/* Value (Number) */}
        <div
          className="
          text-base font-extrabold tracking-tight leading-[21px] text-start text-slate-900
          md:text-4xl md:leading-9 md:text-center
        "
        >
          <p>{formatNumber(value)}</p>
        </div>

        {/* Label (Description) */}
        <div
          className="
          text-slate-600 text-sm tracking-wide leading-[19px] text-start normal-case w-auto mt-0 pl-2
          md:text-gray-500 md:text-xs md:tracking-[0.95px] md:leading-5 md:text-center md:uppercase md:w-fit md:mt-1 md:pl-0
        "
        >
          <p>{label}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="box-border caret-transparent grid grid-rows-[1fr] min-h-fit gap-y-2 w-full mx-auto md:w-auto">
      <section className="box-border caret-transparent">
        <div
          className="
          grid grid-rows-[1fr] gap-y-2 w-full border border-zinc-200 mb-6 p-4 rounded-2xl border-solid bg-white shadow-lg
          md:bg-transparent md:shadow-none md:grid-rows-[repeat(3,min-content)] md:gap-y-6 md:w-auto md:border-0 md:p-0
        "
        >
          {/* Total Lessons Card (Enhanced Styling) */}
          {total_lessons && (
            <BaseCard
              icon={BookOpen}
              value={total_lessons}
              label={total_lessons === 1 ? "Lesson" : "Course Modules"}
              iconColor="text-indigo-600"
              iconBg="bg-indigo-50"
            />
          )}

          {/* Students Enrolled Card (Example using new component) */}
          {/* <BaseCard
            icon={Users}
            value={22705}
            label="Global Students"
            iconColor="text-teal-600"
            iconBg="bg-teal-50"
          /> */}

          {/* Stories on Mindvalley Card (Example using new component) */}
          {/* <BaseCard
            icon={Award}
            value={25093}
            label="Success Stories"
            iconColor="text-amber-600"
            iconBg="bg-amber-50"
          /> */}
        </div>
      </section>
    </div>
  );
}
