import React from "react";
import ProgressView from "../ProgressView.jsx";

export default function ProgressTracker({ user, ideas, progress, bookmarks, onOpenIdea }) {
  return (
    <div className="max-w-4xl mx-auto py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Progress Dashboard</h1>
        <p className="text-gray-600">Track your journey across the different business ideas you are exploring.</p>
      </div>
      <ProgressView 
        ideas={ideas}
        progress={progress}
        bookmarks={bookmarks}
        onOpenIdea={onOpenIdea}
      />
    </div>
  );
}
