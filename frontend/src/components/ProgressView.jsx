import React from "react";
import { C, F, IDEA_ICONS, checklistItems } from "../theme.js";
import { SectionLabel } from "./Atoms.jsx";

export default function ProgressView({ ideas, progress, bookmarks, onOpenIdea }) {
  const rows = ideas
    .map((idea) => {
      const items = checklistItems(idea);
      const done = items.filter((i) => progress?.[idea.id]?.[i.key]).length;
      return { idea, done, total: items.length };
    })
    .filter((r) => r.done > 0 || bookmarks.includes(r.idea.id));

  const totalDone = rows.reduce((s, r) => s + r.done, 0);
  const totalSteps = rows.reduce((s, r) => s + r.total, 0);

  return (
    <div>
      <SectionLabel>Your progress</SectionLabel>
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="rounded-lg p-5" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
          <p className="text-xs uppercase font-semibold mb-1" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
            Ideas started
          </p>
          <p className="text-3xl font-bold" style={{ fontFamily: F.display, color: C.ink }}>
            {rows.length}
          </p>
        </div>
        <div className="rounded-lg p-5" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
          <p className="text-xs uppercase font-semibold mb-1" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
            Steps completed
          </p>
          <p className="text-3xl font-bold" style={{ fontFamily: F.display, color: C.ink }}>
            {totalDone}
            <span className="text-base font-medium" style={{ color: C.inkSoft }}>
              /{totalSteps || 0}
            </span>
          </p>
        </div>
        <div className="rounded-lg p-5" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
          <p className="text-xs uppercase font-semibold mb-1" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
            Bookmarked ideas
          </p>
          <p className="text-3xl font-bold" style={{ fontFamily: F.display, color: C.ink }}>
            {bookmarks.length}
          </p>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-lg p-8 text-center" style={{ background: C.card, border: `1px dashed ${C.rule}` }}>
          <p style={{ color: C.inkSoft }}>No roadmap steps started yet. Bookmark or open an idea from Discover to begin tracking progress.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {rows.map(({ idea, done, total }) => {
            const pct = Math.round((done / total) * 100);
            const Icon = IDEA_ICONS[idea.id];
            return (
              <button key={idea.id} onClick={() => onOpenIdea(idea)} className="w-full text-left rounded-lg p-4 flex items-center gap-4" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: C.mustard }}>
                  {Icon && <Icon size={18} color={C.white} />}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm mb-1" style={{ color: C.ink }}>
                    {idea.title}
                  </p>
                  <div className="h-1.5 rounded-full" style={{ background: C.rule }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, background: C.teal }} />
                  </div>
                </div>
                <span className="text-xs font-semibold flex-shrink-0" style={{ fontFamily: F.mono, color: C.inkSoft }}>
                  {done}/{total}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
