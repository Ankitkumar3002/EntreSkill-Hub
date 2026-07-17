import React from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { C, F, IDEA_ICONS, SKILL_ICONS } from "../theme.js";
import { Badge } from "./Atoms.jsx";

export default function IdeaCard({ idea, skillTags, score, bookmarked, onOpen, onToggleBookmark }) {
  const Icon = IDEA_ICONS[idea.id];
  return (
    <div
      className="relative rounded-lg p-5 cursor-pointer transition hover:-translate-y-0.5"
      style={{ background: C.card, border: `1.5px dashed ${C.rule}`, boxShadow: "2px 3px 0 rgba(43,36,25,0.06)" }}
      onClick={() => onOpen(idea)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: C.mustard }}>
          {Icon && <Icon size={20} color={C.white} />}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark(idea.id);
          }}
          style={{ color: bookmarked ? C.mustardDeep : C.rule }}
        >
          {bookmarked ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
        </button>
      </div>
      <h3 className="font-bold text-lg mb-1.5" style={{ fontFamily: F.display, color: C.ink }}>
        {idea.title}
      </h3>
      <p className="text-sm mb-3" style={{ color: C.inkSoft }}>
        {idea.summary}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5 flex-wrap">
          {idea.tags.map((t) => (
            <Badge key={t} tone="teal">
              {skillTags.find((s) => s.id === t)?.label}
            </Badge>
          ))}
        </div>
        {score != null && (
          <span className="text-xs font-semibold" style={{ fontFamily: F.mono, color: C.mustardDeep }}>
            {score}% match
          </span>
        )}
      </div>
    </div>
  );
}
