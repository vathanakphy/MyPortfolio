"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
} from "lucide-react";
import type { LearningCourse, LearningResource } from "../../types";
import CaptionedSlideshow from "../ui/CaptionedSlideshow";
import { TechBadgeList } from "../ui/TechBadge";
import { isPublicResource } from "../ui/DocumentViewer";
import ResourceCard from "./ResourceCard";

interface LearningCardProps {
  course: LearningCourse;
  yearLabel: string;
  termLabel: string;
  onViewResource: (resource: LearningResource) => void;
  defaultExpanded?: boolean;
}

const LearningCard: React.FC<LearningCardProps> = ({
  course,
  yearLabel,
  termLabel,
  onViewResource,
  defaultExpanded = false,
}) => {
  const visibleResources = (course.resources ?? []).filter(isPublicResource);
  const skills = course.skills ?? [];
  const technologies = course.technologies ?? [];
  const assignments = course.assignments ?? [];
  const projects = course.projects ?? [];
  const memories = course.memories ?? [];

  const hasDetailSections =
    assignments.length > 0 ||
    projects.length > 0 ||
    memories.length > 0 ||
    visibleResources.length > 0;

  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <article className="bg-white rounded-xl shadow-md border border-gray-300 p-5 sm:p-6 transition-all duration-300 hover:shadow-lg flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="p-2.5 rounded-lg bg-blue-50 text-blue-500 border border-blue-100 flex-shrink-0">
            {course.isInternship ? <Briefcase size={20} /> : <BookOpen size={20} />}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                {yearLabel} · {termLabel}
              </span>
              {course.code && (
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  {course.code}
                </span>
              )}
              {course.isInternship && (
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-500 text-white">
                  Internship
                </span>
              )}
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-black leading-snug break-words">
              {course.name}
            </h4>
          </div>
        </div>

        {visibleResources.length > 0 && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 flex-shrink-0">
            <Layers size={13} />
            <span>
              {visibleResources.length} {visibleResources.length === 1 ? "resource" : "resources"}
            </span>
          </span>
        )}
      </div>

      {course.description && (
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed mt-3 break-words">
          {course.description}
        </p>
      )}

      {skills.length > 0 && (
        <div className="mt-4">
          <h5 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
            Skills Learned
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800 border border-gray-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {technologies.length > 0 && (
        <div className="mt-4">
          <h5 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
            Technologies &amp; Tools
          </h5>
          <TechBadgeList techs={technologies} size="sm" />
        </div>
      )}

      {hasDetailSections && (
        <div className="mt-4 pt-3 border-t border-gray-200">
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer py-1"
          >
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            <span>
              {isExpanded ? "Hide Course Details & Resources" : "View Course Details & Resources"}
            </span>
          </button>

          {isExpanded && (
            <div className="mt-4 space-y-6">
              {assignments.length > 0 && (
                <div>
                  <h5 className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-2.5">
                    <ClipboardList size={16} className="text-blue-500" />
                    <span>Related Assignments</span>
                  </h5>
                  <ul className="space-y-2.5">
                    {assignments.map((assignment, idx) => {
                      if (typeof assignment === "string") {
                        return (
                          <li
                            key={`${assignment}-${idx}`}
                            className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-sm text-gray-800"
                          >
                            {assignment}
                          </li>
                        );
                      }

                      const assignmentResources = (assignment.resources ?? []).filter(isPublicResource);
                      return (
                        <li
                          key={`${assignment.title}-${idx}`}
                          className="p-3 rounded-lg bg-gray-50 border border-gray-200 space-y-2"
                        >
                          <p className="text-sm font-semibold text-gray-900">{assignment.title}</p>
                          {assignment.description && (
                            <p className="text-sm text-gray-700">{assignment.description}</p>
                          )}
                          {assignmentResources.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                              {assignmentResources.map((res, rIdx) => (
                                <ResourceCard
                                  key={res.id || `${res.title}-${rIdx}`}
                                  resource={res}
                                  onView={onViewResource}
                                />
                              ))}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {projects.length > 0 && (
                <div>
                  <h5 className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-2.5">
                    <FolderGit2 size={16} className="text-blue-500" />
                    <span>Related Projects</span>
                  </h5>
                  <ul className="space-y-2.5">
                    {projects.map((project, idx) => {
                      if (typeof project === "string") {
                        return (
                          <li
                            key={`${project}-${idx}`}
                            className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-sm text-gray-800"
                          >
                            {project}
                          </li>
                        );
                      }

                      return (
                        <li
                          key={`${project.title}-${idx}`}
                          className="p-3 rounded-lg bg-gray-50 border border-gray-200"
                        >
                          <p className="text-sm font-semibold text-gray-900">{project.title}</p>
                          {project.description && (
                            <p className="text-sm text-gray-700 mt-1">{project.description}</p>
                          )}
                          {(project.url || project.codeUrl) && (
                            <div className="flex flex-wrap gap-3 mt-2">
                              {project.url && (
                                <a
                                  href={project.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline"
                                >
                                  <ExternalLink size={13} />
                                  <span>Open Project</span>
                                </a>
                              )}
                              {project.codeUrl && (
                                <a
                                  href={project.codeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-medium text-gray-700 hover:underline"
                                >
                                  <Code2 size={13} />
                                  <span>Source Code</span>
                                </a>
                              )}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {memories.length > 0 && (
                <div>
                  <h5 className="text-sm font-bold text-gray-900 mb-2.5">Course Memories</h5>
                  <CaptionedSlideshow slides={memories} />
                </div>
              )}

              {visibleResources.length > 0 && (
                <div>
                  <h5 className="text-sm font-bold text-gray-900 mb-2.5">Resources</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {visibleResources.map((resource, idx) => (
                      <ResourceCard
                        key={resource.id || `${resource.title}-${idx}`}
                        resource={resource}
                        onView={onViewResource}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export default LearningCard;
