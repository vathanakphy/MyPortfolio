import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import learningArchiveJson from "../../src/data/learningArchive.json";
import LearningArchiveSection from "../../src/components/sections/LearningArchiveSection";
import type { LearningArchiveData } from "../../src/types";
import { createPageMetadata } from "../seo";

const learningArchiveData = learningArchiveJson as LearningArchiveData;

export const metadata = createPageMetadata({
  title: "Learning Archive",
  description:
    "Phy Vathanak's Computer Science courses, assignments, reports, presentations, internships, and academic memories.",
  path: "/learning",
  keywords: [
    "Phy Vathanak learning archive",
    "CADT Computer Science courses",
    "software engineering coursework",
    "academic reports and presentations",
    "computer science internship Cambodia",
  ],
});

export default function LearningPage() {
  return (
    <section className="relative bg-white min-h-screen">
      <Link
        href="/"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-3 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-full shadow-lg border border-gray-200 transition-all hover:shadow-xl hover:-translate-y-0.5 cursor-pointer group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span className="hidden sm:inline">Back to Home</span>
        <Home size={18} className="sm:hidden" />
      </Link>
      {/* <LearningArchiveSection archive={learningArchiveData} />
       */}
      <div>
        In Construction
      </div>
    </section>
  );
}
