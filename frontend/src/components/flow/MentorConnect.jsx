import React from "react";
import Mentors from "../Mentors.jsx";

export default function MentorConnect({ user, mentors, myMessages, onSendMessage }) {
  return (
    <div className="max-w-4xl mx-auto py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Connect with Mentors</h1>
        <p className="text-gray-600">Reach out to experienced entrepreneurs who can provide guidance and advice for your business ideas.</p>
      </div>
      <Mentors 
        mentors={mentors} 
        user={user} 
        onSendMessage={onSendMessage} 
      />
    </div>
  );
}
