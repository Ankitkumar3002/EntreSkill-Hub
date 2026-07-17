import React from "react";
import { BookOpen } from "lucide-react";
import { C, F, ytUrl } from "../../theme.js";

export default function IdeaResources({ resources, items }) {
  return (
    <div className="rounded-lg p-5" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
      <h3 className="font-bold mb-3 flex items-center gap-2" style={{ fontFamily: F.display, color: C.ink }}>
        <BookOpen size={16} /> Learning resources
      </h3>
      <p className="text-xs font-semibold uppercase mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
        Videos
      </p>
      <div className="space-y-1.5 mb-4">
        {resources.videos.map((v) => (
          <a key={v} href={ytUrl(v)} target="_blank" rel="noreferrer" className="block text-sm hover:underline" style={{ color: C.teal }}>
            ▸ {v}
          </a>
        ))}
      </div>
      <p className="text-xs font-semibold uppercase mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
        Articles & portals
      </p>
      <div className="space-y-1.5 mb-4">
        {resources.articles.map((a) => (
          <a key={a.url} href={a.url} target="_blank" rel="noreferrer" className="block text-sm hover:underline" style={{ color: C.teal }}>
            ▸ {a.title}
          </a>
        ))}
      </div>
      <p className="text-xs font-semibold uppercase mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
        Checklist
      </p>
      <ul className="text-sm space-y-1" style={{ color: C.inkSoft }}>
        {items.slice(0, 4).map((i) => (
          <li key={i.key}>• {i.text}</li>
        ))}
      </ul>
    </div>
  );
}
