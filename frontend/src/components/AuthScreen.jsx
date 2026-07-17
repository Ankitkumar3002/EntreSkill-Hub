import React, { useState } from "react";
import { Hammer, ChevronRight, ChevronLeft, Compass, Award, ShieldCheck, Mail } from "lucide-react";
import { C, F } from "../theme.js";
import { api } from "../api.js";

export default function AuthScreen({ onLogin, onBack, defaultMode = "login" }) {
  const [isLoginMode, setIsLoginMode] = useState(defaultMode === "login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("learner");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (isLoginMode) {
      if (!email.trim()) {
        setError("Enter your email to log in.");
        return;
      }
    } else {
      if (!name.trim()) return setError("Enter a name to sign up.");
      if (!email.trim()) return setError("Enter an email to sign up.");
      if (!phone.trim()) return setError("Enter a phone number to sign up.");
    }

    if (!password.trim()) {
      setError("Enter a password to continue.");
      return;
    }
    
    setBusy(true);
    setError("");
    try {
      let user;
      if (isLoginMode) {
        user = await api.login("", email, "", password);
      } else {
        user = await api.register(name, email, phone, role, password);
      }
      onLogin(user);
    } catch (e) {
      setError(e.message || "Something went wrong.");
    }
    setBusy(false);
  };

  const handleGoogleLogin = () => {
    alert("Google Auth would open here!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: C.paper, fontFamily: F.body }}>
      <div className="w-full max-w-md">
        {onBack && (
          <button onClick={onBack} className="flex items-center gap-1.5 text-sm font-semibold mb-6 transition hover:opacity-75" style={{ color: C.inkSoft }}>
            <ChevronLeft size={16} /> Back to Home
          </button>
        )}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4" style={{ background: C.mustard }}>
            <Hammer size={26} color={C.white} />
          </div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: F.display, color: C.ink }}>
            EntreSkill-Hub
          </h1>
          <p className="mt-2 text-sm" style={{ color: C.inkSoft }}>
            {isLoginMode ? "Welcome back! Log in to continue." : "Turn a skill you already have into a business you can run."}
          </p>
        </div>

        <div className="rounded-lg p-6" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
          
          {!isLoginMode && (
            <>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
                Your name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="e.g. Ankit Kumar"
                className="w-full px-3 py-2.5 rounded mb-4 outline-none"
                style={{ background: C.white, border: `1px solid ${C.rule}`, color: C.ink }}
              />
            </>
          )}

          <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="e.g. ankit@gmail.com"
            className="w-full px-3 py-2.5 rounded mb-4 outline-none"
            style={{ background: C.white, border: `1px solid ${C.rule}`, color: C.ink }}
          />

          {!isLoginMode && (
            <>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
                Phone Number
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="e.g. +91 98765 43210"
                className="w-full px-3 py-2.5 rounded mb-4 outline-none"
                style={{ background: C.white, border: `1px solid ${C.rule}`, color: C.ink }}
              />
            </>
          )}

          <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Enter a secure password"
            className="w-full px-3 py-2.5 rounded mb-4 outline-none"
            style={{ background: C.white, border: `1px solid ${C.rule}`, color: C.ink }}
          />

          {!isLoginMode && (
            <>
              <label className="block text-xs font-semibold uppercase tracking-wide mt-4 mb-2" style={{ color: C.mustardDeep, fontFamily: F.mono }}>
                I am joining as
              </label>
              <div className="grid grid-cols-3 gap-2 mb-6">
                {[
                  { id: "learner", label: "Learner", icon: Compass },
                  { id: "mentor", label: "Mentor", icon: Award },
                  { id: "admin", label: "Admin", icon: ShieldCheck },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={(e) => { e.preventDefault(); setRole(r.id); }}
                    className="flex flex-col items-center gap-1.5 py-3 rounded transition"
                    style={{
                      background: role === r.id ? C.teal : C.white,
                      color: role === r.id ? C.white : C.ink,
                      border: `1px solid ${role === r.id ? C.teal : C.rule}`,
                    }}
                  >
                    <r.icon size={18} />
                    <span className="text-xs font-semibold">{r.label}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {error && (
            <p className="text-sm mb-3" style={{ color: C.brick }}>
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3 mt-4">
            <button
              onClick={() => submit()}
              disabled={busy}
              className="w-full py-2.5 rounded font-semibold flex items-center justify-center gap-2"
              style={{ background: C.mustard, color: C.white, fontFamily: F.body, opacity: busy ? 0.7 : 1 }}
            >
              {busy ? "Loading…" : (isLoginMode ? "Log In" : "Sign Up")} {!isLoginMode && <ChevronRight size={18} />}
            </button>
            
            {isLoginMode && (
              <button
                onClick={handleGoogleLogin}
                className="w-full py-2.5 rounded font-semibold flex items-center justify-center gap-2 transition"
                style={{ background: C.white, color: C.ink, border: `1px solid ${C.rule}`, fontFamily: F.body }}
              >
                <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
                Log in with Google
              </button>
            )}
          </div>
          
          <div className="mt-6 text-center">
            <button 
              onClick={() => {
                setIsLoginMode(!isLoginMode);
                setError("");
              }}
              className="text-sm font-medium hover:underline"
              style={{ color: C.tealDeep }}
            >
              {isLoginMode ? "Don't have an account? Sign up" : "Already have an account? Log in"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
