"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "./components/motion/Reveal";
import { fadeUp } from "./lib/motion";

export default function LandingPage() {
  return (
    <>
      {/* HERO */}
      <section className="min-h-[90vh] flex items-center bg-white">
        <div className="max-w-5xl">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-sm font-medium text-neutral-500"
          >
            Built for modern startup teams
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.05 }}
            className="mt-4 text-5xl md:text-7xl font-bold tracking-tight text-neutral-900"
          >
            Smarter software
            <br />
            spending for startups
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.15 }}
            className="mt-6 max-w-2xl text-lg text-neutral-600"
          >
            Access exclusive SaaS discounts and credits trusted by founders —
            without sales calls, contracts, or hidden pricing.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.25 }}
            className="mt-10 flex gap-4"
          >
            <Link
              href="/join"
              className="h-12 px-7 rounded-md bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 transition"
            >
              Get started
            </Link>

            <Link
              href="/deals"
              className="h-12 px-7 rounded-md border border-neutral-300 text-sm text-neutral-700 hover:bg-neutral-50 transition"
            >
              Browse deals
            </Link>
          </motion.div>
        </div>
      </section>

      {/* VALUE */}
      <section className="py-32 bg-neutral-50">
        <Reveal>
          <h2 className="text-3xl font-semibold text-neutral-900 mb-4">
            Designed for speed and clarity
          </h2>
          <p className="max-w-xl text-neutral-600">
            Everything is built to help founders move faster — from instant
            access to clear pricing and real savings.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Instant activation",
              desc: "No approvals or meetings. Activate perks immediately."
            },
            {
              title: "Founder pricing",
              desc: "Startup-friendly deals you won’t find on public sites."
            },
            {
              title: "High-quality tools",
              desc: "Only products we’d actually recommend to our own teams."
            }
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <div className="bg-white rounded-xl border border-neutral-200 p-6">
                <h3 className="font-semibold text-neutral-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-white text-center">
        <Reveal>
          <h2 className="text-4xl font-bold text-neutral-900 mb-4">
            Start saving from day one
          </h2>
          <p className="max-w-xl mx-auto text-neutral-600 mb-8">
            Join founders who reduce burn without slowing product velocity.
          </p>

          <Link
            href="/join"
            className="inline-flex items-center h-12 px-8 rounded-md bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 transition"
          >
            Join now
          </Link>
        </Reveal>
      </section>
    </>
  );
}
