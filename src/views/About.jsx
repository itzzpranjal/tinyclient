import React from "react";
import { Link } from "react-router-dom";

const pillars = [
  {
    title: "Immersive ambience",
    body: "We obsess over gradients, typography, and contrast so every post feels cinematic.",
    index: "01",
  },
  {
    title: "Collaborative pulse",
    body: "Likes and comments act like a living pulse, letting authors sense reader energy instantly.",
    index: "02",
  },
  {
    title: "Creator-first tooling",
    body: "Markdown, autosave, and instant previews mean you stay in flow instead of fighting UI.",
    index: "03",
  },
];

const stats = [
  { label: "Stories ignited", value: "12K+" },
  { label: "Community artists", value: "40K+" },
  { label: "Avg. session", value: "18 min" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#050014] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-16">
        <header className="text-center space-y-4">
          <p className="uppercase text-xs tracking-[0.6em] text-violet-200">About VioletVerse</p>
          <h1 className="text-4xl md:text-5xl font-black leading-tight">
            We redesigned blogging for night thinkers and neon dreamers.
          </h1>
          <p className="text-violet-200 max-w-3xl mx-auto">
            VioletVerse started as a weekend experiment to ditch sterile layouts. Today it is a living,
            breathing garden of stories, coded with love and lit by ultraviolet gradients.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-10 items-start">
          <div className="glass-sheen rounded-[32px] p-8 space-y-6">
            <h2 className="text-3xl font-black">Why violet?</h2>
            <p className="text-violet-100 leading-relaxed">
              Violet evokes imagination. It is the color of twilight studios, backstage passes, and midnight cafes.
              We wanted writers to feel that exact vibe when drafting — cozy yet electric.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                to="/new"
                className="accent-gradient px-6 py-3 rounded-full font-semibold shadow-xl hover:scale-[1.02]"
              >
                Start creating
              </Link>
              <Link
                to="/blogs"
                className="px-6 py-3 rounded-full border border-white/20 text-violet-100 hover:bg-white/10 transition"
              >
                Browse stories
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            {pillars.map((item) => (
              <article
                key={item.index}
                className="violet-card rounded-3xl p-6 border border-white/10 flex gap-4 items-start"
              >
                <span className="text-xs tracking-[0.5em] text-violet-200 mt-2">{item.index}</span>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-violet-100">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-sheen rounded-3xl p-6 text-center">
              <p className="text-4xl font-black">{stat.value}</p>
              <p className="text-xs uppercase tracking-[0.4em] text-violet-200 mt-2">{stat.label}</p>
            </div>
          ))}
        </section>

        <section className="glass-sheen rounded-[32px] p-8 space-y-4">
          <h2 className="text-2xl font-black">Our mission</h2>
          <p className="text-violet-100 leading-relaxed">
            Keep writers in flow, keep readers enchanted. We ship playful features fast, guard accessibility, and keep
            the platform open enough for tinkering. VioletVerse is more than a rebrand — it is a pledge to treat
            storytelling as art.
          </p>
        </section>
      </div>
    </div>
  );
}