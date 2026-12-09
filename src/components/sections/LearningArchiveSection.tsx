"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  Camera,
  Clock,
} from "lucide-react";
import type {
  LearningArchiveData,
  LearningResource,
} from "../../types";
import AnimatedWrapper from "../utility/AnimatedWrapper";
import CaptionedSlideshow from "../ui/CaptionedSlideshow";
import DocumentViewer from "../ui/DocumentViewer";
import LearningCard from "../cards/LearningCard";

interface LearningArchiveSectionProps {
  archive: LearningArchiveData;
}

const LearningArchiveSection: React.FC<LearningArchiveSectionProps> = ({ archive }) => {
  const [selectedMemoryCategory, setSelectedMemoryCategory] = useState<string>("all");
  const [activeResource, setActiveResource] = useState<LearningResource | null>(null);

  const years = useMemo(
    () =>
      [...(archive.years ?? [])]
        .reverse()
        .map((year) => ({
          ...year,
          terms: year.terms.filter((term) => term.courses.length > 0),
        }))
        .filter((year) => year.terms.length > 0),
    [archive.years]
  );
  const memories = useMemo(() => archive.memories ?? [], [archive.memories]);

  const memoryCategories = useMemo(() => {
    const categories = new Set<string>();
    memories.forEach((group) => {
      if (group.category) categories.add(group.category);
    });
    return Array.from(categories);
  }, [memories]);

  const filteredMemories = useMemo(() => {
    if (selectedMemoryCategory === "all") return memories;
    return memories.filter((group) => group.category === selectedMemoryCategory);
  }, [memories, selectedMemoryCategory]);

  return (
    <div className="bg-white min-h-screen py-4 md:py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-10">
        {/* 1. Academic Timeline */}
        <section id="academic-timeline" aria-labelledby="academic-timeline-heading">
          <AnimatedWrapper>
            <div className="text-center mb-6">
              <h1
                id="academic-timeline-heading"
                className="text-3xl sm:text-4xl font-bold text-black"
              >
                Academic Timeline
              </h1>
              <p className="text-gray-600 mt-2">
                Courses, materials, and coursework organized by academic year and term.
              </p>
            </div>
          </AnimatedWrapper>

          <div className="max-w-5xl mx-auto space-y-10">
            {years.map((year) => (
              <div key={year.id} className="space-y-4">
                <div className="border-b border-gray-200 pb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-blue-500">
                      {year.title} — {year.subtitle}
                    </h2>
                    {year.description && (
                      <p className="text-gray-700 mt-1">{year.description}</p>
                    )}
                  </div>
                  {(year.period || year.duration) && (
                    <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-gray-600">
                      {year.period && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={14} className="text-blue-500" />
                          <span>{year.period}</span>
                        </span>
                      )}
                      {year.duration && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200 text-xs">
                          <Clock size={13} />
                          <span>{year.duration}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="relative pl-6 sm:pl-10 border-l-2 border-gray-300 space-y-6">
                  {year.terms.map((term) => (
                    <div key={term.id} className="relative">
                      <div
                        className="absolute -left-[1.95rem] sm:-left-[2.95rem] top-1 h-4 w-4 rounded-full bg-blue-500 border-4 border-white shadow"
                        aria-hidden="true"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-bold text-gray-900">{term.name}</h3>
                          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                            {term.courses.length}{" "}
                            {term.courses.length === 1 ? "course" : "courses"}
                          </span>
                          {term.duration && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                              <Clock size={12} />
                              <span>{term.duration}</span>
                            </span>
                          )}
                        </div>
                        {term.period && (
                          <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                            <Calendar size={14} />
                            <span>{term.period}</span>
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {term.courses.map((course) => (
                          <LearningCard
                            key={course.id}
                            course={course}
                            yearLabel={year.title}
                            termLabel={term.name}
                            onViewResource={setActiveResource}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Memory Gallery */}
        <section id="memories" aria-labelledby="memory-gallery-heading">
          <AnimatedWrapper>
            <div className="text-center mb-6">
              <Camera className="mx-auto text-blue-500 h-12 w-12" />
              <h2
                id="memory-gallery-heading"
                className="text-2xl sm:text-3xl font-bold text-black mt-3"
              >
                Memory Gallery
              </h2>
              <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
                Moments from classes, teamwork, presentations, campus life, academic showcases, and internships.
              </p>
            </div>
          </AnimatedWrapper>

          {memories.length === 0 ? (
            <div className="max-w-4xl mx-auto bg-white rounded-xl border border-gray-300 shadow-sm p-6 sm:p-8 text-center">
              <p className="text-gray-700">
                No memory collections have been added to{" "}
                <code className="px-1.5 py-0.5 bg-gray-100 rounded text-sm text-gray-800">
                  src/data/learningArchive.json
                </code>{" "}
                yet.
              </p>
            </div>
          ) : (
            <div className="max-w-5xl mx-auto space-y-8">
              {memoryCategories.length > 1 && (
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedMemoryCategory("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                      selectedMemoryCategory === "all"
                        ? "bg-blue-500 text-white shadow-sm"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200"
                    }`}
                  >
                    All Memories
                  </button>
                  {memoryCategories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedMemoryCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                        selectedMemoryCategory === category
                          ? "bg-blue-500 text-white shadow-sm"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredMemories.map((group) => (
                  <div
                    key={group.id}
                    className="bg-white rounded-xl shadow-md border border-gray-300 p-5 sm:p-6 flex flex-col gap-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="inline-block text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100 mb-1.5">
                          {group.category}
                        </span>
                        <h3 className="text-xl font-bold text-black">{group.title}</h3>
                      </div>
                      {group.year && (
                        <span className="text-xs font-medium text-gray-500">
                          Year {group.year}
                          {group.term ? ` · Term ${group.term}` : ""}
                        </span>
                      )}
                    </div>

                    {group.description && (
                      <p className="text-sm text-gray-700 leading-relaxed">{group.description}</p>
                    )}

                    {group.slides.length > 0 && <CaptionedSlideshow slides={group.slides} />}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      <DocumentViewer
        resource={activeResource}
        onClose={() => setActiveResource(null)}
      />
    </div>
  );
};

export default LearningArchiveSection;
