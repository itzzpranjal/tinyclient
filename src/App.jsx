import React from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { to: "/blogs", label: "Explore" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/login", label: "Login" },
];

const featureTiles = [
  {
    title: "Pulse Likes",
    description: "Tap to appreciate any story. Our new like engine keeps real-time counts in sync across cards and readers.",
    badge: "New",
  },
  {
    title: "Threaded Comments",
    description:
      "React, respond, and keep the conversation flowing. Comments are lightning fast and feel personable.",
    badge: "Live",
  },
  {
    title: "Creator Dashboard",
    description:
      "Rich formatting, markdown preview, and instant publishing controls wrapped inside a distraction-free studio.",
    badge: "Upgrade",
  },
];

const testimonials = [
  {
    name: "Ishitha Rao",
    title: "Travel Filmmaker",
    quote:
      "VioletVerse nails ambience. The violet glassmorphism keeps readers immersed while community features remain playful.",
    avatar: "https://randomuser.me/api/portraits/women/47.jpg",
  },
  {
    name: "Nikhil Howard",
    title: "Design Technologist",
    quote:
      "Likes + comments were the missing heartbeat. Now every release feels like a live premiere night.",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-[#050014] text-[#F5F3FF]">
      <div className="absolute inset-0 -z-10 opacity-60 blur-3xl pointer-events-none">
        <div className="w-[600px] h-[600px] bg-[#6D28D9] rounded-full absolute -top-52 -left-32" />
        <div className="w-[500px] h-[500px] bg-[#A855F7] rounded-full absolute top-10 right-0" />
      </div>

      <header className="sticky top-0 z-20 backdrop-blur-xl bg-[#050014]/80 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full accent-gradient flex items-center justify-center font-bold text-lg shadow-lg pulse-ring">
              VV
            </div>
            <div>
              <p className="text-xl font-extrabold tracking-wide">VioletVerse</p>
              <p className="text-xs text-violet-200 uppercase">Stories in ultraviolet</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm uppercase tracking-wide text-violet-100">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="hover:text-white transition">
                {link.label}
              </Link>
            ))}
            <Link
              to="/signup"
              className="px-5 py-2 rounded-full accent-gradient text-white font-semibold shadow-xl hover:scale-[1.03] transition"
            >
              Join VioletVerse
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-24">
        <section className="pt-20 lg:pt-28 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <p className="uppercase text-violet-200 tracking-[0.3em] text-xs">
              Reimagined blog universe
            </p>
            <h1 className="text-4xl lg:text-6xl font-black leading-tight">
              Stories glow brighter inside the
              <span className="text-transparent bg-clip-text accent-gradient ml-3">VioletVerse</span>
            </h1>
            <p className="text-lg text-violet-200 max-w-2xl">
              A cinematic blogging space bathed in violet gradients, real-time likes, and expressive comment
              threads. Publish in minutes, grow a loyal readership forever.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/blogs"
                className="px-8 py-3 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition font-semibold"
              >
                Explore Live Blogs
              </Link>
              <Link
                to="/new"
                className="px-8 py-3 rounded-full accent-gradient shadow-2xl hover:scale-[1.02] transition font-semibold"
              >
                Start Writing
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="violet-card rounded-2xl p-4">
                <p className="text-3xl font-black">12K+</p>
                <p className="text-sm text-violet-200 mt-1">Stories shipped</p>
              </div>
              <div className="violet-card rounded-2xl p-4">
                <p className="text-3xl font-black">98%</p>
                <p className="text-sm text-violet-200 mt-1">Creator satisfaction</p>
              </div>
              <div className="violet-card rounded-2xl p-4">
                <p className="text-3xl font-black">180</p>
                <p className="text-sm text-violet-200 mt-1">Cities connected</p>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="glass-sheen rounded-[32px] p-8 border border-violet-500/20">
              <p className="uppercase text-xs text-violet-300 tracking-[0.4em] mb-6">Immersion preview</p>
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#13072e] border border-white/5 shadow-inner">
                  <p className="text-sm text-violet-300">Live reactions</p>
                  <p className="text-2xl font-bold">+327 likes • +48 comments</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#13072e] border border-white/5">
                    <p className="text-xs uppercase tracking-wide text-violet-300">New Feature</p>
                    <p className="text-lg font-semibold mt-1">Pulse likes</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#13072e] border border-white/5">
                    <p className="text-xs uppercase tracking-wide text-violet-300">Community</p>
                    <p className="text-lg font-semibold mt-1">Threaded comments</p>
                  </div>
                </div>
                <p className="text-sm text-violet-200 leading-relaxed">
                  Everything you publish inherits the VioletVerse signature look—glassy cards, glowing headings, and
                  interactive affordances built for modern storytelling.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-24">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
            <h2 className="text-3xl font-black">Feature constellation</h2>
            <Link to="/blogs" className="text-violet-200 text-sm uppercase tracking-widest">
              see it in action →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featureTiles.map((feature) => (
              <div key={feature.title} className="violet-card rounded-3xl p-6 border border-white/10">
                <div className="text-xs uppercase tracking-[0.4em] text-violet-200">{feature.badge}</div>
                <h3 className="text-2xl font-black mt-4 mb-3">{feature.title}</h3>
                <p className="text-violet-100 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 grid lg:grid-cols-2 gap-8">
          {testimonials.map((item) => (
            <article key={item.name} className="glass-sheen rounded-3xl p-6 flex gap-4 items-start">
              <img src={item.avatar} alt={item.name} className="w-16 h-16 rounded-full object-cover border-2 border-violet-400" />
              <div>
                <p className="text-lg text-white font-semibold">{item.name}</p>
                <p className="text-xs uppercase tracking-wide text-violet-300 mb-3">{item.title}</p>
                <p className="text-sm text-violet-100">{item.quote}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-24 glass-sheen rounded-[32px] p-10 text-center">
          <p className="uppercase text-xs tracking-[0.6em] text-violet-200">
            Ready for your glow-up?
          </p>
          <h2 className="text-4xl font-black mt-4 mb-6">Rename. Restyle. Reignite.</h2>
          <p className="text-base text-violet-100 max-w-3xl mx-auto mb-8">
            VioletVerse replaces the generic orange palette with lush violets and high-contrast ink tones.
            Interact with every blog using likes and comments, giving authors instant pulse checks on their craft.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/signup" className="accent-gradient px-8 py-3 rounded-full font-semibold shadow-xl">
              Create a Violet Account
            </Link>
            <Link to="/blogs" className="px-8 py-3 rounded-full border border-white/20 font-semibold hover:bg-white/10 transition">
              Browse Stories
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 mt-12">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-violet-300 flex flex-wrap gap-4 justify-between">
          <span>© {new Date().getFullYear()} VioletVerse. Crafted with stardust.</span>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-white transition">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-white transition">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
