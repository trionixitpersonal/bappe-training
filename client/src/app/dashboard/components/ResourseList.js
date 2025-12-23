"use client";

import { HoverEffect } from "@/components/ui/card-hover-effect";
import { FileText, Video, Link as LinkIcon, Image as ImageIcon, Music, File } from "lucide-react";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

// Map resource types to icons
const getResourceIcon = (resourceType) => {
  const iconClass = "w-4 h-4";
  switch (resourceType?.toLowerCase()) {
    case "pdf":
      return <FileText className={iconClass} />;
    case "video":
      return <Video className={iconClass} />;
    case "link":
      return <LinkIcon className={iconClass} />;
    case "image":
      return <ImageIcon className={iconClass} />;
    case "audio":
      return <Music className={iconClass} />;
    case "document":
      return <File className={iconClass} />;
    default:
      return <FileText className={iconClass} />;
  }
};

// Format resource link
const formatResourceLink = (link, resourceType) => {
  if (!link) return "#";
  
  // If it's a relative path, prepend base_url
  if (link.startsWith("/")) {
    return `${base_url}${link}`;
  }
  
  // If it's already a full URL, return as is
  if (link.startsWith("http://") || link.startsWith("https://")) {
    return link;
  }
  
  return link;
};

export function ResourseList({ resources = [] }) {
  if (!resources || resources.length === 0) {
    return (
      <div className="bg-card rounded-lg p-6 lg:p-8 shadow-sm border border-border text-center">
        <p className="text-muted-foreground">No resources available yet.</p>
      </div>
    );
  }

  // Sort resources by display_order
  const sortedResources = [...resources].sort(
    (a, b) => (a.display_order || 0) - (b.display_order || 0)
  );

  // Transform resources to HoverEffect format
  const items = sortedResources.map((resource) => ({
    id: resource.id,
    title: resource.title,
    description: resource.description || `Download ${resource.resource_type} resource`,
    link: formatResourceLink(resource.link, resource.resource_type),
    icon: getResourceIcon(resource.resource_type),
    resourceType: resource.resource_type,
  }));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8">
      <HoverEffect items={items} />
    </div>
  );
}
