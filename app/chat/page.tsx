'use client';

import { FormEvent, useState } from 'react';

export default function ChatPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSending(true);
    setStatus('Sending your message to the court...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to send message.');
      }

      setStatus('Message sent! I will review it and reply by email.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to send message.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.18),transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(248,113,113,0.14),transparent_22%),#05040f] px-6 py-24 text-slate-100 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-orange-500/20 bg-slate-950/95 p-10 shadow-[0_0_90px_rgba(249,115,22,0.18)] backdrop-blur-xl">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-orange-300/70">Chat page</p>
          <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Send a message to Pascal</h1>
          <p className="mt-4 max-w-2xl mx-auto text-slate-300">
            Use this page to send me a direct email-inbound message. I’ll read it and reply as soon as possible.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <form onSubmit={handleSubmit} className="space-y-6 rounded-[2rem] border border-orange-400/20 bg-gradient-to-br from-orange-500/10 via-slate-900/80 to-orange-500/10 p-8 shadow-[0_0_40px_rgba(249,115,22,0.12)] transition duration-300 hover:-translate-y-1">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-300">
                <span>Name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => handleChange('name', event.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition duration-200 focus:border-orange-400/70 focus:ring-2 focus:ring-orange-400/30"
                  required
                />
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                <span>Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition duration-200 focus:border-orange-400/70 focus:ring-2 focus:ring-orange-400/30"
                  required
                />
              </label>
            </div>

            <label className="space-y-2 text-sm text-slate-300">
              <span>Subject</span>
              <input
                type="text"
                value={form.subject}
                onChange={(event) => handleChange('subject', event.target.value)}
                placeholder="Project, collaboration, or question"
                className="w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition duration-200 focus:border-orange-400/70 focus:ring-2 focus:ring-orange-400/30"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-300">
              <span>Message</span>
              <textarea
                value={form.message}
                onChange={(event) => handleChange('message', event.target.value)}
                placeholder="Write your message here..."
                rows={6}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition duration-200 focus:border-orange-400/70 focus:ring-2 focus:ring-orange-400/30"
                required
              />
            </label>

            <button
              type="submit"
              disabled={isSending}
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/20 transition duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSending ? 'Sending...' : 'Send Message'}
            </button>

            {status ? <p className="text-sm text-orange-200">{status}</p> : null}
          </form>

          <div className="space-y-6 rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-orange-500/10 via-slate-900/80 to-orange-500/10 p-8 text-slate-200 shadow-[0_0_40px_rgba(249,115,22,0.12)]">
            <div className="rounded-3xl border border-orange-500/15 bg-slate-950/85 p-6 shadow-[0_0_30px_rgba(249,115,22,0.12)] transition duration-200 hover:-translate-y-1">
              <h2 className="text-xl font-semibold text-white">Why message me?</h2>
              <p className="mt-4 text-slate-300">Send project ideas, feedback, or questions directly to my inbox. I respond to serious inquiries first and keep replies clear and fast.</p>
            </div>
            <div className="rounded-3xl border border-orange-500/15 bg-slate-950/85 p-6 shadow-[0_0_30px_rgba(249,115,22,0.12)] transition duration-200 hover:-translate-y-1">
              <h3 className="font-semibold text-white">Email</h3>
              <p className="mt-2 text-slate-300">kobscall@gmail.com</p>
            </div>
            <div className="rounded-3xl border border-orange-500/15 bg-slate-950/85 p-6 shadow-[0_0_30px_rgba(249,115,22,0.12)] transition duration-200 hover:-translate-y-1">
              <h3 className="font-semibold text-white">Fast reply</h3>
              <p className="mt-2 text-slate-300">Every message is treated like a game plan. I’ll get back within 1–2 business days.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
