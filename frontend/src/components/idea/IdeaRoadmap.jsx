import React from "react";
import { C, F } from "../../theme.js";
import { Stamp } from "../Atoms.jsx";

export default function IdeaRoadmap({ ideaId, items, progress, onToggleStep }) {
  const sections = ["Idea validation", "Skills & tools", "Legal & registration", "Marketing basics"];

  return (
    <>
      {sections.map((sec) => (
        <div key={sec} className="rounded-lg p-5" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
          <h3 className="font-bold mb-3" style={{ fontFamily: F.display, color: C.ink }}>
            {sec}
          </h3>
          <div className="space-y-2.5">
            {items
              .filter((i) => i.section === sec)
              .map((i) => (
                <button key={i.key} onClick={() => onToggleStep(ideaId, i.key)} className="w-full flex items-start gap-2.5 text-left">
                  <span className="mt-0.5">
                    <Stamp done={!!progress?.[i.key]} />
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: progress?.[i.key] ? C.inkSoft : C.ink, textDecoration: progress?.[i.key] ? "line-through" : "none" }}
                  >
                    {i.text}
                  </span>
                </button>
              ))}
          </div>
        </div>
      ))}
    </>
  );
}
