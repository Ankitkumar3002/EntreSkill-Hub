import React from "react";
import { ChevronLeft } from "lucide-react";
import { C, checklistItems } from "../theme.js";

import IdeaDetailHeader from "./idea/IdeaDetailHeader.jsx";
import IdeaRoadmap from "./idea/IdeaRoadmap.jsx";
import IdeaCostEstimation from "./idea/IdeaCostEstimation.jsx";
import IdeaResources from "./idea/IdeaResources.jsx";
import MentorCTA from "./idea/MentorCTA.jsx";

export default function IdeaDetail({ idea, progress, onToggleStep, onBack, bookmarked, onToggleBookmark, onGoMentors }) {
  const items = checklistItems(idea);
  const done = items.filter((i) => progress?.[i.key]).length;
  const pct = Math.round((done / items.length) * 100);

  return (
    <div>
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm font-semibold mb-5" style={{ color: C.teal }}>
        <ChevronLeft size={16} /> Back to Discover
      </button>

      <IdeaDetailHeader 
        idea={idea} 
        done={done} 
        totalItems={items.length} 
        pct={pct} 
        bookmarked={bookmarked} 
        onToggleBookmark={onToggleBookmark} 
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <IdeaRoadmap 
            ideaId={idea.id} 
            items={items} 
            progress={progress} 
            onToggleStep={onToggleStep} 
          />
          <IdeaCostEstimation costItems={idea.roadmap.costItems} />
        </div>

        <div className="space-y-6">
          <IdeaResources resources={idea.resources} items={items} />
          <MentorCTA onGoMentors={onGoMentors} />
        </div>
      </div>
    </div>
  );
}
