import { ProgramCard } from "@/components/ui/ProgramCard";

import React from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import {
  IconFileCertificate,
  IconClipboardCopy,
  IconFileBroken,
  IconSignature,
  IconTableColumn,
} from "@tabler/icons-react";
import { GraduationCap, LibraryBig, UserStar } from "lucide-react";

export function BentoGridSecondDemo() {
  return (
    <BentoGrid className="max-w-4xl mx-auto md:auto-rows-[20rem]">
      {items.map((item, i) => (
        <BentoGridItem
          key={i}
          title={item.title}
          description={item.description}
          header={item.header}
          className={item.className}
          icon={item.icon}
        />
      ))}
    </BentoGrid>
  );
}

const Skeleton = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl   dark:bg-dot-white/[0.2] bg-dot-black/[0.2] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]  border border-transparent dark:border-white/[0.2] bg-neutral-100 dark:bg-black"></div>
);
const items = [
  {
    title: "Featured Courses",
    description:
      "Discover our most in-demand courses, selected for quality, relevance, and learner success.",
    // header: <Skeleton />,
    className: "md:col-span-2",
    icon: <LibraryBig className="h-4 w-4 text-black" />,
    background: "/imgs/course_1.jpg",
  },
  {
    title: "Degrees & Diplomas",
    description:
      "Pursue structured academic programs designed to support long-term career and professional growth.",
    // header: <Skeleton />,
    className: "md:col-span-1",
    icon: <GraduationCap className="h-4 w-4 text-black" />,
    background: "/imgs/Degrees.jpg",
  },
  {
    title: "Professional Certificates",
    description:
      "Earn recognised certificates that validate your skills and strengthen your professional profile.",
    // header: <Skeleton />,
    className: "md:col-span-1",
    icon: <IconFileCertificate className="h-4 w-4 text-black" />,
    background: "/imgs/certificate_1.png",
  },
  {
    title: "Community Learning",
    description:
      "Join a collaborative learning community where learners, mentors, and experts grow together.",
    // header: <Skeleton />,
    className: "md:col-span-2",
    icon: <UserStar className="h-4 w-4 text-white" />,
    background: "/imgs/Community.jpg",
  },
];

export default function AdvancedPrograms() {
  return (
    <section className="box-border caret-transparent max-w-none min-h-fit w-full mt-20 mx-auto px-4 md:max-w-[1200px] md:mt-32 md:px-0">
      <div className="box-border caret-transparent min-h-fit w-full mx-auto md:w-[83.3333%]">
        <div className="text-4xl box-border caret-transparent tracking-[0.25px] leading-[44px] min-h-fit text-center font-grotesk_medium md:text-6xl md:leading-[68px]">
          <h2 className="text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]">
            Advanced programs
          </h2>
          <p className="text-4xl box-border caret-transparent leading-[44px] md:text-6xl md:leading-[68px]">
            by Bappe Training
          </p>
        </div>
        <div className="text-gray-600 text-xl box-border caret-transparent tracking-[0.25px] leading-6 min-h-fit text-center mt-4 mb-6 font-grotesk_medium md:text-2xl md:tracking-[0.3px] md:leading-[30px] md:mt-6 md:mb-10">
          <p className="text-xl box-border caret-transparent tracking-[0.25px] leading-6 md:text-2xl md:tracking-[0.3px] md:leading-[30px]">
            Embark on a profound exploration of self with our advanced programs
            and empowering experiences
          </p>
        </div>
      </div>
      <div className="box-border caret-transparent gap-x-8 flex flex-col min-h-fit gap-y-8 md:gap-x-14 md:gap-y-14">
        <BentoGrid className="max-w-4xl mx-auto md:auto-rows-[20rem]">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              // header={item.header}
              className={item.className}
              icon={item.icon}
              background={item.background}
            />
          ))}
        </BentoGrid>
        {/* <ProgramCard
          topTitle="Bappe Training Mastery Degrees"
          mainTitle="Bappe Training Mastery"
          description="When regular education can't cope with hot, fast growing skills — Bappe Training is here to put you in the top 0.1% within 4 to 6 months."
          buttonText="Learn more"
          buttonHref="https://www.mindvalley.com/mastery?itm_source=mv.com&itm_campaign=evergreen&otag=mv.com_hp%2Ctop_navigation"
          imageUrl="https://storyblok-cdn.mindvalley.com/f/60579/2400x1080/0c8603616c/mvcom_advanced-programs_mastery.jpg?quality=60&auto=webp&dpr=1&width=1200"
          imageAlt="Put a good description of the photo here"
        />
        <ProgramCard
          topTitle="Become a Bappe Training Certified Coach"
          mainTitle="Bappe Training Coach"
          description="Elevate your career with Bappe Training Certified Coach: meaningful work, lucrative opportunities, and flexible freedom. 6,000 new coaches trained annually. "
          buttonText="Become a coach"
          buttonHref="https://www.mindvalley.com/certs?itm_source=mv.com&itm_campaign=evergreen&otag=mv.com_hp%2Ctop_navigation"
          imageUrl="https://storyblok-cdn.mindvalley.com/f/60579/2400x1080/de0fce8749/mvcom_advanced-programs_certs.jpg?quality=60&auto=webp&dpr=1&width=1200"
          imageAlt="Put a good description of the photo here"
          imageContainerClassName="overflow-hidden rounded-b-2xl"
        />
        <ProgramCard
          topTitle="Explore Bappe Training events"
          mainTitle="Bappe Training events"
          description="Embark on enchantment at Bappe Training's award-winning events, where connections, transformations, and wonders converge."
          buttonText="Learn more"
          buttonHref="https://www.mindvalley.com/events?itm_source=mv.com&itm_campaign=evergreen&otag=mv.com_hp%2Ctop_navigation"
          imageUrl="https://storyblok-cdn.mindvalley.com/f/60579/2400x1080/62927d47bc/mvcom_advanced-programs_events.jpg?quality=60&auto=webp&dpr=1&width=1200"
          imageAlt="Put a good description of the photo here"
          imageContainerClassName="overflow-hidden rounded-b-2xl"
        /> */}
      </div>
    </section>
  );
}
