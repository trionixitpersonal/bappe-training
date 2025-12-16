"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

export function CardsCarousel({ noBottomPadding = false }) {
  const [programs, setPrograms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`${base_url}/public/read/programs`);

        if (!response.ok) {
          throw new Error("Failed to fetch programs");
        }

        const data = await response.json();
        setPrograms(data);
      } catch (err) {
        console.error("Error fetching programs:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrograms();
  }, []);

  // Transform programs data to card format
  const cards = programs.map((program, index) => (
    <Card
      key={program.id}
      card={{
        id: program.id,
        slug: program.slug,
        category: "Program",
        title: program.title,
        src: program.thumbnail_url,
        alt: program.alt_text,
        content: <ProgramContent program={program} />,
      }}
      index={index}
    />
  ));

  if (error) {
    return (
      <div className="w-full h-full py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-red-500">Error loading programs: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      {isLoading ? (
        <div className="w-full py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex gap-4 overflow-hidden">
              {[...Array(5)].map((_, index) => (
                <div
                  key={index}
                  className="h-80 w-56 md:h-[40rem] md:w-96 rounded-3xl bg-gray-200 animate-pulse shrink-0"
                />
              ))}
            </div>
          </div>
        </div>
      ) : programs.length > 0 ? (
        <Carousel items={cards} noBottomPadding={noBottomPadding} />
      ) : (
        <div className="w-full py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-muted-foreground">
              No programs available at the moment.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

const ProgramContent = ({ program }) => {
  return (
    <div className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl">
      {/* Program Image */}
      <div className="relative w-full aspect-video mb-6 rounded-2xl overflow-hidden">
        <Image
          src={program.thumbnail_url}
          alt={program.alt_text || program.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          className="object-cover"
        />
      </div>

      {/* Program Details */}
      <div className="space-y-4">
        <h3 className="text-2xl md:text-3xl font-bold text-neutral-800 dark:text-neutral-200">
          {program.title}
        </h3>

        {program.description && (
          <div
            className="text-neutral-600 dark:text-neutral-400 text-base md:text-lg prose prose-sm dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: program.description }}
          />
        )}

        {/* CTA Button */}
        <div className="pt-4">
          <Link
            href={`/programs/${program.slug}`}
            className="inline-block px-8 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full font-semibold hover:opacity-90 transition-opacity duration-200"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
};
