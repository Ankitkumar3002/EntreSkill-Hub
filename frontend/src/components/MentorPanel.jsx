import React, { useState } from "react";
import { Send, Plus, Trash2, Video, FileText, BadgeCheck } from "lucide-react";
import { C, F, SKILL_ICONS } from "../theme.js";
import { SectionLabel } from "./Atoms.jsx";

export default function MentorPanel({ skillTags, mentorProfile, onSaveProfile, messages, onReply, mentees = [] }) {
  const [expertise, setExpertise] = useState(mentorProfile.expertise || []);
  const [bio, setBio] = useState(mentorProfile.bio || "");
  const [experience, setExperience] = useState(mentorProfile.experience || "");
  const [resources, setResources] = useState(mentorProfile.resources || []);
  const [replyDrafts, setReplyDrafts] = useState({});
  const [saved, setSaved] = useState(false);

  const [newResTitle, setNewResTitle] = useState("");
  const [newResUrl, setNewResUrl] = useState("");
  const [newResType, setNewResType] = useState("video");

  const toggle = (id) => setExpertise((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const save = async () => {
    await onSaveProfile({ expertise, bio, experience, resources });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addResource = () => {
    if (!newResTitle || !newResUrl) return;
    setResources([...resources, { id: Date.now().toString(), title: newResTitle, url: newResUrl, type: newResType }]);
    setNewResTitle("");
    setNewResUrl("");
  };

  const removeResource = (id) => {
    setResources(resources.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <SectionLabel>
          <div className="flex items-center gap-2">
            Your mentor profile 
            {mentorProfile.verified && <BadgeCheck size={18} style={{ color: C.teal }} title="Verified Mentor" />}
          </div>
        </SectionLabel>
        <div className="rounded-lg p-5" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
          <label className="block text-xs font-semibold uppercase mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
            Areas of expertise
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
            {skillTags.map((s) => {
              const Icon = SKILL_ICONS[s.id];
              const active = expertise.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() => toggle(s.id)}
                  className="flex items-center gap-2 px-3 py-2 rounded text-sm"
                  style={{ background: active ? C.teal : C.white, color: active ? C.white : C.ink, border: `1px solid ${active ? C.teal : C.rule}` }}
                >
                  {Icon && <Icon size={14} />} {s.label}
                </button>
              );
            })}
          </div>
          <label className="block text-xs font-semibold uppercase mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
            Experience summary
          </label>
          <input
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="e.g. 8 years running a tailoring boutique"
            className="w-full px-3 py-2 rounded mb-4 outline-none"
            style={{ background: C.white, border: `1px solid ${C.rule}`, color: C.ink }}
          />
          <label className="block text-xs font-semibold uppercase mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
            Short bio
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 rounded mb-4 outline-none"
            style={{ background: C.white, border: `1px solid ${C.rule}`, color: C.ink }}
          />

          <label className="block text-xs font-semibold uppercase mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
            Your Training Resources
          </label>
          <div className="mb-4 space-y-2">
            {resources.map(res => (
              <div key={res.id} className="flex items-center justify-between p-3 rounded text-sm" style={{ background: C.paper, border: `1px solid ${C.rule}` }}>
                <div className="flex items-center gap-2">
                  {res.type === "video" ? <Video size={16} color={C.teal} /> : <FileText size={16} color={C.teal} />}
                  <a href={res.url} target="_blank" rel="noreferrer" className="hover:underline font-semibold" style={{ color: C.ink }}>{res.title}</a>
                </div>
                <button onClick={() => removeResource(res.id)} style={{ color: C.brick }}><Trash2 size={16} /></button>
              </div>
            ))}
            <div className="flex flex-col sm:flex-row gap-2 mt-2">
              <input value={newResTitle} onChange={e => setNewResTitle(e.target.value)} placeholder="Resource Title" className="flex-1 px-3 py-2 rounded text-sm outline-none" style={{ border: `1px solid ${C.rule}` }} />
              <input value={newResUrl} onChange={e => setNewResUrl(e.target.value)} placeholder="URL (https://...)" className="flex-1 px-3 py-2 rounded text-sm outline-none" style={{ border: `1px solid ${C.rule}` }} />
              <select value={newResType} onChange={e => setNewResType(e.target.value)} className="px-3 py-2 rounded text-sm outline-none" style={{ border: `1px solid ${C.rule}`, background: C.white }}>
                <option value="video">Video</option>
                <option value="article">Article</option>
              </select>
              <button onClick={addResource} className="px-3 py-2 rounded flex items-center justify-center" style={{ background: C.teal, color: C.white }}>
                <Plus size={16} />
              </button>
            </div>
          </div>

          <button onClick={save} className="px-5 py-2 rounded font-semibold text-sm mt-4" style={{ background: C.mustard, color: C.white }}>
            {saved ? "Saved ✓" : "Save profile"}
          </button>
        </div>
      </div>

      <div>
        <SectionLabel>Messages from mentees ({messages.length})</SectionLabel>
        {messages.length === 0 ? (
          <div className="rounded-lg p-8 text-center" style={{ background: C.card, border: `1px dashed ${C.rule}` }}>
            <p style={{ color: C.inkSoft }}>No messages yet. They'll appear here once a learner reaches out.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {messages
              .slice()
              .reverse()
              .map((m) => (
                <div key={m.id} className="rounded-lg p-4" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
                  <p className="text-xs mb-1" style={{ color: C.inkSoft, fontFamily: F.mono }}>
                    From {m.from} · {new Date(m.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm mb-3" style={{ color: C.ink }}>
                    {m.text}
                  </p>
                  {m.reply ? (
                    <p className="text-sm rounded p-2.5" style={{ background: C.paperDeep, color: C.tealDeep }}>
                      <strong>Your reply:</strong> {m.reply}
                    </p>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        value={replyDrafts[m.id] || ""}
                        onChange={(e) => setReplyDrafts((d) => ({ ...d, [m.id]: e.target.value }))}
                        placeholder="Write a reply…"
                        className="flex-1 px-3 py-2 rounded text-sm outline-none"
                        style={{ background: C.white, border: `1px solid ${C.rule}`, color: C.ink }}
                      />
                      <button onClick={() => onReply(m.id, replyDrafts[m.id] || "")} className="px-3 py-2 rounded" style={{ background: C.teal, color: C.white }}>
                        <Send size={14} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
          </div>
        )}
      </div>

      <div>
        <SectionLabel>Mentee Engagement</SectionLabel>
        {mentees.length === 0 ? (
          <div className="rounded-lg p-8 text-center" style={{ background: C.card, border: `1px dashed ${C.rule}` }}>
            <p style={{ color: C.inkSoft }}>No mentees yet. Mentees who message you will appear here along with their progress.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {mentees.map(m => {
              // Calculate overall steps completed
              let totalSteps = 0;
              Object.values(m.progress || {}).forEach(ideaSteps => {
                totalSteps += Object.values(ideaSteps || {}).filter(Boolean).length;
              });
              
              return (
                <div key={m.username} className="rounded-lg p-4" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-lg" style={{ color: C.ink }}>{m.displayName}</span>
                    <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ background: C.paperDeep, color: C.tealDeep }}>
                      {totalSteps} steps done
                    </span>
                  </div>
                  <div className="text-sm space-y-1" style={{ color: C.inkSoft }}>
                    <p><strong>Bookmarked Ideas:</strong> {m.bookmarks.length}</p>
                    <p><strong>Active Ideas:</strong> {Object.keys(m.progress || {}).length}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
