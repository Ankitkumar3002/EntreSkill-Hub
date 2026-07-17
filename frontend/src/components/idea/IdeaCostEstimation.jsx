import React from "react";
import { IndianRupee } from "lucide-react";
import { C, F } from "../../theme.js";

export default function IdeaCostEstimation({ costItems }) {
  const totalCost = costItems.reduce((s, c) => s + c.amount, 0);

  return (
    <div className="rounded-lg p-5" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
      <h3 className="font-bold mb-3 flex items-center gap-2" style={{ fontFamily: F.display, color: C.ink }}>
        <IndianRupee size={16} /> Estimated starting cost
      </h3>
      <div className="space-y-1.5">
        {costItems.map((c) => (
          <div key={c.name} className="flex justify-between text-sm py-1" style={{ borderBottom: `1px dotted ${C.rule}` }}>
            <span style={{ color: C.inkSoft }}>{c.name}</span>
            <span style={{ fontFamily: F.mono, color: C.ink }}>{c.amount === 0 ? "Free" : `₹${c.amount.toLocaleString("en-IN")}`}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-3 pt-2 font-bold" style={{ borderTop: `1.5px solid ${C.ink}` }}>
        <span style={{ color: C.ink }}>Total estimate</span>
        <span style={{ fontFamily: F.mono, color: C.mustardDeep }}>₹{totalCost.toLocaleString("en-IN")}</span>
      </div>
    </div>
  );
}
