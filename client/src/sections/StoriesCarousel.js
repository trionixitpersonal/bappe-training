"use client";

import * as React from "react";
import { motion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/animate-ui/components/buttons/button";
import { ChevronRight, ChevronLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";

const transition = {
  type: "spring",
  stiffness: 240,
  damping: 24,
  mass: 1,
};

const useEmblaControls = (emblaApi) => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [scrollSnaps, setScrollSnaps] = React.useState([]);
  const [prevDisabled, setPrevDisabled] = React.useState(true);
  const [nextDisabled, setNextDisabled] = React.useState(true);

  const onDotClick = React.useCallback(
    (index) => emblaApi?.scrollTo(index),
    [emblaApi]
  );
  const onPrev = React.useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const onNext = React.useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const updateSelectionState = (api) => {
    setSelectedIndex(api.selectedScrollSnap());
    setPrevDisabled(!api.canScrollPrev());
    setNextDisabled(!api.canScrollNext());
  };

  const onInit = React.useCallback((api) => {
    setScrollSnaps(api.scrollSnapList());
    updateSelectionState(api);
  }, []);

  const onSelect = React.useCallback((api) => {
    updateSelectionState(api);
  }, []);

  React.useEffect(() => {
    if (!emblaApi) return;

    onInit(emblaApi);
    emblaApi.on("reInit", onInit).on("select", onSelect);

    return () => {
      emblaApi.off("reInit", onInit).off("select", onSelect);
    };
  }, [emblaApi, onInit, onSelect]);

  return {
    selectedIndex,
    scrollSnaps,
    prevDisabled,
    nextDisabled,
    onDotClick,
    onPrev,
    onNext,
  };
};

// Testimonial data structure
const testimonials = [
  {
    id: 1,
    title:
      "I was motivated to keep up as I saw beginner gains within the first 4 weeks",
    description:
      "I'm 48 this year, I am a mum of two teenagers. I was not willing to try anything new on the exercise front. I can honestly say one year on, I have fewer hangups about my body (I've gained 6kg but it's a work in progress). I now understand and respect my body. I'm stronger, I have more energy, and...",
    readMoreUrl:
      "https://stories.mindvalley.com/product/10x-fitness?otag=top_navigation",
    author: {
      name: "Leilani Brown",
      role: "Health Coach",
      location: "Brisbane, Australia",
      imageUrl: "/imgs/head-shot_1.jpg",
    },
    imageUrl: "/imgs/head-shot_1.jpg",
  },
  {
    id: 2,
    title:
      "I finally get to understand and create my personal branding in a holistic way",
    description:
      "Before the Quest, I have worked with successful global brands as a Marketing Manager for seven years. Yet, I still felt stuck (as many would too) when it comes to building our own personal branding. Thanks to Gerard, who has really brought all the elements so cohesively through this Quest...",
    readMoreUrl:
      "https://stories.mindvalley.com/product/the-science-of-personal-branding?otag=top_navigation",
    author: {
      name: "Freeman Fung",
      role: "Life Coach",
      location: "Sydney, Australia",
      imageUrl: "/imgs/head-shot_2.jpg",
    },
    imageUrl: "/imgs/head-shot_2.jpg",
  },
  {
    id: 3,
    title: "I have never felt so free and organised",
    description:
      "I would highly recommend this as one of the first Quests that anyone does and simply get your inbox under control and then you can also learn how to schedule time to complete future quests without feeling out of control and overwhelmed...",
    readMoreUrl:
      "https://stories.mindvalley.com/product/productivity-for-working-at-home?otag=top_navigation",
    author: {
      name: "Kelly-Anne Cummings",
      role: "Life Coach",
      location: "Sydney, Australia",
      imageUrl: "/imgs/head-shot_2.jpg",
    },
    imageUrl: "/imgs/head-shot_2.jpg",
  },
  {
    id: 4,
    title:
      "I have grown so much as a speaker as well and feel so empowered with my path now",
    description:
      "What a powerful transformation I've been through with Lisa! I can't thank Lisa and Bappe Training enough for creating such a beautiful Quest! There are so many incredible speaking tools we can learn from this Quest - from Verbal Highlighting, Care-frontation, Shaping a Story, to Master...",
    readMoreUrl:
      "https://stories.mindvalley.com/product/speak-inspire?otag=top_navigation",
    author: {
      name: "Freeman Fung",
      role: "Marketing Manager, Global Citizen & TEDx Speaker",
      location: "Sydney, Australia",
      imageUrl: "/imgs/head-shot_3.jpg",
    },
    imageUrl: "/imgs/head-shot_3.jpg",
  },
  {
    id: 5,
    title:
      "Thanks to this program I was able to remember appreciating life more and more and to serve from my heart",
    description:
      "Before this program, I was struggling with clients and in the comfort zone to ask for money/receive money from people. I use to spend more than I earned and this was really detrimental especially during last year when I hit rock bottom after a massive success in my coaching business which...",
    readMoreUrl:
      "https://stories.mindvalley.com/product/money-eq?otag=top_navigation",
    author: {
      name: "Kanji Low",
      role: "Business Coach and Entrepreneur",
      location: "Melbourne, Australia",
      imageUrl: "/imgs/head-shot_4.jpg",
    },
    imageUrl: "/imgs/head-shot_5.jpg",
  },
  {
    id: 6,
    title:
      "Overcoming my career blocks was the main reason I signed up for the course but it has helped in other areas of life too",
    description:
      "Bappe Training has changed my life, I am so glad to have discovered these programs and so incredibly overjoyed to live my best life through the programs.",
    readMoreUrl:
      "https://stories.mindvalley.com/product/silva?otag=top_navigation",
    author: {
      name: "Eleanor Meireles",
      role: "CEO",
      location: "Sydney, Australia",
      imageUrl: "/imgs/head-shot_6.jpg",
    },
    imageUrl: "/imgs/head-shot_6.jpg",
  },
];

// Testimonial Card Component
function TestimonialCard({ testimonial, isActive }) {
  return (
    <motion.div
      className={cn(
        "shrink-0 basis-[70%] sm:basis-[65%] md:basis-[60%] lg:basis-[55%] px-2 sm:px-3"
      )}
      initial={{
        scale: 0.85,
        opacity: 0.5,
      }}
      animate={{
        scale: isActive ? 1 : 0.85,
        opacity: isActive ? 1 : 0.5,
      }}
      transition={transition}
    >
      <div className="h-[600px] sm:h-[650px] md:h-[700px] bg-white dark:bg-neutral-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
        {/* Image Section - Fixed Height */}
        {testimonial.imageUrl && (
          <Link
            href={testimonial.readMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block w-full h-[280px] sm:h-[300px] md:h-[320px] bg-gray-100 dark:bg-gray-800 overflow-hidden group shrink-0"
            aria-label={`Read story: ${testimonial.title}`}
          >
            <AspectRatio ratio={3 / 4} className="overflow-hidden h-full">
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url(${testimonial.imageUrl})`,
                }}
              />
            </AspectRatio>
          </Link>
        )}

        {/* Content Section - Fixed with flex-1 */}
        <div className="flex-1 flex flex-col p-4 sm:p-6 min-h-0 overflow-hidden">
          {/* Title */}
          <h3 className="text-lg sm:text-xl md:text-[22px] font-bold tracking-tight leading-tight mb-3 sm:mb-4">
            <Link
              href={testimonial.readMoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 dark:text-gray-100 hover:text-purple-700 dark:hover:text-purple-400 hover:underline transition-colors duration-200 line-clamp-2"
              aria-label={`Read full story: ${testimonial.title}`}
            >
              &quot;{testimonial.title}&quot;
            </Link>
          </h3>

          {/* Description */}
          <p className="text-gray-800 dark:text-gray-200 text-sm sm:text-base tracking-wide leading-relaxed mb-4 flex-1 line-clamp-3 sm:line-clamp-4">
            {testimonial.description}
          </p>

          {/* Read More Link */}
          <div className="mb-4 sm:mb-6">
            <Link
              href={testimonial.readMoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-purple-700 dark:text-purple-400 hover:underline transition-colors duration-200 inline-flex items-center gap-1"
              aria-label={`Read more about: ${testimonial.title}`}
            >
              Read more
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Author Info */}
          <div className="flex items-start gap-3 sm:gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            {testimonial.author.imageUrl && (
              <div className="relative shrink-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg overflow-hidden hidden sm:block">
                <Image
                  src={testimonial.author.imageUrl}
                  alt={testimonial.author.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm sm:text-base font-medium text-gray-900 dark:text-gray-100 truncate">
                {testimonial.author.name}
              </p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
                {testimonial.author.role}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 truncate mt-0.5">
                {testimonial.author.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Dot Button Component
function DotButton({ selected = false, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      layout
      initial={false}
      className="flex cursor-pointer select-none items-center justify-center rounded-full border-none bg-purple-700 text-white transition-colors duration-200 hover:bg-purple-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
      animate={{
        width: selected ? 20 : 12,
        height: selected ? 20 : 12,
      }}
      transition={transition}
      aria-label="Go to slide"
    />
  );
}

// Main Testimonial Carousel Component
function TestimonialCarousel({ testimonials, options = { loop: true } }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    ...options,
    align: "center",
    breakpoints: {
      "(min-width: 640px)": { align: "center", slidesToScroll: 1 },
      "(min-width: 768px)": { align: "center", slidesToScroll: 1 },
      "(min-width: 1024px)": { align: "center", slidesToScroll: 1 },
    },
  });

  const {
    selectedIndex,
    scrollSnaps,
    prevDisabled,
    nextDisabled,
    onDotClick,
    onPrev,
    onNext,
  } = useEmblaControls(emblaApi);

  return (
    <div className="w-full space-y-6 sm:space-y-8">
      {/* Carousel Container */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y touch-pinch-zoom">
          {testimonials.map((testimonial, index) => {
            // Use selectedIndex directly - Embla handles loop mode correctly
            const isActive = index === selectedIndex;
            return (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                isActive={isActive}
              />
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4 px-2">
        {/* Previous Button */}
        <Button
          size="icon"
          variant="outline"
          onClick={onPrev}
          disabled={prevDisabled}
          className="rounded-full transition-all duration-200 hover:bg-purple-50 dark:hover:bg-purple-950 hover:border-purple-300 dark:hover:border-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        {/* Dot Indicators */}
        <div className="flex flex-wrap justify-center items-center gap-3 flex-1">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              selected={index === selectedIndex}
              onClick={() => onDotClick(index)}
            />
          ))}
        </div>

        {/* Next Button */}
        <Button
          size="icon"
          variant="outline"
          onClick={onNext}
          disabled={nextDisabled}
          className="rounded-full transition-all duration-200 hover:bg-purple-50 dark:hover:bg-purple-950 hover:border-purple-300 dark:hover:border-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}

// Main Export Component
export default function StoriesCarousel() {
  return (
    <section className="min-h-fit mt-16 sm:mt-20 md:mt-24 lg:mt-32 py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-4 sm:mb-6 text-gray-900 dark:text-gray-100">
            Stories from Australia
          </h2>
        </div>

        {/* Carousel */}
        <div className="mb-8 sm:mb-10">
          <TestimonialCarousel testimonials={testimonials} />
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link
            href="https://stories.mindvalley.com/?otag=top_navigation"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-12 px-6 py-3 rounded-full font-medium text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/30 hover:bg-purple-100 dark:hover:bg-purple-950/50 border border-purple-200 dark:border-purple-800 transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            aria-label="Browse 20,000+ stories - Opens in new tab"
          >
            Browse 20,000+ stories
          </Link>
        </div>
      </div>
    </section>
  );
}
