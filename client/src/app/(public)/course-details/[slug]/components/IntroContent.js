import StatsCards from "./StatsCards";

export default function IntroContent({ course_overview, total_lessons }) {
  return (
    <article className="box-border caret-transparent flex flex-wrap-reverse justify-normal max-w-none min-h-fit w-full mx-auto px-4 md:flex-wrap md:justify-between md:max-w-[1200px] md:px-0">
      <div className="box-border caret-transparent min-h-fit w-full md:w-[66.6667%]">
        {/* Course Overview Section */}
        {course_overview && (
          <div 
            className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit mt-4 prose prose-lg max-w-none
              prose-headings:font-grotesk_bold prose-headings:text-slate-900
              prose-h1:text-4xl prose-h1:font-extrabold prose-h1:tracking-tight prose-h1:mb-6
              prose-h2:text-3xl prose-h2:font-semibold prose-h2:tracking-tight prose-h2:mt-10 prose-h2:border-b prose-h2:pb-2
              prose-h3:text-2xl prose-h3:font-semibold prose-h3:tracking-tight prose-h3:mt-8
              prose-p:mb-4 prose-p:leading-7
              prose-a:text-purple-700 prose-a:font-medium prose-a:underline prose-a:underline-offset-4
              prose-blockquote:border-l-2 prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:mt-6
              prose-ul:my-6 prose-ul:ml-6 prose-ul:list-disc prose-li:mt-2
              prose-strong:font-bold prose-strong:text-slate-900
              prose-table:w-full prose-table:my-6
              prose-th:border prose-th:px-4 prose-th:py-2 prose-th:text-left prose-th:font-bold
              prose-td:border prose-td:px-4 prose-td:py-2 prose-td:text-left
              prose-tr:even:bg-gray-50"
            dangerouslySetInnerHTML={{ __html: course_overview }}
          />
        )}
      </div>
      
      <div className="box-border caret-transparent min-h-fit w-full md:w-3/12">
        <StatsCards total_lessons={total_lessons} />
      </div>
    </article>
  );
}