import React from "react";
import { Users, Award, CheckCircle2, Mail, LayoutDashboard } from "lucide-react";
import { C, F } from "../theme.js";
import { SectionLabel, Badge } from "./Atoms.jsx";

export default function AdminPanel({ overview, onVerifyMentor, onApproveResource }) {
  const { users, mentors, stats, ideaEngagement, messages, feedback = [], pendingResources = [] } = overview;
  const maxStarts = Math.max(1, ...ideaEngagement.map((e) => e.starts));

  return (
    <div className="space-y-8">
      <div>
        <SectionLabel>Platform overview</SectionLabel>
        <div className="grid sm:grid-cols-4 gap-4">
          {[
            { label: "Registered users", value: stats.totalUsers, icon: Users },
            { label: "Mentors", value: stats.totalMentors, icon: Award },
            { label: "Roadmap steps completed", value: stats.totalStepsCompleted, icon: CheckCircle2 },
            { label: "Mentor messages sent", value: stats.totalMessages, icon: Mail },
          ].map((k) => (
            <div key={k.label} className="rounded-lg p-5" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
              <k.icon size={17} style={{ color: C.mustardDeep }} className="mb-2" />
              <p className="text-2xl font-bold" style={{ fontFamily: F.display, color: C.ink }}>
                {k.value}
              </p>
              <p className="text-xs" style={{ color: C.inkSoft }}>
                {k.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionLabel>Idea engagement</SectionLabel>
        <div className="rounded-lg p-5" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
          {ideaEngagement.map((e) => (
            <div key={e.ideaId} className="flex items-center gap-3 py-2">
              <span className="text-sm w-48 flex-shrink-0 truncate" style={{ color: C.ink }}>
                {e.title}
              </span>
              <div className="flex-1 h-2 rounded-full" style={{ background: C.rule }}>
                <div className="h-2 rounded-full" style={{ width: `${(e.starts / maxStarts) * 100}%`, background: C.mustard }} />
              </div>
              <span className="text-xs w-6 text-right" style={{ fontFamily: F.mono, color: C.inkSoft }}>
                {e.starts}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <SectionLabel>Users ({users.length})</SectionLabel>
          <div className="rounded-lg overflow-hidden" style={{ border: `1px solid ${C.rule}` }}>
            {users.map((u, i) => (
              <div key={u.username} className="flex items-center justify-between px-4 py-2.5 text-sm" style={{ background: i % 2 ? C.card : C.white }}>
                <span style={{ color: C.ink }}>{u.displayName}</span>
                <Badge tone={u.role === "mentor" ? "teal" : u.role === "admin" ? "brick" : "mustard"}>{u.role}</Badge>
              </div>
            ))}
          </div>
        </div>
        <div>
          <SectionLabel>Mentors ({mentors.length})</SectionLabel>
          <div className="rounded-lg overflow-hidden" style={{ border: `1px solid ${C.rule}` }}>
            {mentors.length === 0 ? (
              <div className="px-4 py-3 text-sm" style={{ color: C.inkSoft, background: C.white }}>
                No mentors registered yet.
              </div>
            ) : (
              mentors.map((m, i) => (
                <div key={m.username} className="flex items-center justify-between px-4 py-2.5 text-sm" style={{ background: i % 2 ? C.card : C.white, color: C.ink }}>
                  <div className="flex items-center gap-2">
                    {m.displayName} — {(messages[m.username] || []).length} message(s)
                    {m.profile?.verified && <CheckCircle2 size={14} style={{ color: C.teal }} title="Verified Mentor" />}
                  </div>
                  <button onClick={() => onVerifyMentor(m.username)} className="px-2 py-1 rounded text-xs font-semibold" style={{ background: C.paperDeep, color: C.ink }}>
                    {m.profile?.verified ? "Unverify" : "Verify"}
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>


      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <SectionLabel>Pending Training Resources ({pendingResources.length})</SectionLabel>
          <div className="rounded-lg overflow-hidden" style={{ border: `1px solid ${C.rule}` }}>
            {pendingResources.length === 0 ? (
              <div className="px-4 py-3 text-sm" style={{ color: C.inkSoft, background: C.white }}>
                No pending resources.
              </div>
            ) : (
              pendingResources.map((r, i) => (
                <div key={r.id} className="p-4 text-sm" style={{ background: i % 2 ? C.card : C.white, color: C.ink }}>
                  <p className="font-semibold">{r.title}</p>
                  <a href={r.url} target="_blank" rel="noreferrer" className="text-xs hover:underline" style={{ color: C.teal }}>{r.url}</a>
                  <p className="text-xs mt-1" style={{ color: C.inkSoft }}>Uploaded by {r.mentorName}</p>
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => onApproveResource(r.mentorUsername, r.id, true)} className="px-3 py-1.5 rounded text-xs font-semibold" style={{ background: C.teal, color: C.white }}>Approve</button>
                    <button onClick={() => onApproveResource(r.mentorUsername, r.id, false)} className="px-3 py-1.5 rounded text-xs font-semibold" style={{ background: C.brick, color: C.white }}>Reject</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div>
          <SectionLabel>User Feedback Inbox ({feedback.length})</SectionLabel>
          <div className="rounded-lg overflow-hidden" style={{ border: `1px solid ${C.rule}` }}>
            {feedback.length === 0 ? (
              <div className="px-4 py-3 text-sm" style={{ color: C.inkSoft, background: C.white }}>
                No feedback received yet.
              </div>
            ) : (
              feedback.map((fb, i) => (
                <div key={fb.id} className="p-4 text-sm" style={{ background: i % 2 ? C.card : C.white, color: C.ink }}>
                  <p className="font-semibold mb-1">{fb.username} <span className="font-normal" style={{ color: C.inkSoft }}>· {new Date(fb.date).toLocaleDateString()}</span></p>
                  <p>{fb.text}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
