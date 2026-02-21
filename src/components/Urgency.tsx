"use client";

import { motion } from "framer-motion";

export default function Urgency() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber to-amber-dark">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-amber-100 font-medium text-sm mb-3 tracking-wide uppercase">
            Less than 5 months away
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            July 1, 2026: Mandatory SIL Registration
          </h2>
          <p className="text-amber-50 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            All SIL providers must register with the NDIS Commission. New
            Practice Standards demand stronger evidence of service quality.
            Start building audit-ready documentation habits now — before the
            deadline.
          </p>
          <a
            href="mailto:peter@silevidence.com.au?subject=Getting%20Audit%20Ready"
            className="inline-flex items-center px-8 py-3 text-base font-semibold text-amber-dark bg-white rounded-full hover:bg-amber-50 transition-colors"
          >
            Get Audit-Ready
          </a>
        </motion.div>
      </div>
    </section>
  );
}
