"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Presentation,
  Video,
  X,
} from "lucide-react";
import type { LearningDisplayMode, LearningResource } from "../../types";
import YouTubeEmbed from "./YouTubeEmbed";

export function isPublicResource(resource?: LearningResource | null): resource is LearningResource {
  if (!resource || !resource.title) return false;
  if (resource.isPrivate === true || resource.published === false) return false;
  return true;
}

export function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export function isValidGoogleSlidesEmbedUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || parsed.hostname !== "docs.google.com") {
      return false;
    }
    if (!parsed.pathname.startsWith("/presentation/")) {
      return false;
    }
    return (
      parsed.pathname.includes("/embed") ||
      parsed.pathname.includes("/pubembed") ||
      (parsed.pathname.includes("/pub") && parsed.searchParams.get("embed") === "true")
    );
  } catch {
    return false;
  }
}

export function resolveResourceDisplayMode(resource: LearningResource): LearningDisplayMode {
  const url = resource.url?.trim() || "";
  const lowerUrl = url.toLowerCase();

  if (resource.displayMode === "google-slides") {
    return isValidGoogleSlidesEmbedUrl(url) ? "google-slides" : "external";
  }

  if (resource.displayMode) {
    return resource.displayMode;
  }

  if (resource.type === "code") return "code";
  if (resource.type === "image") return "image";
  if (resource.type === "video") {
    return extractYouTubeId(url) ? "youtube" : "video";
  }

  if (lowerUrl.endsWith(".pdf") || lowerUrl.includes(".pdf?")) {
    return "pdf";
  }

  if (isValidGoogleSlidesEmbedUrl(url)) {
    return "google-slides";
  }

  if (extractYouTubeId(url)) {
    return "youtube";
  }

  if (/\.(png|jpe?g|gif|webp|avif|svg)(\?.*)?$/i.test(lowerUrl)) {
    return "image";
  }

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(lowerUrl)) {
    return "video";
  }

  return "external";
}

export function canEmbedResource(resource: LearningResource): boolean {
  if (!resource.url) return false;
  const mode = resolveResourceDisplayMode(resource);
  if (mode === "google-slides") {
    return isValidGoogleSlidesEmbedUrl(resource.url);
  }
  return mode === "pdf" || mode === "image" || mode === "video" || mode === "youtube";
}

interface DocumentViewerProps {
  resource: LearningResource | null;
  onClose: () => void;
}

const DocumentViewer: React.FC<DocumentViewerProps> = ({ resource, onClose }) => {
  useEffect(() => {
    if (!resource) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [resource, onClose]);

  if (!resource || typeof document === "undefined") {
    return null;
  }

  const mode = resolveResourceDisplayMode(resource);
  const url = resource.url?.trim();
  const youtubeId = url ? extractYouTubeId(url) : null;

  const getHeaderIcon = () => {
    switch (mode) {
      case "google-slides":
        return <Presentation size={18} className="text-blue-500 flex-shrink-0" />;
      case "image":
        return <ImageIcon size={18} className="text-blue-500 flex-shrink-0" />;
      case "video":
      case "youtube":
        return <Video size={18} className="text-blue-500 flex-shrink-0" />;
      default:
        return <FileText size={18} className="text-blue-500 flex-shrink-0" />;
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="document-viewer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] bg-white rounded-xl shadow-2xl border border-gray-300 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2.5 min-w-0">
            {getHeaderIcon()}
            <div className="min-w-0">
              <h2
                id="document-viewer-title"
                className="text-base sm:text-lg font-bold text-gray-900 truncate"
              >
                {resource.title}
              </h2>
              {resource.description && (
                <p className="text-xs sm:text-sm text-gray-600 truncate">
                  {resource.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {url && resource.downloadable && (
              <a
                href={url}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Download size={15} />
                <span className="hidden sm:inline">Download</span>
              </a>
            )}
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <ExternalLink size={15} />
                <span className="hidden sm:inline">Open in new tab</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resource viewer"
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="p-3 sm:p-5 overflow-y-auto flex-1 bg-white">
          {mode === "pdf" && url && (
            <div className="space-y-3">
              <div className="w-full h-[65vh] sm:h-[72vh] rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                <iframe
                  src={url}
                  title={resource.title}
                  className="w-full h-full border-0"
                />
              </div>
              <p className="text-xs sm:text-sm text-gray-600 text-center">
                If the PDF preview does not load on your device,{" "}
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-medium hover:underline"
                >
                  open the PDF directly
                </a>
                .
              </p>
            </div>
          )}

          {mode === "google-slides" && url && isValidGoogleSlidesEmbedUrl(url) && (
            <div className="w-full aspect-video rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
              <iframe
                src={url}
                title={resource.title}
                allowFullScreen
                loading="lazy"
                className="w-full h-full border-0"
              />
            </div>
          )}

          {mode === "image" && url && (
            <div className="flex flex-col items-center justify-center">
              <img
                src={url}
                alt={resource.description || resource.title}
                className="max-w-full max-h-[72vh] rounded-lg object-contain border border-gray-200 shadow-sm"
              />
            </div>
          )}

          {mode === "youtube" && youtubeId && (
            <YouTubeEmbed
              videoId={youtubeId}
              title={resource.title}
              description={resource.description}
            />
          )}

          {mode === "video" && url && !youtubeId && (
            <div className="w-full max-w-4xl mx-auto">
              <video
                controls
                preload="metadata"
                poster={resource.previewUrl}
                className="w-full max-h-[72vh] rounded-lg bg-black border border-gray-200"
              >
                <source src={url} />
                Your browser does not support embedded video playback.
              </video>
            </div>
          )}

          {(mode === "external" || mode === "code" || !url) && (
            <div className="py-10 text-center space-y-4">
              <p className="text-gray-700 max-w-lg mx-auto">
                {resource.description || "This resource opens externally."}
              </p>
              {url && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
                >
                  <ExternalLink size={16} />
                  Open resource
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default DocumentViewer;
