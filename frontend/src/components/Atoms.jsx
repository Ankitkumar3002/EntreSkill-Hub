import React from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { C, F } from "../theme.js";

export function Badge({ children, tone = "mustard" }) {
  const bg = tone === "mustard" ? C.mustard : tone === "teal" ? C.teal : C.brick;
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold tracking-wide"
      style={{ background: bg, color: C.white, fontFamily: F.mono }}
    >
      {children}
    </span>
  );
}

export function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
        {children}
      </span>
      <div className="flex-1 h-px" style={{ background: C.rule }} />
    </div>
  );
}

export function Stamp({ done }) {
  return done ? <CheckCircle2 size={18} style={{ color: C.teal }} /> : <Circle size={18} style={{ color: C.rule }} />;
}
