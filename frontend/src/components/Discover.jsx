import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { C } from "../theme.js";
import { SectionLabel } from "./Atoms.jsx";
import IdeaCard from "./IdeaCard.jsx";

export default function Discover({ ideas, skillTags, profile, bookmarks, onToggleBookmark, onOpenIdea }) {
  const [query, setQuery] = useState("");

  const scored = useMemo(() => {
    return ideas
      .map((idea) => {
        const overlap = idea.tags.filter((t) => (profile.skills || []).includes(t)).length;
        const score = idea.tags.length ? Math.round((overlap / idea.tags.length) * 100) : 0;
        return { idea, score, overlap };
      })
      .sort((a, b) => b.overlap - a.overlap || b.score - a.score);
  }, [ideas, profile]);

  const filtered = scored.filter(({ idea }) => idea.title.toLowerCase().includes(query.toLowerCase()));
  const topMatches = filtered.filter((f) => f.overlap > 0);
  const others = filtered.filter((f) => f.overlap === 0);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: C.inkSoft }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search business ideas…"
            className="w-full pl-9 pr-3 py-2.5 rounded outline-none"
            style={{ background: C.white, border: `1px solid ${C.rule}`, color: C.ink }}
          />
        </div>
      </div>

      {topMatches.length > 0 && (
        <>
          <SectionLabel>Recommended for your skills</SectionLabel>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {topMatches.map(({ idea, score }) => (
              <IdeaCard key={idea.id} idea={idea} skillTags={skillTags} score={score} bookmarked={bookmarks.includes(idea.id)} onOpen={onOpenIdea} onToggleBookmark={onToggleBookmark} />
            ))}
          </div>
        </>
      )}

      <SectionLabel>{topMatches.length ? "Explore other ideas" : "All business ideas"}</SectionLabel>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {others.map(({ idea }) => (
          <IdeaCard key={idea.id} idea={idea} skillTags={skillTags} score={null} bookmarked={bookmarks.includes(idea.id)} onOpen={onOpenIdea} onToggleBookmark={onToggleBookmark} />
        ))}
      </div>
    </div>
  );
}
