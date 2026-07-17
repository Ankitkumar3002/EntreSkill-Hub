import React, { useState } from "react";
import { Hammer, ArrowRight, BookOpen, Compass, Map, Twitter, Facebook, Instagram, Linkedin, Mail, Phone, Menu, X } from "lucide-react";
import { C, F } from "../theme.js";

export default function Home({ onGetStarted, user, onLogout, onNavigate }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const handleNav = (path) => {
    if (user && onNavigate) {
      onNavigate(path);
    } else {
      onGetStarted("login");
    }
  };
  return (
    <div className="min-h-screen flex flex-col" style={{ background: C.paper, fontFamily: F.body }}>
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4" style={{ background: C.tealDeep }}>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: C.mustard }}>
              <Hammer size={16} color={C.white} />
            </div>
            <span className="font-bold text-xl" style={{ fontFamily: F.display, color: C.white }}>
              EntreSkill-Hub
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold" style={{ color: C.white }}>
            <button onClick={() => handleNav("/")} className="hover:opacity-80 transition-opacity">Home</button>
            <button onClick={() => handleNav("/flow/skills")} className="hover:opacity-80 transition-opacity">Select Skills</button>
            <button onClick={() => handleNav("/flow/ideas")} className="hover:opacity-80 transition-opacity">Recommendations</button>
            <button onClick={() => handleNav("/flow/roadmap")} className="hover:opacity-80 transition-opacity">Roadmap</button>
            <button onClick={() => handleNav("/flow/training")} className="hover:opacity-80 transition-opacity">Training</button>
            <button onClick={() => handleNav("/flow/progress")} className="hover:opacity-80 transition-opacity">Progress</button>
            <button onClick={() => handleNav("/flow/mentors")} className="hover:opacity-80 transition-opacity">Mentors</button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <div className="relative">
              <div 
                className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold" style={{ background: C.white, color: C.tealDeep }}>
                  {user.displayName?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-semibold hidden sm:inline" style={{ color: C.white }}>{user.displayName}</span>
              </div>
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 z-50 border" style={{ background: C.white, borderColor: C.rule }}>
                  <button 
                    onClick={() => { setShowProfileMenu(false); handleNav("/flow/skills"); }}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100" style={{ color: C.ink }}
                  >
                    Profile
                  </button>
                  <button 
                    onClick={() => { setShowProfileMenu(false); onLogout(); }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                onClick={() => onGetStarted("login")}
                className="text-sm font-semibold transition hover:opacity-80 hidden sm:block"
                style={{ color: C.white }}
              >
                Log In
              </button>
              <button
                onClick={() => onGetStarted("signup")}
                className="px-4 py-2 rounded text-sm font-semibold transition hover:opacity-90 hidden sm:block"
                style={{ background: C.mustard, color: C.white }}
              >
                Sign Up
              </button>
            </>
          )}
          <button 
            className="md:hidden flex items-center justify-center transition hover:opacity-80 ml-2" 
            style={{ color: C.white }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute w-full left-0 shadow-lg z-40 border-t" style={{ top: '64px', background: C.white, borderColor: C.rule }}>
          <div className="flex flex-col px-6 py-4 gap-4 text-sm font-semibold" style={{ color: C.ink }}>
            <button onClick={() => { setIsMobileMenuOpen(false); handleNav("/"); }} className="text-left w-full hover:text-teal-600">Home</button>
            <button onClick={() => { setIsMobileMenuOpen(false); handleNav("/flow/skills"); }} className="text-left w-full hover:text-teal-600">Select Skills</button>
            <button onClick={() => { setIsMobileMenuOpen(false); handleNav("/flow/ideas"); }} className="text-left w-full hover:text-teal-600">Recommendations</button>
            <button onClick={() => { setIsMobileMenuOpen(false); handleNav("/flow/roadmap"); }} className="text-left w-full hover:text-teal-600">Roadmap</button>
            <button onClick={() => { setIsMobileMenuOpen(false); handleNav("/flow/training"); }} className="text-left w-full hover:text-teal-600">Training</button>
            <button onClick={() => { setIsMobileMenuOpen(false); handleNav("/flow/progress"); }} className="text-left w-full hover:text-teal-600">Progress</button>
            <button onClick={() => { setIsMobileMenuOpen(false); handleNav("/flow/mentors"); }} className="text-left w-full hover:text-teal-600">Mentors</button>
            {!user && (
              <div className="flex gap-4 mt-2 pt-4 border-t" style={{ borderColor: C.rule }}>
                <button onClick={() => { setIsMobileMenuOpen(false); onGetStarted("login"); }} className="flex-1 py-2 text-center border rounded transition" style={{ borderColor: C.tealDeep, color: C.tealDeep }}>Log In</button>
                <button onClick={() => { setIsMobileMenuOpen(false); onGetStarted("signup"); }} className="flex-1 py-2 text-center rounded text-white transition" style={{ background: C.tealDeep }}>Sign Up</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="flex-1 flex flex-col md:flex-row items-center justify-center px-6 py-12 md:py-20 gap-10 max-w-6xl mx-auto w-full">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: F.display, color: C.ink }}>
              Turn the skills you have into the business you want.
            </h1>
            <p className="text-lg mb-8 max-w-lg mx-auto md:mx-0" style={{ color: C.inkSoft }}>
              Whether you are a tailor, a chef, or a digital creator, EntreSkill-Hub gives you the roadmap, resources, and mentorship to launch your micro-business.
            </p>
            <button
              onClick={() => onGetStarted(user ? "login" : "signup")}
              className="px-8 py-3 rounded text-lg font-bold flex items-center gap-2 mx-auto md:mx-0 transition hover:opacity-90"
              style={{ background: C.tealDeep, color: C.white }}
            >
              Get Started for Free <ArrowRight size={20} />
            </button>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-full relative mx-auto">
            <img
              src="/hero_maker.png"
              alt="An artisan working passionately on their craft"
              className="w-full h-auto rounded-lg shadow-xl object-cover"
              style={{ border: `4px solid ${C.white}`, aspectRatio: '4/3' }}
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg flex items-center gap-3 hidden md:flex" style={{ background: C.card, border: `1px solid ${C.rule}` }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: C.mustard }}>
                <Hammer size={20} color={C.white} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: C.mustardDeep, fontFamily: F.mono }}>New Milestone</p>
                <p className="text-sm font-semibold" style={{ color: C.ink }}>First order completed!</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="services" className="px-6 py-16" style={{ background: C.card, borderTop: `1px solid ${C.rule}` }}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: F.display, color: C.ink }}>How EntreSkill-Hub helps you grow</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 rounded-lg" style={{ background: C.white, border: `1px solid ${C.rule}` }}>
                <Compass size={32} className="mb-4" style={{ color: C.mustard }} />
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: F.display, color: C.ink }}>Discover Ideas</h3>
                <p className="text-sm" style={{ color: C.inkSoft }}>Match your existing skills to profitable micro-business ideas curated by experts.</p>
              </div>
              <div className="p-6 rounded-lg" style={{ background: C.white, border: `1px solid ${C.rule}` }}>
                <Map size={32} className="mb-4" style={{ color: C.mustard }} />
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: F.display, color: C.ink }}>Follow Roadmaps</h3>
                <p className="text-sm" style={{ color: C.inkSoft }}>Get step-by-step checklists covering legal setup, marketing, and cost estimation.</p>
              </div>
              <div className="p-6 rounded-lg" style={{ background: C.white, border: `1px solid ${C.rule}` }}>
                <BookOpen size={32} className="mb-4" style={{ color: C.mustard }} />
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: F.display, color: C.ink }}>Find Mentors</h3>
                <p className="text-sm" style={{ color: C.inkSoft }}>Connect with experienced entrepreneurs who have already walked the path you are on.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-6 py-12 text-center md:text-left" style={{ background: C.tealDeep, color: C.white }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <Hammer size={24} color={C.mustard} />
              <span className="font-bold text-2xl" style={{ fontFamily: F.display }}>EntreSkill-Hub</span>
            </div>
            <p className="text-sm mb-6 max-w-sm mx-auto md:mx-0" style={{ color: "#CDE3DF" }}>
              Empowering individuals to turn their everyday skills into thriving micro-businesses through structured roadmaps, resources, and expert mentorship.
            </p>
            <div className="flex justify-center md:justify-start gap-4" style={{ color: C.mustard }}>
              <a href="https://x.com/AnkitKumardh5" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity"><Twitter size={20} /></a>
              <a href="https://www.linkedin.com/in/ankit-kumar-970839367" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity"><Linkedin size={20} /></a>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4" style={{ fontFamily: F.display }}>Quick Links</h3>
            <div className="flex flex-col gap-2 text-sm" style={{ color: "#CDE3DF" }}>
              <a href="#" className="hover:underline hover:text-white">About Us</a>
              <a href="#" className="hover:underline hover:text-white">Our Mentors</a>
              <a href="#" className="hover:underline hover:text-white">Success Stories</a>
              <a href="#" className="hover:underline hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:underline hover:text-white">Terms of Service</a>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4" style={{ fontFamily: F.display }}>Contact Us</h3>
            <div className="flex flex-col gap-3 text-sm" style={{ color: "#CDE3DF" }}>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Mail size={16} color={C.mustard} />
                <span>support@entreskillhub.com</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Phone size={16} color={C.mustard} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
                <Map size={16} color={C.mustard} />
                <span className="text-left">123 Innovation Drive,<br />Tech City, TC 90210</span>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-teal-700/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm" style={{ color: "#CDE3DF" }}>
          <div>&copy; {new Date().getFullYear()} EntreSkill-Hub Platform. All rights reserved.</div>
          <div className="flex gap-4">
            <span>Built with passion for micro-entrepreneurs.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
