import { cn } from "@/lib/utils";

export const BentoGrid = ({
  className,
  children
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3",
        className
      )}>
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  // header,
  icon,
  background
}) => {
  return (
    <div
      className={cn(
        "group/bento shadow-input row-span-1 flex flex-col justify-end rounded-xl border border-neutral-200 bg-white p-4 transition duration-200 hover:shadow-xl dark:border-white/20 dark:bg-black dark:shadow-none relative overflow-hidden",
        className
      )}
      style={{
        ...(background && {
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        })
      }}>
      {/* Text content positioned at bottom */}
      <div className={cn(
        "transition duration-200 group-hover/bento:translate-x-2 relative z-10",
        background && "text-white"
      )}>
        {icon && <div className="mb-2">{icon}</div>}
        <div
          className={cn(
            "mt-2 mb-2 font-sans font-bold",
            background ? "text-white" : "text-neutral-600 dark:text-neutral-200"
          )}>
          {title}
        </div>
        <div
          className={cn(
            "font-sans text-xs font-normal",
            background ? "text-white/90" : "text-neutral-600 dark:text-neutral-300"
          )}>
          {description}
        </div>
      </div>
    </div>
  );
};
