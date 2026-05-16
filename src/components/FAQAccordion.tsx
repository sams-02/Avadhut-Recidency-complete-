import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../i18n/LanguageContext";

const faqs = [
  {
    question: "How far is Swami Samarth Mandir from the residency?",
    answer: "The main Swami Samarth Mandir is approximately 2 km away from Avadhut Residency. It takes about 5-10 minutes by auto-rickshaw or car."
  },
  {
    question: "What are the check-in and check-out timings?",
    answer: "Our standard check-in time is 12:00 PM and check-out time is 10:00 AM. Early check-in or late check-out is subject to availability."
  },
  {
    question: "Do you provide hot water 24/7?",
    answer: "Yes, we have 24/7 solar and geyser hot water facilities available in all our rooms."
  },
  {
    question: "Is parking safe and available?",
    answer: "Yes, we provide ample free and secure parking space for all our guests directly on the premises."
  },
  {
    question: "Do you serve food or have an in-house restaurant?",
    answer: "Yes, we have an in-house pure vegetarian restaurant serving delicious, hygienic meals and refreshments for our guests."
  },
  {
    question: "What is your cancellation policy?",
    answer: "Cancellations made 24 hours before check-in are fully refundable."
  }
];

export function FAQAccordion() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="border border-border rounded-xl bg-surface overflow-hidden transition-colors hover:border-accent-primary/30">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
          >
            <span className="font-medium text-lg text-text-primary">{t(faq.question)}</span>
            <ChevronDown 
              className={`w-5 h-5 text-accent-primary transition-transform duration-300 flex-shrink-0 ml-4 ${openIndex === index ? 'rotate-180' : ''}`} 
            />
          </button>
          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              >
                <div className="px-6 pb-5 text-text-secondary leading-relaxed">
                  {t(faq.answer)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
