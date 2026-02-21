"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight tracking-tight">
              Turn Messy Shift Notes into Audit-Ready Evidence
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
              Evidence AI transforms raw support worker notes into professional,
              NDIS Practice Standards-mapped documentation — and automatically
              flags reportable incidents before deadlines hit.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:peter@silevidence.com.au?subject=Demo%20Request"
                className="inline-flex items-center px-6 py-3 text-base font-semibold text-white bg-navy rounded-full hover:bg-navy-light transition-colors"
              >
                Book a Demo
              </a>
              <a
                href="#demo"
                className="inline-flex items-center px-6 py-3 text-base font-semibold text-navy border-2 border-navy rounded-full hover:bg-navy hover:text-white transition-colors"
              >
                Watch 90s Demo
              </a>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Built for Australian SIL providers · Preparing you for July 2026
              mandatory registration
            </p>
          </motion.div>

          {/* Right — product mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-xl border border-gray-200 shadow-2xl overflow-hidden bg-white">
              {/* Browser chrome */}
              <div className="flex items-center gap-1.5 px-4 py-3 bg-gray-50 border-b border-gray-200">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-4 text-xs text-gray-400 font-mono">
                  silevidence.com.au
                </span>
              </div>
              <Image
                src="/screenshots/screenshot-narrative.png"
                alt="Evidence AI audit narrative view"
                width={800}
                height={600}
                className="w-full h-auto"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
