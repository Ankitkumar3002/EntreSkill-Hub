import React, { useCallback, useEffect, useState } from "react";
import { Routes, Route, useNavigate, Navigate, useLocation } from "react-router-dom";
import { Hammer, LogOut, Compass, Map, Users, Award, LayoutDashboard, MessageCircleQuestion, X, Send } from "lucide-react";
import { C, F } from "./theme.js";
import { api } from "./api.js";

import Home from "./components/Home.jsx";
import AuthScreen from "./components/AuthScreen.jsx";
import Onboarding from "./components/Onboarding.jsx";
import Discover from "./components/Discover.jsx";
import IdeaDetail from "./components/IdeaDetail.jsx";

// New flow components
import SkillsSelection from "./components/flow/SkillsSelection.jsx";
import IdeaRecommendations from "./components/flow/IdeaRecommendations.jsx";
import RoadmapView from "./components/flow/RoadmapView.jsx";
import TrainingContent from "./components/flow/TrainingContent.jsx";
import ProgressTracker from "./components/flow/ProgressTracker.jsx";
import MentorConnect from "./components/flow/MentorConnect.jsx";
import Mentors from "./components/Mentors.jsx";
import MentorPanel from "./components/MentorPanel.jsx";
import AdminPanel from "./components/AdminPanel.jsx";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openIdea, setOpenIdea] = useState(null);
  const [error, setError] = useState("");

  const [skillTags, setSkillTags] = useState([]);
  const [ideas, setIdeas] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      api.getMe().then(u => setUser(u)).catch(() => {
        api.logout();
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);

  // Flow state
  const [profile, setProfile] = useState({ skills: [] });
  const [bookmarks, setBookmarks] = useState([]);
  const [progress, setProgress] = useState({});
  const [mentorProfile, setMentorProfile] = useState({ expertise: [], bio: "", experience: "" });
  const [myMessages, setMyMessages] = useState([]);
  const [mentors, setMentors] = useState([]);
  const [mentees, setMentees] = useState([]);
  const [adminOverview, setAdminOverview] = useState(null);
  const [approvedResources, setApprovedResources] = useState([]);

  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const loadUserData = useCallback(async (u) => {
    setLoading(true);
    setError("");
    try {
      const [tags, ideaList, uProfile, marks, pMap, resList, mentorList] = await Promise.all([
        api.getSkills(),
        api.getIdeas(),
        api.getProfile(u.username),
        api.getBookmarks(u.username),
        api.getProgress(u.username),
        api.getApprovedResources(),
        api.getMentors(),
      ]);
      setSkillTags(tags);
      setIdeas(ideaList);
      setProfile(uProfile || { skills: [] });
      setBookmarks(marks || []);
      setProgress(pMap || {});
      setApprovedResources(resList || []);
      setMentors(mentorList);

      if (u.role === "mentor") {
        const [mp, msgs, menteeList] = await Promise.all([
          api.getMentorProfile(u.username),
          api.getMessages(u.username),
          api.getMentees(u.username)
        ]);
        setMentorProfile(mp);
        setMyMessages(msgs);
        setMentees(menteeList);
      }
      if (u.role === "admin") {
        const overview = await api.getAdminOverview();
        setAdminOverview(overview);
      }
    } catch (e) {
      setError(e.message || "Could not reach the backend. Is it running on port 4000?");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user) loadUserData(user);
  }, [user, loadUserData]);

  const handleLogin = (u) => {
    setUser(u);
    navigate("/");
  };

  const handleLogout = () => {
    api.logout();
    setUser(null);
    setOpenIdea(null);
    navigate("/");
  };

  const saveProfile = async (skills) => {
    const p = await api.saveProfile(user.username, skills);
    setProfile(p);
  };

  const toggleBookmark = async (ideaId) => {
    const next = await api.toggleBookmark(user.username, ideaId);
    setBookmarks(next);
  };

  const toggleStep = async (ideaId, stepKey) => {
    const next = await api.toggleStep(user.username, ideaId, stepKey);
    setProgress(next);
  };

  const saveMentorProfile = async (mp) => {
    const saved = await api.saveMentorProfile(user.username, mp);
    setMentorProfile(saved);
    const mentorList = await api.getMentors();
    setMentors(mentorList);
  };

  const replyToMessage = async (msgId, replyText) => {
    if (!replyText.trim()) return;
    await api.replyToMessage(user.username, msgId, replyText);
    const msgs = await api.getMessages(user.username);
    setMyMessages(msgs);
  };

  const handleVerifyMentor = async (mentorUsername) => {
    try {
      await api.verifyMentor(mentorUsername);
      const overview = await api.getAdminOverview();
      setAdminOverview(overview);
    } catch (e) {
      alert(e.message);
    }
  };

  const handleApproveResource = async (mentorUsername, resourceId, approved) => {
    try {
      await api.approveResource(mentorUsername, resourceId, approved);
      const overview = await api.getAdminOverview();
      setAdminOverview(overview);
    } catch (e) {
      alert(e.message);
    }
  };

  const submitFeedback = async () => {
    if (!feedbackText.trim()) return;
    try {
      await api.submitFeedback(feedbackText);
      setFeedbackText("");
      setFeedbackSent(true);
      setTimeout(() => {
        setFeedbackSent(false);
        setShowFeedback(false);
      }, 2000);
    } catch (e) {
      alert(e.message);
    }
  };

  const sendMessageToMentor = async (mentorUsername, text) => {
    await api.sendMessage(mentorUsername, user.displayName, text, openIdea?.id || null);
  };

  const feedbackWidget = user && user.role !== "admin" && (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {showFeedback && (
        <div className="mb-4 rounded-lg shadow-lg p-4 w-72 flex flex-col gap-3" style={{ background: C.white, border: `1px solid ${C.rule}` }}>
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm" style={{ color: C.ink }}>Send Feedback</span>
            <button onClick={() => setShowFeedback(false)}><X size={16} style={{ color: C.inkSoft }} /></button>
          </div>
          {feedbackSent ? (
            <div className="text-sm font-semibold py-4 text-center" style={{ color: C.teal }}>Thank you for your feedback!</div>
          ) : (
            <>
              <textarea value={feedbackText} onChange={e => setFeedbackText(e.target.value)} placeholder="Tell us what you think..." className="w-full h-24 p-2 rounded text-sm outline-none resize-none" style={{ background: C.paper, border: `1px solid ${C.rule}`, color: C.ink }} />
              <button onClick={submitFeedback} className="w-full py-2 rounded text-sm font-semibold flex items-center justify-center gap-2" style={{ background: C.mustard, color: C.white }}>
                <Send size={14} /> Send
              </button>
            </>
          )}
        </div>
      )}
      <button onClick={() => setShowFeedback(!showFeedback)} className="w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform" style={{ background: C.teal, color: C.white }}>
        <MessageCircleQuestion size={24} />
      </button>
    </div>
  );

  if (loading) return null;

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<AuthScreen onLogin={handleLogin} onBack={() => navigate("/")} defaultMode="login" />} />
        <Route path="/signup" element={<AuthScreen onLogin={handleLogin} onBack={() => navigate("/")} defaultMode="signup" />} />
        <Route path="*" element={<Home onGetStarted={(mode) => navigate(mode === "signup" ? "/signup" : "/login")} onNavigate={(path) => navigate(path)} />} />
      </Routes>
    );
  }

  // Flow navigation UI
  const profileDropdown = (
    <div className="relative shrink-0">
      <div 
        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
        onClick={() => setShowProfileMenu(!showProfileMenu)}
      >
        <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold" style={{ background: C.teal, color: C.white }}>
          {user?.displayName?.charAt(0).toUpperCase()}
        </div>
        <span className="text-sm font-semibold hidden sm:inline" style={{ color: C.ink }}>{user?.displayName}</span>
      </div>
      {showProfileMenu && (
        <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 z-50 border" style={{ background: C.white, borderColor: C.rule }}>
          <button 
            onClick={() => { setShowProfileMenu(false); navigate("/flow/skills"); }}
            className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100" style={{ color: C.ink }}
          >
            Profile
          </button>
          <button 
            onClick={() => { setShowProfileMenu(false); handleLogout(); }}
            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );

  const flowNav = (
    <header className="sticky top-0 z-50 flex gap-4 px-6 py-3 overflow-x-auto items-center shadow-sm shrink-0" style={{ background: C.white, borderBottom: `1px solid ${C.rule}` }}>
      <div className="flex items-center gap-2 mr-4 cursor-pointer" onClick={() => navigate("/")}>
        <Hammer size={24} color={C.mustard} />
        <span className="text-xl font-bold hidden md:inline" style={{ fontFamily: F.display, color: C.ink }}>EntreSkill-Hub</span>
      </div>
      <div className="flex gap-1 items-center overflow-x-auto">
        {[{ id: "home", label: "Home", path: "/" }, { id: "skills", label: "Select Skills", path: "/flow/skills" },{ id: "ideas", label: "Recommendations", path: "/flow/ideas" },{ id: "roadmap", label: "Roadmap", path: "/flow/roadmap" },{ id: "training", label: "Training", path: "/flow/training" },{ id: "progress", label: "Progress", path: "/flow/progress" },{ id: "mentors", label: "Mentors", path: "/flow/mentors" }].map((step) => {
          const isActive = step.id === "home" ? location.pathname === "/" : location.pathname.includes(`/flow/${step.id}`);
          return (
            <button
              key={step.id}
              onClick={() => navigate(step.path)}
              className={`px-3 py-1.5 rounded text-sm font-semibold whitespace-nowrap transition`}
              style={{ color: isActive ? C.white : C.ink, background: isActive ? C.teal : 'transparent' }}
            >
              {step.label}
            </button>
          );
        })}
      </div>
      <div className="flex-1"></div>
      {profileDropdown}
    </header>
  );

  if (location.pathname === "/") {
    return <Home user={user} onLogout={handleLogout} onNavigate={(path) => navigate(path)} onGetStarted={() => {
      if (user.role === "mentor") navigate("/dashboard");
      else if (user.role === "admin") navigate("/dashboard");
      else navigate("/flow/skills");
    }} />;
  }

  if (user.role === "mentor") {
    return (
      <div className="min-h-screen" style={{ background: C.paper, fontFamily: F.body }}>
        <nav className="flex gap-2 px-4 py-3 items-center" style={{ background: C.card, borderBottom: `1px solid ${C.rule}` }}>
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <Hammer size={24} color={C.mustard} />
            <div className="font-bold text-lg" style={{ fontFamily: F.display, color: C.ink }}>EntreSkill-Hub Mentor Dashboard</div>
          </div>
          <div className="flex-1"></div>
          <button onClick={handleLogout} className="px-3 py-1.5 rounded flex items-center gap-1.5 hover:opacity-80 transition" style={{ color: C.brick, border: `1px solid ${C.rule}`, background: C.white }}>
            <LogOut size={14} /> <span className="text-sm font-semibold">Logout</span>
          </button>
        </nav>
        <main className="p-4 max-w-4xl mx-auto">
          <MentorPanel skillTags={skillTags} mentorProfile={mentorProfile} onSaveProfile={saveMentorProfile} messages={myMessages} onReply={replyToMessage} mentees={mentees} />
        </main>
        {feedbackWidget}
      </div>
    );
  }

  if (user.role === "admin") {
    return (
      <div className="min-h-screen flex flex-col" style={{ background: C.paper, fontFamily: F.body }}>
        <nav className="flex gap-2 px-4 py-3 items-center" style={{ background: C.card, borderBottom: `1px solid ${C.rule}` }}>
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <Hammer size={24} color={C.mustard} />
            <div className="font-bold text-lg" style={{ fontFamily: F.display, color: C.ink }}>EntreSkill-Hub Admin Dashboard</div>
          </div>
          <div className="flex-1"></div>
          <button onClick={handleLogout} className="px-3 py-1.5 rounded flex items-center gap-1.5 hover:opacity-80 transition" style={{ color: C.brick, border: `1px solid ${C.rule}`, background: C.white }}>
            <LogOut size={14} /> <span className="text-sm font-semibold">Logout</span>
          </button>
        </nav>
        <main className="p-4 flex-1">
          <AdminPanel overview={adminOverview} onVerifyMentor={handleVerifyMentor} onApproveResource={handleApproveResource} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: C.paper, fontFamily: F.body }}>
      {flowNav}
      <main className="p-4">
        <Routes>
          <Route path="/flow/skills" element={<SkillsSelection user={user} profile={profile} skillTags={skillTags} onSave={async (tags) => { await saveProfile(tags); navigate("/flow/ideas"); }} />} />
          <Route path="/flow/ideas" element={<IdeaRecommendations user={user} ideas={ideas} skillTags={skillTags} profile={profile} bookmarks={bookmarks} onToggleBookmark={toggleBookmark} onSelectIdea={(idea) => { setOpenIdea(idea); navigate("/flow/roadmap"); }} />} />
          <Route path="/flow/roadmap" element={<RoadmapView idea={openIdea} user={user} progress={openIdea ? (progress[openIdea.id] || {}) : {}} onToggleStep={toggleStep} bookmarked={openIdea ? bookmarks.includes(openIdea.id) : false} onToggleBookmark={() => openIdea && toggleBookmark(openIdea.id)} onGoMentors={() => navigate("/flow/mentors")} onBack={() => navigate("/flow/ideas")} />} />
          <Route path="/flow/training" element={<TrainingContent user={user} mentorResources={approvedResources} />} />
          <Route path="/flow/progress" element={<ProgressTracker user={user} ideas={ideas} progress={progress} bookmarks={bookmarks} onOpenIdea={(idea) => { setOpenIdea(idea); navigate("/flow/roadmap"); }} />} />
          <Route path="/flow/mentors" element={<MentorConnect user={user} mentors={mentors} onSendMessage={sendMessageToMentor} />} />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="/signup" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/flow/skills" replace />} />
        </Routes>
      </main>
      {feedbackWidget}
    </div>
  );
}
