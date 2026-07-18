// Thin fetch wrapper around the EntreSkill-Hub backend REST API.
// Dev server proxies /api -> http://localhost:4000 (see vite.config.js).

const API_BASE = import.meta.env.VITE_API_URL || "";

async function request(method, url, body) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  
  const token = localStorage.getItem("token");
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${url}`, {
    method,
    headers: Object.keys(headers).length > 0 ? headers : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const err = await res.json();
      if (err.error) message = err.error;
    } catch {
      /* ignore parse errors */
    }
    throw new Error(message);
  }
  return res.json();
}

export const api = {
  // reference data
  getSkills: () => request("GET", "/api/skills"),
  getIdeas: () => request("GET", "/api/ideas"),
  getIdea: (id) => request("GET", `/api/ideas/${id}`),

  // auth
  login: async (name, email, phone, password) => {
    const data = await request("POST", "/api/auth/login", { name, email, phone, password });
    if (data.token) localStorage.setItem("token", data.token);
    return data.user;
  },
  register: async (name, email, phone, role, password) => {
    const data = await request("POST", "/api/auth/register", { name, email, phone, role, password });
    if (data.token) localStorage.setItem("token", data.token);
    return data.user;
  },
  logout: () => {
    localStorage.removeItem("token");
  },
  getMe: () => request("GET", "/api/auth/me"),

  // profile
  getProfile: (username) => request("GET", `/api/profile/${username}`),
  saveProfile: (username, skills) => request("PUT", `/api/profile/${username}`, { skills }),

  // bookmarks
  getBookmarks: (username) => request("GET", `/api/bookmarks/${username}`),
  toggleBookmark: (username, ideaId) => request("POST", `/api/bookmarks/${username}/toggle`, { ideaId }),

  // progress
  getProgress: (username) => request("GET", `/api/progress/${username}`),
  toggleStep: (username, ideaId, stepKey) => request("POST", `/api/progress/${username}/toggle`, { ideaId, stepKey }),

  // mentors
  getMentors: () => request("GET", "/api/mentors"),
  getMentorProfile: (username) => request("GET", `/api/mentorprofile/${username}`),
  saveMentorProfile: (username, profile) => request("PUT", `/api/mentorprofile/${username}`, profile),
  getMentees: (mentorUsername) => request("GET", `/api/mentees/${mentorUsername}`),

  // messages
  getMessages: (mentorUsername) => request("GET", `/api/messages/${mentorUsername}`),
  sendMessage: (mentorUsername, from, text, ideaId) => request("POST", `/api/messages/${mentorUsername}`, { from, text, ideaId }),
  replyToMessage: (mentorUsername, messageId, reply) => request("PUT", `/api/messages/${mentorUsername}/${messageId}/reply`, { reply }),

  // admin
  getAdminOverview: () => request("GET", "/api/admin/overview"),
  verifyMentor: (username) => request("POST", `/api/admin/mentors/${username}/verify`),
  approveResource: (mentorUsername, resourceId, approved) => request("POST", `/api/admin/resources/${mentorUsername}/${resourceId}/approve`, { approved }),

  // feedback
  submitFeedback: (text) => request("POST", "/api/feedback", { text }),

  // resources
  getApprovedResources: () => request("GET", "/api/resources"),
};
