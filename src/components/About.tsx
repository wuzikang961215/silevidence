"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-bg">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-8">
            About Evidence AI
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Evidence AI was built by professionals with Big 4 consulting and
            compliance technology backgrounds. We&apos;ve seen firsthand how much
            time gets wasted turning messy documentation into audit-ready
            evidence — and we knew there had to be a better way. Evidence AI is
            purpose-built for the unique compliance requirements of Australian
            SIL providers, designed to work with the reality of frontline
            support work, not against it.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
