import Link from "next/link";
import Image from "next/image";

export default function InstructorBio({
  instructor_name,
  instructor_bio,
  instructor_thumbnail_url,
}) {
  return (
    <article className="[align-items:normal] box-border caret-transparent flex flex-wrap-reverse min-h-fit md:items-center md:flex-wrap">
      <div className="box-border caret-transparent min-h-fit w-full pr-0 md:w-6/12 md:pr-12">
        <div className="text-gray-800 box-border caret-transparent tracking-[0.35px] min-h-fit">
          {instructor_bio ? (
            // If custom bio is provided, render it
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
              dangerouslySetInnerHTML={{ __html: instructor_bio }}
            />
          ) : (
            // Default bio content
            <>
              <p className="box-border caret-transparent mb-4">
                Jeffrey Perlman is a Brand Architect, Chief Strategy Officer of
                Mindvalley, and the former CMO of Zumba Fitness: a major global
                fitness movement valued at $550 million.
              </p>
              <p className="box-border caret-transparent mb-4">
                Zumba started as a tiny direct response company in 2006. By
                2012, Jeffrey and his team had grown it into the world's largest
                branded fitness program, serving 15 million weekly participants
                in 186 countries.
              </p>
              <p className="box-border caret-transparent mb-4">
                After Zumba, Jeffrey joined Mindvalley in 2017. Since then we
                have doubled in sales every year, created curriculums for the
                education, governmental, and corporate spheres, and become the
                world's largest personal growth company with millions of
                students worldwide.
              </p>
              <p className="box-border caret-transparent mb-4">
                Jeffrey's branding mastery was and continues to be instrumental
                in all these outcomes and more.
              </p>
              <p className="box-border caret-transparent mb-4">
                Building an Unstoppable Brand marks the first time Jeffrey is
                sharing the entirety of his signature branding approach with the
                Mindvalley community: making this program an excellent
                opportunity for any entrepreneur or professional looking to
                master branding with one of the world's best.{" "}
              </p>
            </>
          )}

          {instructor_name && (
            <p className="box-border caret-transparent">
              <Link
                href={`/instructors/${instructor_name
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
                className="text-purple-700 box-border caret-transparent hover:underline"
              >
                Learn more about {instructor_name}
              </Link>
            </p>
          )}
        </div>
      </div>

      {/* Instructor Image */}
      <div className="box-border caret-transparent hidden min-h-0 min-w-0 w-full mt-4 mb-8 mx-auto pl-0 md:block md:min-h-[auto] md:min-w-[auto] md:w-6/12 md:my-0 md:pl-6">
        {instructor_thumbnail_url ? (
          <div className="relative w-full aspect-[12/13] rounded-lg overflow-hidden">
            <Image
              src={instructor_thumbnail_url}
              alt={`Portrait of ${instructor_name || "Instructor"}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        ) : (
          <img
            src="https://storyblok-cdn.mindvalley.com/f/60579/1200x1300/62cb12597b/ub_sp_author-d-min.jpg?quality=60&auto=webp&dpr=1&width=600"
            alt={`Portrait of ${instructor_name || "Instructor"}`}
            className="box-border caret-transparent max-w-full w-full rounded-lg"
          />
        )}
      </div>
    </article>
  );
}
