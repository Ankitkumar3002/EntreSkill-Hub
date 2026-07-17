const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DB_FILE = path.join(__dirname, 'db.json');

const sampleData = {
  users: {
    admin1: { username: 'admin1', role: 'admin', displayName: 'System Admin' },
    mentor1: { username: 'mentor1', role: 'mentor', displayName: 'Sarah Jenkins' },
    mentor2: { username: 'mentor2', role: 'mentor', displayName: 'David Chen' },
    learner1: { username: 'learner1', role: 'user', displayName: 'Ravi Kumar' },
    learner2: { username: 'learner2', role: 'user', displayName: 'Priya Sharma' }
  },
  profiles: {
    learner1: { skills: ['tailoring', 'digital', 'events'] },
    learner2: { skills: ['repair', 'cooking'] }
  },
  bookmarks: {
    learner1: ['boutique', 'socialmedia'],
    learner2: ['mobile_repair', 'tiffin']
  },
  progress: {
    learner1: {
      boutique: {
        "val-0": true,
        "val-1": true,
        "tools-0": true
      }
    },
    learner2: {
      tiffin: {
        "val-0": true,
        "leg-0": true
      }
    }
  },
  mentorProfiles: {
    mentor1: {
      expertise: ['tailoring', 'cooking'],
      bio: 'Over 15 years of experience running small businesses in food and boutique tailoring. Happy to help you get started!',
      experience: 'Ran my own tailoring shop for 5 years, now own a successful Tiffin delivery service.',
      verified: true,
      resources: [
        {
          id: crypto.randomUUID(),
          title: 'How to price your food products',
          url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          type: 'video',
          approved: true
        }
      ]
    },
    mentor2: {
      expertise: ['digital', 'repair'],
      bio: 'Tech enthusiast helping locals take their businesses online.',
      experience: 'Social Media Manager and Freelance repair tech.',
      verified: false,
      resources: [
        {
          id: crypto.randomUUID(),
          title: 'Basic Mobile Repair Diagnostics',
          url: 'https://example.com/repair-guide',
          type: 'article',
          approved: false
        }
      ]
    }
  },
  messages: {
    mentor1: [
      {
        id: crypto.randomUUID(),
        from: 'Ravi Kumar',
        ideaId: 'boutique',
        text: 'Hi Sarah, I am looking to start a boutique but struggling to find affordable sewing machines. Any tips?',
        date: new Date(Date.now() - 86400000).toISOString(),
        reply: 'Yes! Check out local wholesale markets or look for refurbished industrial machines online. They last much longer.'
      },
      {
        id: crypto.randomUUID(),
        from: 'Priya Sharma',
        ideaId: 'tiffin',
        text: 'How do you handle delivery logistics for Tiffin services?',
        date: new Date(Date.now() - 3600000).toISOString(),
        reply: ''
      }
    ]
  },
  feedback: [
    {
      id: crypto.randomUUID(),
      username: 'learner1',
      text: 'The roadmap for the Boutique idea is really helpful! Could you add more details about marketing?',
      date: new Date(Date.now() - 172800000).toISOString()
    }
  ]
};

fs.writeFileSync(DB_FILE, JSON.stringify(sampleData, null, 2), 'utf-8');
console.log('Successfully seeded db.json with sample data!');
