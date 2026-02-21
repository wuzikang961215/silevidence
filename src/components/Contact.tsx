"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
            Ready to See It With Your Own Notes?
          </h2>
          <p className="text-gray-600 text-lg mb-10 max-w-xl mx-auto">
            Send us a real shift note and we&apos;ll run it through Evidence AI
            — free, no obligation. See the output before you commit to anything.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:peter@silevidence.com.au?subject=Demo%20Request"
              className="inline-flex items-center px-8 py-3 text-base font-semibold text-white bg-navy rounded-full hover:bg-navy-light transition-colors"
            >
              Book a 15-Minute Demo
            </a>
            <span className="text-gray-400">or</span>
            <a
              href="mailto:peter@silevidence.com.au"
              className="text-navy font-medium hover:underline text-lg"
            >
              peter@silevidence.com.au
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
