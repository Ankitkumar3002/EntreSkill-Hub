import React from "react";
import { PlayCircle, FileText, CheckSquare, ExternalLink } from "lucide-react";
import { C } from "../../theme.js";

const RESOURCES = [
  {
    type: "video",
    icon: PlayCircle,
    title: "How to Validate Your Business Idea",
    source: "YouTube",
    duration: "12 mins",
    link: "https://www.youtube.com/results?search_query=how+to+validate+your+business+idea",
  },
  {
    type: "article",
    icon: FileText,
    title: "The Ultimate Guide to Business Registration",
    source: "Medium",
    duration: "8 min read",
    link: "https://medium.com/search?q=business+registration",
  },
  {
    type: "checklist",
    icon: CheckSquare,
    title: "Pre-Launch Marketing Checklist",
    source: "EntreSkill-Hub",
    duration: "10 items",
    link: "/flow/roadmap",
  },
  {
    type: "video",
    icon: PlayCircle,
    title: "Pricing Strategies for Freelancers",
    source: "YouTube",
    duration: "15 mins",
    link: "https://www.youtube.com/results?search_query=pricing+strategies+for+freelancers",
  },
  {
    type: "article",
    icon: FileText,
    title: "Understanding Basic Accounting",
    source: "Investopedia",
    duration: "10 min read",
    link: "https://www.investopedia.com/terms/a/accounting.asp",
  },
];

export default function TrainingContent({ user, mentorResources = [] }) {
  const allResources = [...RESOURCES, ...mentorResources.map(r => ({
    ...r,
    icon: r.type === "video" ? PlayCircle : FileText,
    duration: r.mentorName ? `By ${r.mentorName}` : "Mentor Upload",
    link: r.url
  }))];

  return (
    <div className="max-w-4xl mx-auto py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Training Content</h1>
        <p className="text-gray-600">Access videos, articles, and checklists to help you build the foundation for your business.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allResources.map((resource, i) => {
          const Icon = resource.icon || FileText;
          return (
            <div key={i} className="rounded-lg p-5 flex flex-col h-full" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: C.mustardSoft }}>
                  <Icon size={20} style={{ color: C.mustardDeep }} />
                </div>
                <span className="text-xs font-semibold px-2 py-1 rounded" style={{ background: C.tealSoft, color: C.tealDeep }}>
                  {resource.type.toUpperCase()}
                </span>
              </div>
              <h3 className="font-bold mb-2 flex-1" style={{ color: C.ink }}>{resource.title}</h3>
              <div className="flex items-center justify-between text-sm mt-4">
                <div style={{ color: C.inkSoft }}>
                  <span className="font-medium">{resource.source}</span> • {resource.duration}
                </div>
                <a href={resource.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline font-semibold" style={{ color: C.teal }}>
                  View <ExternalLink size={14} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
