"use client";

import { motion } from "framer-motion";

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-navy mb-12"
        >
          Simple Pricing for SIL Providers
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 sm:p-10 text-left"
        >
          <h3 className="text-2xl font-bold text-navy mb-2">Early Access</h3>
          <p className="text-gray-600 mb-6">
            We&apos;re working with a small group of SIL providers to refine
            Evidence AI. Early access partners get:
          </p>
          <ul className="space-y-3 mb-8">
            {[
              "Free trial with your real shift notes",
              "Priority access to new features",
              "Direct input into product development",
              "Locked-in early pricing when we launch",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
          <div className="text-center">
            <a
              href="mailto:peter@silevidence.com.au?subject=Early%20Access%20Application"
              className="inline-flex items-center px-8 py-3 text-base font-semibold text-white bg-navy rounded-full hover:bg-navy-light transition-colors"
            >
              Apply for Early Access
            </a>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 text-sm text-gray-500"
        >
          Questions about pricing?{" "}
          <a
            href="mailto:peter@silevidence.com.au?subject=Pricing%20Question"
            className="text-navy font-medium hover:underline"
          >
            Get in touch
          </a>{" "}
          — we&apos;re happy to chat.
        </motion.p>
      </div>
    </section>
  );
}
