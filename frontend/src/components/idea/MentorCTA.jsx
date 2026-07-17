import React from "react";
import { C } from "../../theme.js";

export default function MentorCTA({ onGoMentors }) {
  return (
    <div className="rounded-lg p-5 text-center" style={{ background: C.mustard }}>
      <p className="text-sm font-semibold mb-3" style={{ color: C.white }}>
        Stuck on a step? Talk to a mentor who's done this before.
      </p>
      <button onClick={onGoMentors} className="px-4 py-2 rounded font-semibold text-sm" style={{ background: C.white, color: C.mustardDeep }}>
        Find a mentor
      </button>
    </div>
  );
}
