import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { C, F, SKILL_ICONS } from "../theme.js";

export default function Onboarding({ skillTags, profile, onSave }) {
  const [skills, setSkills] = useState(profile.skills || []);
  const toggle = (id) => setSkills((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="rounded-lg p-6" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
      <h2 className="text-xl font-bold mb-1" style={{ fontFamily: F.display, color: C.ink }}>
        What can you already do?
      </h2>
      <p className="text-sm mb-5" style={{ color: C.inkSoft }}>
        Pick every skill that applies — the more you select, the sharper your recommendations.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6">
        {skillTags.map((s) => {
          const Icon = SKILL_ICONS[s.id];
          const active = skills.includes(s.id);
          return (
            <button
              key={s.id}
              onClick={() => toggle(s.id)}
              className="flex items-center gap-2 px-3 py-2.5 rounded text-left transition"
              style={{
                background: active ? C.mustard : C.white,
                color: active ? C.white : C.ink,
                border: `1px solid ${active ? C.mustard : C.rule}`,
              }}
            >
              {Icon && <Icon size={16} />}
              <span className="text-sm font-medium">{s.label}</span>
            </button>
          );
        })}
      </div>
      <button
        onClick={() => onSave(skills)}
        disabled={skills.length === 0}
        className="px-5 py-2.5 rounded font-semibold flex items-center gap-2"
        style={{ background: C.teal, color: C.white, opacity: skills.length === 0 ? 0.5 : 1 }}
      >
        See my matches <ChevronRight size={16} />
      </button>
    </div>
  );
}
