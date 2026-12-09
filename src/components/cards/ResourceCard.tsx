"use client";

import React from "react";
import {
  Award,
  ClipboardList,
  Code2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FlaskConical,
  Image as ImageIcon,
  Play,
  Presentation,
  Video,
} from "lucide-react";
import type { LearningResource, LearningResourceType } from "../../types";
import {
  canEmbedResource,
  extractYouTubeId,
  isPublicResource,
  resolveResourceDisplayMode,
} from "../ui/DocumentViewer";

const RESOURCE_TYPE_LABELS: Record<LearningResourceType, string> = {
  slides: "Slides",
  report: "Report",
  assignment: "Assignment",
  lab: "Lab Work",
  presentation: "Presentation",
  code: "Source Code",
  certificate: "Certificate",
  image: "Image",
  video: "Video",
  "packet-tracer": "Packet Tracer",
  external: "External Link",
};

function getResourceTypeIcon(type: LearningResourceType, size = 13) {
  const className = "text-blue-500 flex-shrink-0";
  switch (type) {
    case "slides":
    case "presentation":
      return <Presentation size={size} className={className} />;
    case "report":
      return <FileText size={size} className={className} />;
    case "assignment":
      return <ClipboardList size={size} className={className} />;
    case "lab":
      return <FlaskConical size={size} className={className} />;
    case "code":
    case "packet-tracer":
      return <Code2 size={size} className={className} />;
    case "certificate":
      return <Award size={size} className={className} />;
    case "image":
      return <ImageIcon size={size} className={className} />;
    case "video":
      return <Video size={size} className={className} />;
    case "external":
    default:
      return <ExternalLink size={size} className={className} />;
  }
}

interface ResourceCardProps {
  resource: LearningResource;
  onView?: (resource: LearningResource) => void;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource, onView }) => {
  if (!isPublicResource(resource)) {
    return null;
  }

  const url = resource.url?.trim();
  const mode = resolveResourceDisplayMode(resource);
  const embeddable = canEmbedResource(resource);
  const youtubeId = url && mode === "youtube" ? extractYouTubeId(url) : null;
  const previewSrc =
    resource.previewUrl?.trim() ||
    (mode === "image" && url ? url : undefined) ||
    (youtubeId ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg` : undefined);
  const typeLabel = RESOURCE_TYPE_LABELS[resource.type] || resource.type;
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col h-full">
      {previewSrc && (
        onView && embeddable ? (
          <button
            type="button"
            onClick={() => onView(resource)}
            className="relative aspect-[16/9] w-full bg-gray-100 border-b border-gray-200 overflow-hidden cursor-pointer group"
            aria-label={`Preview ${resource.title}`}
          >
            <img
              src={previewSrc}
              alt={`${resource.title} preview`}
              className="w-full h-full object-cover transition-transform group-hover:scale-[1.02]"
              loading="lazy"
            />
            {youtubeId && (
              <span className="absolute inset-0 grid place-items-center bg-black/10 group-hover:bg-black/20 transition-colors">
                <span className="rounded-xl bg-red-600 text-white p-2.5 shadow-lg">
                  <Play size={22} fill="currentColor" />
                </span>
              </span>
            )}
          </button>
        ) : (
          <div className="relative aspect-[16/9] w-full bg-gray-100 border-b border-gray-200 overflow-hidden">
            <img
              src={previewSrc}
              alt={`${resource.title} preview`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        )
      )}

      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
            {getResourceTypeIcon(resource.type)}
            {typeLabel}
          </span>
        </div>
        <div className="mb-4">
          <h4 className="text-base font-semibold text-gray-900 leading-snug break-words">
            {resource.title}
          </h4>
        </div>

        {url && (
          <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center gap-2 mt-auto">
            {embeddable && onView ? (
              <button
                type="button"
                onClick={() => onView(resource)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors shadow-sm cursor-pointer"
              >
                <Eye size={15} />
                <span>View</span>
              </button>
            ) : (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors shadow-sm"
              >
                {mode === "code" ? <Code2 size={15} /> : <ExternalLink size={15} />}
                <span>{mode === "code" ? "View Code" : "Open resource"}</span>
              </a>
            )}

            {embeddable && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                aria-label={`Open ${resource.title} in a new tab`}
              >
                <ExternalLink size={15} />
                <span>Open</span>
              </a>
            )}

            {resource.downloadable && (
              <a
                href={url}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <Download size={15} />
                <span>Download</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResourceCard;
