"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const examples = [
  {
    id: "medication",
    label: "Medication Incident",
    raw: `sarah missed her morning meds again, she was still sleeping when i came at 7. tried to wake her up but she said go away. gave meds at 9:30 instead. she was bit drowsy after. called the house manager about it. also her skin looks dry need cream maybe. she ate lunch ok.`,
    standards: [
      { code: "4.4", label: "Medication Management", color: "bg-blue-100 text-blue-800" },
      { code: "1.4", label: "Independence and Informed Choice", color: "bg-purple-100 text-purple-800" },
      { code: "2.3", label: "Risk Management", color: "bg-teal-100 text-teal-800" },
    ],
    narrative: `During the scheduled morning shift commencing at 0700 hours, support worker attended to participant Sarah T. for medication administration. Upon arrival, the participant was found to be asleep and initially declined to wake, verbally requesting to be left alone. The support worker respected the participant's expressed wishes in line with her right to autonomy while recognising the clinical importance of medication adherence.\n\nMorning medications were subsequently administered at approximately 0930 hours, representing a delay of 2.5 hours from the prescribed schedule. Following medication administration, the participant presented as mildly drowsy. The house manager was contacted and informed of the medication delay and the participant's post-medication presentation.`,
    alert: {
      type: "Medication",
      severity: "Medium",
      deadline: "Within 24 hours to management; 5 days to NDIS Commission",
    },
  },
  {
    id: "behaviour",
    label: "Behaviour Incident",
    raw: `james had a meltdown at lunch, started throwing plates and screaming. think another resident took his seat. took about 20 min to calm down. we had to guide him to his room. he hit the wall a few times. no injuries. wrote it in the book.`,
    standards: [
      { code: "2.3", label: "Risk Management", color: "bg-teal-100 text-teal-800" },
      { code: "1.5", label: "Violence and Abuse Free Environment", color: "bg-red-100 text-red-800" },
      { code: "HI.2", label: "Complex Behaviour Support", color: "bg-orange-100 text-orange-800" },
    ],
    narrative: `During the midday meal service, participant James M. exhibited significant behavioural escalation following a reported environmental trigger — another resident occupying his preferred seating position. James displayed physical agitation including throwing plates, vocalising loudly, and striking a wall surface on multiple occasions.\n\nSupport workers implemented de-escalation strategies, guiding James to his room to reduce environmental stimulation. The episode lasted approximately 20 minutes before James returned to baseline. No physical injuries were sustained by James or other residents. The incident was recorded in the house communication log.`,
    alert: {
      type: "Behaviour / Restrictive Practice (Possible)",
      severity: "High",
      deadline: "Within 24 hours to NDIS Commission",
    },
  },
];

export default function BeforeAfter() {
  const [activeExample, setActiveExample] = useState(0);
  const [activeTab, setActiveTab] = useState<"raw" | "transformed">("raw");
  const example = examples[activeExample];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-bg">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-navy">
            From This &rarr; To This, In Seconds
          </h2>
        </motion.div>

        {/* Example selector */}
        <div className="flex justify-center gap-3 mb-8">
          {examples.map((ex, i) => (
            <button
              key={ex.id}
              onClick={() => {
                setActiveExample(i);
                setActiveTab("raw");
              }}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                activeExample === i
                  ? "bg-navy text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {ex.label}
            </button>
          ))}
        </div>

        {/* Raw / Transformed toggle */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-full p-1 border border-gray-200">
            <button
              onClick={() => setActiveTab("raw")}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                activeTab === "raw"
                  ? "bg-navy text-white"
                  : "text-gray-600 hover:text-navy"
              }`}
            >
              Raw Staff Note
            </button>
            <button
              onClick={() => setActiveTab("transformed")}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                activeTab === "transformed"
                  ? "bg-navy text-white"
                  : "text-gray-600 hover:text-navy"
              }`}
            >
              Audit-Ready Evidence
            </button>
          </div>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <AnimatePresence mode="wait">
            {activeTab === "raw" ? (
              <motion.div
                key={`raw-${example.id}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  <span className="text-sm font-medium text-gray-500">
                    Raw shift note — as written by staff
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed font-mono text-sm sm:text-base">
                  {example.raw}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`transformed-${example.id}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm"
              >
                {/* Confidence badge */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                    High Confidence
                  </span>
                </div>

                {/* Practice Standard tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {example.standards.map((s) => (
                    <span
                      key={s.code}
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${s.color}`}
                    >
                      {s.code} — {s.label}
                    </span>
                  ))}
                </div>

                {/* Narrative */}
                <div className="text-gray-700 leading-relaxed text-sm sm:text-base space-y-4">
                  {example.narrative.split("\n\n").map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {/* Alert */}
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm font-semibold text-amber-800">
                    &#9888;&#65039; Reportable Incident Detected —{" "}
                    {example.alert.type} | Severity: {example.alert.severity} |
                    Deadline: {example.alert.deadline}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
