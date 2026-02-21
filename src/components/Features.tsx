"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const tabs = [
  {
    id: "documentation",
    label: "Documentation",
    image: "/screenshots/screenshot-narrative.png",
    imageAlt: "Evidence AI documentation view",
    features: [
      {
        title: "Audit-Ready Narratives",
        description:
          "Professional third-person documentation mapped to NDIS Practice Standards 2024.",
      },
      {
        title: "High Confidence Scoring",
        description:
          "Every output rated for evidence quality and completeness.",
      },
      {
        title: "Practice Standards Mapping",
        description:
          "Automatic tagging to relevant NDIS Practice Standards (4.4, 1.4, 2.3, etc.).",
      },
      {
        title: "Copy-Ready Output",
        description:
          "One click to copy the narrative into your existing systems.",
      },
    ],
  },
  {
    id: "incidents",
    label: "Incident Detection",
    image: "/screenshots/screenshot-intelligence.png",
    imageAlt: "Evidence AI incident detection view",
    features: [
      {
        title: "Automatic Flagging",
        description:
          "Detects medication errors, injuries, behavioural incidents, restrictive practices, and abuse/neglect indicators.",
      },
      {
        title: "Severity Rating",
        description:
          "Each incident classified as Low, Medium, or High severity.",
      },
      {
        title: "Commission Deadlines",
        description:
          "Specific NDIS Commission reporting timeframes for each incident type.",
      },
      {
        title: "Recommended Actions",
        description:
          "Actionable follow-up steps for each flagged risk.",
      },
    ],
  },
  {
    id: "intelligence",
    label: "Intelligence",
    image: "/screenshots/screenshot-intelligence.png",
    imageAlt: "Evidence AI intelligence dashboard",
    features: [
      {
        title: "ABC Behaviour Analysis",
        description:
          "Structured Antecedent-Behaviour-Consequence breakdowns extracted from notes.",
      },
      {
        title: "Risk Flag Dashboard",
        description:
          "Aggregated risk indicators across medication, health, behaviour, and environment.",
      },
      {
        title: "Goal Progress Tracking",
        description:
          "Automatic identification of participant goal-related activities.",
      },
      {
        title: "Pattern Detection",
        description:
          'Identifies recurring issues across multiple notes (e.g., "morning meds missed again").',
      },
    ],
  },
];

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = tabs[activeTab];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-bg">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-navy text-center mb-12"
        >
          Everything You Need for SIL Compliance
        </motion.h2>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-12">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(i)}
              className={`px-5 py-2.5 text-sm font-medium rounded-full transition-colors ${
                activeTab === i
                  ? "bg-navy text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            {/* Screenshot */}
            <div className="rounded-xl border border-gray-200 shadow-lg overflow-hidden bg-white">
              <div className="flex items-center gap-1.5 px-4 py-3 bg-gray-50 border-b border-gray-200">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <Image
                src={tab.image}
                alt={tab.imageAlt}
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </div>

            {/* Feature list */}
            <div className="space-y-6">
              {tab.features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-lg bg-navy/10 flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-navy"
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
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">{f.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {f.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
