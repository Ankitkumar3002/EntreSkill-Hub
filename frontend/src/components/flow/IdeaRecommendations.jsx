import React from "react";
import Discover from "../Discover.jsx";

export default function IdeaRecommendations({ user, ideas, skillTags, profile, bookmarks, onToggleBookmark, onSelectIdea }) {
  return (
    <div className="max-w-4xl mx-auto py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Recommended Business Ideas</h1>
        <p className="text-gray-600">Based on your skills, here are some business ideas you might be interested in. Select an idea to view its roadmap.</p>
      </div>
      <Discover
        ideas={ideas}
        skillTags={skillTags}
        profile={profile}
        bookmarks={bookmarks}
        onToggleBookmark={onToggleBookmark}
        onOpenIdea={onSelectIdea}
      />
    </div>
  );
}
