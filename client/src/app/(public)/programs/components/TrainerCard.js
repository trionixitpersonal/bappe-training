"use client";

import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function TrainerCard({
  name,
  bio,
  href,
  thumbnail_url,
  alt_text,
  priority,
}) {
  return (
    <div className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-200 overflow-hidden rounded-xl max-w-[290px] w-full">
      <Link href={href} className="block group">
        {/* Image Container */}
        <AspectRatio ratio={1}>
          <div className="relative w-full h-full overflow-hidden bg-gray-100">
            <Image
              src={thumbnail_url}
              alt={alt_text || name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 290px"
              className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
              priority={priority}
            />
          </div>
        </AspectRatio>

        {/* Content Section */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 leading-tight">
            {name}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">{bio}</p>
        </div>
      </Link>
    </div>
  );
}
