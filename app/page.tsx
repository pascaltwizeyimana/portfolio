'use client';

import { motion } from 'framer-motion';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Chat', href: '/chat' },
  { label: 'Contact', href: '#contact-details' },
];

const skills = [
  'Node.js',
  'React.js',
  'Vue.js',
  'Tailwind CSS',
  'CSS',
  'Python',
  'HTML',
  'Solidity',
];

const interests = ['Cybersecurity basics', 'Networking fundamentals', 'Photography', 'Videography', 'Basketball'];

const projects = [
  {
    title: 'Rwanda Dev Court',
    description: 'A developer portfolio platform built with Next.js, TypeScript, Tailwind, and Framer Motion.',
  },
  {
    title: 'Game Day UI',
    description: 'Basketball-themed UI featuring bold gradients, glassmorphism, and motion interactions.',
  },
  {
    title: 'Secure Build Stack',
    description: 'Modern full-stack tools for frontend, backend, and smart contract development.',
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-transparent text-slate-100">
      <div className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-orange-200">
            <span className="rounded-full bg-orange-500/10 px-3 py-1 text-orange-300">Kobscall</span>
            <span>Dev Court</span>
          </div>
          <nav className="hidden gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group inline-flex items-center gap-1 text-slate-200 transition duration-200 hover:text-orange-200 hover:underline focus:outline-none focus:ring-2 focus:ring-orange-400/30"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact-details"
            className="rounded-full border border-orange-400/20 bg-gradient-to-r from-orange-500/10 via-orange-400/15 to-yellow-200/10 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-orange-500/20 transition duration-200 hover:from-orange-400 hover:to-yellow-300 hover:brightness-110"
          >
            Hire Me
          </a>
        </div>
        <div className="flex flex-wrap gap-3 border-t border-white/10 px-6 pb-4 pt-3 text-sm text-slate-300 md:hidden">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="rounded-full bg-slate-900/80 px-3 py-2 transition hover:bg-orange-500/15 hover:text-orange-200">
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden px-6 pt-24 pb-10 sm:px-10 lg:px-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.18),transparent_16%),radial-gradient(circle_at_bottom,_rgba(251,146,60,0.12),transparent_20%)]" />
        <div className="relative mx-auto max-w-7xl">
          <motion.section
            id="home"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="mb-16 rounded-[2rem] border border-orange-400/20 bg-slate-950/95 p-10 shadow-[0_0_90px_rgba(249,115,22,0.18)] backdrop-blur-xl"
          >
            <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:items-center">
              <div className="space-y-6">
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Software Developer & Basketball Player
                </h1>
                <p className="max-w-3xl text-slate-300 sm:text-lg">
                  Expert in Node.js, React.js, Vue.js, Tailwind, CSS, Python, HTML, and Solidity. Basic cybersecurity and networking knowledge with a passion for photography, videography, and the court.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {interests.map((item) => (
                    <span key={item} className="rounded-full border border-orange-500/15 bg-slate-900/70 px-3 py-1 text-xs uppercase tracking-[0.35em] text-orange-200">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-3xl border border-orange-500/15 bg-gradient-to-br from-orange-500/10 via-slate-900/70 to-orange-500/10 p-4 shadow-[0_20px_50px_-30px_rgba(249,115,22,0.6)] transition duration-300 hover:-translate-y-0.5">
                    <p className="text-sm uppercase tracking-[0.3em] text-orange-300/80">Email</p>
                    <p className="mt-2 font-semibold text-white">kobscall@gmail.com</p>
                  </div>
                  <div className="rounded-3xl border border-orange-500/15 bg-gradient-to-br from-orange-500/10 via-slate-900/70 to-orange-500/10 p-4 shadow-[0_20px_50px_-30px_rgba(249,115,22,0.6)] transition duration-300 hover:-translate-y-0.5">
                    <p className="text-sm uppercase tracking-[0.3em] text-orange-300/80">Location</p>
                    <p className="mt-2 font-semibold text-white">Rwanda</p>
                  </div>
                  <div className="rounded-3xl border border-orange-500/15 bg-gradient-to-br from-orange-500/10 via-slate-900/70 to-orange-500/10 p-4 shadow-[0_20px_50px_-30px_rgba(249,115,22,0.6)] transition duration-300 hover:-translate-y-0.5">
                    <p className="text-sm uppercase tracking-[0.3em] text-orange-300/80">Phone</p>
                    <p className="mt-2 font-semibold text-white">0795810597</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-orange-400/20 bg-orange-500/5 p-8 shadow-[0_0_60px_rgba(249,115,22,0.16)]">
                <div className="space-y-5">
                  <div className="flex items-center justify-between rounded-3xl bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
                    <span>Performance</span>
                    <span className="rounded-full bg-orange-500/15 px-3 py-1 text-orange-200">Court mode</span>
                  </div>
                  <div className="rounded-3xl border border-orange-500/15 bg-gradient-to-br from-orange-500/10 via-slate-900/70 to-orange-500/10 p-5 shadow-[0_20px_50px_-30px_rgba(249,115,22,0.5)] transition duration-300 hover:-translate-y-0.5">
                    <p className="text-sm uppercase tracking-[0.3em] text-orange-300/75">Profile</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">Kobscall</h2>
                    <p className="mt-3 text-slate-300">A developer building modern applications with strong frontend, backend, and blockchain capabilities, fueled by basketball energy.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <section id="about" className="mb-16 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-orange-500/20 bg-slate-950/90 p-8 shadow-[0_0_60px_rgba(249,115,22,0.12)] backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-orange-300/70">About me</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Built for modern developer storytelling</h2>
              <p className="mt-4 text-slate-300">
                My name is Pascal TWIZEYIMANA. I combine software development, cybersecurity awareness, networking fundamentals, and creative media to deliver polished, responsive digital experiences with basketball drive.
              </p>
            </div>
            <div className="rounded-[2rem] border border-orange-500/20 bg-slate-950/90 p-8 shadow-[0_0_60px_rgba(249,115,22,0.12)] backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-orange-300/70">Ballers mindset</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Fast. Focused. Results-driven.</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-orange-500/15 bg-slate-900/70 p-4 text-slate-200">Consistency</div>
                <div className="rounded-3xl border border-orange-500/15 bg-slate-900/70 p-4 text-slate-200">Precision</div>
                <div className="rounded-3xl border border-orange-500/15 bg-slate-900/70 p-4 text-slate-200">Team play</div>
                <div className="rounded-3xl border border-orange-500/15 bg-slate-900/70 p-4 text-slate-200">Performance</div>
              </div>
            </div>
          </section>

          <section id="services" className="mb-16 rounded-[2rem] border border-orange-400/20 bg-slate-950/90 p-8 shadow-[0_0_60px_rgba(249,115,22,0.12)] backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-300/70">Services</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">What I deliver</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {['Web apps', 'UI design', 'Backend APIs', 'Smart contracts', 'Cyber basics', 'Media assets'].map((service) => (
                <div key={service} className="rounded-3xl border border-orange-500/15 bg-gradient-to-br from-orange-500/10 via-slate-900/70 to-orange-500/10 p-5 text-slate-200 shadow-[0_20px_50px_-35px_rgba(249,115,22,0.55)] transition duration-300 hover:-translate-y-1 hover:border-orange-400/40 hover:shadow-lg">
                  <h3 className="text-lg font-semibold text-white">{service}</h3>
                </div>
              ))}
            </div>
          </section>

          <section id="portfolio" className="mb-16 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project.title} className="rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-orange-500/5 via-slate-950/70 to-orange-500/10 p-6 shadow-[0_0_50px_rgba(249,115,22,0.16)] transition duration-300 hover:-translate-y-1 hover:border-orange-400/40 hover:shadow-orange-500/20">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-4 text-slate-300">{project.description}</p>
              </div>
            ))}
          </section>

          <section id="contact-details" className="mb-16 grid gap-6 lg:grid-cols-3">
            <div className="rounded-[2rem] border border-orange-400/20 bg-slate-950/90 p-8 shadow-[0_0_60px_rgba(249,115,22,0.12)] backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-orange-300/70">Contact details</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Get in touch</h2>
              <p className="mt-4 text-slate-300">Reach out for development work, collaborations, or basketball-inspired design projects.</p>
            </div>
            <div className="rounded-[2rem] border border-orange-400/20 bg-slate-950/90 p-8 shadow-[0_0_60px_rgba(249,115,22,0.12)] backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-orange-300/70">Email</p>
              <p className="mt-4 text-xl font-semibold text-white">kobscall@gmail.com</p>
            </div>
            <div className="rounded-[2rem] border border-orange-400/20 bg-slate-950/90 p-8 shadow-[0_0_60px_rgba(249,115,22,0.12)] backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-orange-300/70">Phone</p>
              <p className="mt-4 text-xl font-semibold text-white">0795810597</p>
              <p className="mt-4 text-slate-300">Location: Rwanda</p>
            </div>
          </section>

          <section id="chat" className="mb-16 rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-orange-500/10 via-slate-950/80 to-orange-500/10 p-8 shadow-[0_0_60px_rgba(249,115,22,0.12)] backdrop-blur-xl transition duration-300 hover:-translate-y-1">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-300/70">Chat page</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Send me a message</h2>
            <p className="mt-4 text-slate-300">Use this page to send a message straight to my email. I’ll review every message and respond as soon as possible.</p>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-orange-500/15 bg-slate-900/70 p-6 text-slate-200">
                <p className="text-sm uppercase tracking-[0.3em] text-orange-300/70">Email</p>
                <p className="mt-3 text-lg font-semibold text-white">kobscall@gmail.com</p>
                <p className="mt-4 text-slate-400">Subject line, message body, and contact info will be sent directly to the configured inbox.</p>
              </div>
              <div className="rounded-3xl border border-orange-500/15 bg-slate-900/70 p-6 text-slate-200">
                <p className="text-sm uppercase tracking-[0.3em] text-orange-300/70">Court-ready support</p>
                <ul className="mt-4 space-y-3 text-slate-300">
                  <li>• Feature requests</li>
                  <li>• Collaboration inquiries</li>
                  <li>• Design or portfolio feedback</li>
                  <li>• Bug reports and improvements</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
