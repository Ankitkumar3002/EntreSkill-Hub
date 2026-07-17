import React from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { C, F } from "../../theme.js";

export default function IdeaDetailHeader({ idea, done, totalItems, pct, bookmarked, onToggleBookmark }) {
  return (
    <div className="rounded-lg p-6 mb-6" style={{ background: C.tealDeep }}>
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: F.display, color: C.white }}>
            {idea.title}
          </h2>
          <p className="text-sm" style={{ color: "#CDE3DF" }}>
            {idea.summary}
          </p>
        </div>
        <button onClick={() => onToggleBookmark(idea.id)} style={{ color: bookmarked ? C.mustard : "#8FB3AE" }}>
          {bookmarked ? <BookmarkCheck size={22} /> : <Bookmark size={22} />}
        </button>
      </div>
      <div className="mt-5">
        <div className="flex justify-between text-xs mb-1.5" style={{ color: "#CDE3DF", fontFamily: F.mono }}>
          <span>Roadmap progress</span>
          <span>
            {done}/{totalItems} steps · {pct}%
          </span>
        </div>
        <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
          <div className="h-2 rounded-full" style={{ width: `${pct}%`, background: C.mustard }} />
        </div>
      </div>
    </div>
  );
}
