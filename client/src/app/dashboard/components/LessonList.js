import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Lesson from "./lesson";

export default function LessonList({ parts = [], courseSlug }) {
  if (!parts || parts.length === 0) {
    return (
      <div className="bg-card rounded-lg p-6 lg:p-8 shadow-sm border border-border text-center">
        <p className="text-muted-foreground">No parts available yet.</p>
      </div>
    );
  }

  return (
    <Accordion
      type="single"
      collapsible
      className="w-full"
      defaultValue={parts.length > 0 ? `part-${parts[0].id}` : undefined}
    >
      {parts.map((part) => (
        <AccordionItem key={part.id} value={`part-${part.id}`}>
          <AccordionTrigger className="text-left">
            <div className="flex items-center gap-3">
              {/* <span className="text-sm font-medium text-muted-foreground">
                Part {part.part_number}
              </span> */}
              <span className="font-semibold">{part.title}</span>
              {part.level && (
                <span className="text-xs px-2 py-1 bg-muted rounded-full text-muted-foreground">
                  {part.level}
                </span>
              )}
              {part.duration && (
                <span className="text-xs text-muted-foreground">
                  • {part.duration}
                </span>
              )}
            </div>
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            {part.lessons && part.lessons.length > 0 ? (
              part.lessons.map((lesson) => (
                <Lesson
                  key={lesson.id}
                  lesson={lesson}
                  courseSlug={courseSlug}
                />
              ))
            ) : (
              <p className="text-muted-foreground text-sm py-4">
                No lessons in this part yet.
              </p>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
