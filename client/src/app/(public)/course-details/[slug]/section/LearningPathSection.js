import LearningFlywheel from "../components/LearningFlywheel";

export default function LearningPathSection() {
  return (
    <section className="mt-16 md:mt-20">
      <div className="bg-gradient-to-b from-slate-50 to-transparent dark:from-slate-900 pt-12 md:pt-16">
        {/* Header */}
        <div className="max-w-6xl mx-auto px-4 mb-8 md:mb-12">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h3 className="text-2xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
              Beyond Learning: The Cycle of High-Impact Application
            </h3>
            <p className="text-base md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
              True learning doesn't end when the video stops. This flywheel is
              your self-correction engine, turning theoretical knowledge into
              automatic, real-world competence that compounds over your entire
              career.
            </p>
          </div>
        </div>

        {/* Flywheel Component */}
        <div className="max-w-6xl mx-auto px-4">
          <LearningFlywheel />
        </div>
      </div>
    </section>
  );
}
