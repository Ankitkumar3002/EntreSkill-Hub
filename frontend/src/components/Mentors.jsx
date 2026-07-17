import React, { useState } from "react";
import { User, Mail, Send, X } from "lucide-react";
import { C, F } from "../theme.js";
import { SectionLabel, Badge } from "./Atoms.jsx";

export default function Mentors({ skillTags, mentors, onSendMessage }) {
  const [openMentor, setOpenMentor] = useState(null);
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const send = async () => {
    if (!text.trim()) return;
    setSending(true);
    try {
      await onSendMessage(openMentor.username, text.trim());
      setText("");
      setSent(true);
      setTimeout(() => setSent(false), 2500);
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <SectionLabel>Mentor directory</SectionLabel>
      {mentors.length === 0 ? (
        <div className="rounded-lg p-8 text-center" style={{ background: C.card, border: `1px dashed ${C.rule}` }}>
          <p style={{ color: C.inkSoft }}>No mentors have joined yet. Sign up as a mentor to be the first listed here.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mentors.map((m) => (
            <div key={m.username} className="rounded-lg p-5" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
              <div className="w-11 h-11 rounded-full flex items-center justify-center mb-3" style={{ background: C.teal }}>
                <User size={19} color={C.white} />
              </div>
              <h3 className="font-bold mb-1" style={{ fontFamily: F.display, color: C.ink }}>
                {m.displayName}
              </h3>
              <p className="text-xs mb-2" style={{ color: C.inkSoft }}>
                {m.profile?.experience || "Experience not listed yet"}
              </p>
              <div className="flex gap-1.5 flex-wrap mb-3">
                {(m.profile?.expertise || []).length > 0 ? (
                  m.profile.expertise.map((e) => (
                    <Badge key={e} tone="teal">
                      {skillTags.find((s) => s.id === e)?.label || e}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs" style={{ color: C.inkSoft }}>
                    General mentorship
                  </span>
                )}
              </div>
              <button
                onClick={() => setOpenMentor(m)}
                className="w-full py-2 rounded text-sm font-semibold flex items-center justify-center gap-1.5"
                style={{ background: C.mustard, color: C.white }}
              >
                <Mail size={14} /> Ask a question
              </button>
            </div>
          ))}
        </div>
      )}

      {openMentor && (
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50" style={{ background: "rgba(43,36,25,0.5)" }} onClick={() => setOpenMentor(null)}>
          <div className="w-full max-w-md rounded-lg p-6" style={{ background: C.white }} onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold" style={{ fontFamily: F.display, color: C.ink }}>
                Message {openMentor.displayName}
              </h3>
              <button onClick={() => setOpenMentor(null)}>
                <X size={18} style={{ color: C.inkSoft }} />
              </button>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              placeholder="What would you like advice on?"
              className="w-full px-3 py-2 rounded mb-3 outline-none"
              style={{ background: C.paper, border: `1px solid ${C.rule}`, color: C.ink }}
            />
            {sent ? (
              <p className="text-sm font-semibold" style={{ color: C.teal }}>
                Message sent ✓
              </p>
            ) : (
              <button
                onClick={send}
                disabled={sending}
                className="w-full py-2.5 rounded font-semibold flex items-center justify-center gap-2"
                style={{ background: C.teal, color: C.white, opacity: sending ? 0.7 : 1 }}
              >
                <Send size={15} /> {sending ? "Sending…" : "Send message"}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
