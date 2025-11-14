"use client";

import React, { useState } from 'react';

export default function NewsletterForm({ className }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // stub: replace with real submission logic
    setTimeout(() => {
      setStatus('sent');
    }, 700);
  };

  return (
    <form className={className} onSubmit={onSubmit} aria-label="Newsletter signup">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="flex-1 border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-pink-600"
        aria-label="Email address"
      />
      <button
        type="submit"
        className="rounded-md bg-pink-600 text-white px-4 py-2 font-medium hover:bg-pink-700 ml-2"
        disabled={status === 'sending' || status === 'sent'}
      >
        {status === 'sent' ? 'Sent' : 'Send me the primer'}
      </button>
    </form>
  );
}
