import React from "react";
import IdeaDetail from "../IdeaDetail.jsx";
import { C } from "../../theme.js";

export default function RoadmapView({ idea, user, progress, onToggleStep, onBack, bookmarked, onToggleBookmark, onGoMentors }) {
  if (!idea) {
    return (
      <div className="max-w-4xl mx-auto py-12 mt-6 p-8 text-center bg-white rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold mb-4" style={{ color: C.ink }}>No Idea Selected</h2>
        <p className="text-gray-600 mb-6">Please select a business idea from the Recommendations page to view its roadmap.</p>
        <button onClick={onBack} className="px-6 py-2 rounded text-sm font-semibold transition hover:opacity-90" style={{ background: C.teal, color: C.white }}>
          Go to Recommendations
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-4">
      <IdeaDetail 
        idea={idea} 
        onBack={onBack} 
        user={user}
        progress={progress}
        onToggleStep={onToggleStep}
        bookmarked={bookmarked}
        onToggleBookmark={onToggleBookmark}
        onGoMentors={onGoMentors}
      />
    </div>
  );
}
