"use client";

import { motion } from "framer-motion";

const problems = [
  {
    icon: (
      <svg className="w-8 h-8 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
      </svg>
    ),
    title: "Inconsistent Quality",
    description:
      "Support workers write in their own style. Some notes are a sentence, others miss critical details. Team leaders spend hours reviewing every shift.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
    title: "Audit Panic",
    description:
      "When the NDIS Commission requests evidence, teams scramble to rewrite months of notes into professional documentation. Every audit is a fire drill.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12c1.292 4.338 5.31 7.5 10.066 7.5.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
      </svg>
    ),
    title: "Missed Incidents",
    description:
      "A medication error buried in a messy note goes unreported. By the time someone catches it, you've already blown the Commission deadline.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Problems() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-navy text-center mb-16"
        >
          SIL Documentation Shouldn&apos;t Be This Hard
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {problems.map((p) => (
            <motion.div
              key={p.title}
              variants={itemVariants}
              className="bg-gray-50 rounded-xl p-8 border border-gray-100"
            >
              <div className="mb-4">{p.icon}</div>
              <h3 className="text-lg font-semibold text-navy mb-2">
                {p.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {p.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <blockquote className="inline-block max-w-2xl px-8 py-6 bg-blue-bg rounded-xl border-l-4 border-navy">
            <p className="text-gray-700 italic text-lg">
              &ldquo;SIL team leaders spend hours every week manually reviewing
              shift notes — time that could be spent on direct participant
              support.&rdquo;
            </p>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
