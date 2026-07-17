import React from "react";
import Onboarding from "../Onboarding.jsx";

export default function SkillsSelection({ user, profile, skillTags, onSave }) {
  return (
    <div className="max-w-3xl mx-auto py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Welcome, {user.displayName}!</h1>
        <p className="text-gray-600">Let's start by understanding your existing skills. This will help us recommend the best business ideas for you.</p>
      </div>
      <Onboarding profile={profile} skillTags={skillTags} onSave={onSave} />
    </div>
  );
}
