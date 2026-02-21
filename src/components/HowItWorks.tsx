"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "1",
    title: "Paste",
    description:
      "Copy any shift note — however messy — into Evidence AI. No special format needed.",
  },
  {
    num: "2",
    title: "Transform",
    description:
      "Our AI engine converts it into audit-ready documentation in seconds. Every output is mapped to NDIS Practice Standards.",
  },
  {
    num: "3",
    title: "Act",
    description:
      "Get your evidence document, review flagged incidents, and know your Commission reporting deadlines.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-navy text-center mb-16"
        >
          Up and Running in Minutes
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[16.67%] right-[16.67%] h-0.5 bg-gray-200" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center relative"
            >
              <div className="w-16 h-16 rounded-full bg-navy text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6 relative z-10">
                {step.num}
              </div>
              <h3 className="text-xl font-semibold text-navy mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12 text-gray-500 text-sm max-w-xl mx-auto"
        >
          Your support workers change nothing about how they write. Evidence AI
          works with whatever you&apos;ve got.
        </motion.p>
      </div>
    </section>
  );
}
