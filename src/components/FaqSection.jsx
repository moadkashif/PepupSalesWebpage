import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Search, HelpCircle, MessageCircle } from "lucide-react";

// FAQ Data Categories & Questions
const faqCategories = [
  { id: "all", label: "All FAQs" },
  { id: "sfa", label: "SFA Software" },
  { id: "dms", label: "DMS & Integration" },
  { id: "pricing", label: "Pricing & Plans" },
];

const faqData = [
  {
    id: 1,
    category: "sfa",
    question: "How does PepUpSales SFA improve field team productivity?",
    answer:
      "PepUpSales automates daily beat plans, order capture, attendance tracking via AI face recognition, and route optimization. This eliminates manual data entry, reduces travel time, and ensures sales reps spend maximum time on productive outlet visits.",
  },
  {
    id: 2,
    category: "sfa",
    question: "Does the app work offline in low-connectivity areas?",
    answer:
      "Yes, the PepUpSales mobile app operates seamlessly offline. Sales reps can mark attendance, capture orders, and log visits without internet access. All data automatically syncs with the central server once connectivity is restored.",
  },
  {
    id: 3,
    category: "dms",
    question: "Which ERPs and accounting software can PepUpSales integrate with?",
    answer:
      "We offer enterprise-ready integrations with 20+ ERPs and accounting software including Tally, SAP, BUSY, Sage, Zoho, and custom REST APIs to ensure smooth two-way data exchange between field operations and your back-office systems.",
  },
  {
    id: 4,
    category: "dms",
    question: "How long does it take to deploy PepUpSales across an enterprise?",
    answer:
      "Standard deployment typically takes 1 to 3 weeks depending on the business size, custom workflows, and ERP integration requirements. Our dedicated onboarding team guides you through setup, master data upload, and team training.",
  },
  {
    id: 5,
    category: "pricing",
    question: "What pricing models do you offer for growing enterprises?",
    answer:
      "We offer flexible per-user monthly and annual subscription plans tailored to team size and required modules. Contact our sales team for a customized enterprise quote based on your operational scale.",
  },
];

const FaqSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openId, setOpenId] = useState(1); // Default open first item
  const [searchQuery, setSearchQuery] = useState("");

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  // Filtered FAQs based on category & search query
  const filteredFaqs = faqData.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="w-full bg-slate-50/50 py-10 sm:py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-[#e60000] text-xs font-extrabold tracking-widest uppercase bg-red-50 px-3.5 py-1.5 rounded-full border border-red-100/80 inline-flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" /> Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Frequently Asked <span className="text-[#e60000]">Questions</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Everything you need to know about PepUpSales, deployment, features, and integrations.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 bg-slate-200/60 p-1.5 rounded-2xl w-full sm:w-auto overflow-x-auto">
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200/80 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#e60000] focus:ring-2 focus:ring-red-500/10 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "bg-white border-[#e60000]/30 shadow-lg shadow-red-500/5 ring-1 ring-[#e60000]/20"
                      : "bg-white/80 border-slate-200/80 hover:border-slate-300 hover:bg-white shadow-sm"
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer gap-4"
                  >
                    <span
                      className={`text-base sm:text-lg font-bold transition-colors duration-200 ${
                        isOpen ? "text-[#e60000]" : "text-slate-900"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
                        isOpen
                          ? "bg-[#e60000] text-white"
                          : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 sm:px-6 pt-0 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 mt-1 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
              No matching questions found. Try adjusting your search query.
            </div>
          )}
        </div>

        {/* Bottom Support Banner */}
        {/* <div className="mt-10 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="p-3 bg-white/10 rounded-xl hidden sm:block">
              <MessageCircle className="w-6 h-6 text-[#e60000]" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-extrabold">
                Still have questions?
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Can’t find the answer you’re looking for? Speak directly to our product experts.
              </p>
            </div>
          </div>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#e60000] hover:bg-red-700 text-white font-bold text-xs tracking-wider uppercase px-6 py-3 rounded-xl transition-all duration-300 shadow-md shadow-red-600/30 whitespace-nowrap"
          >
            Get In Touch
          </a>
        </div> */}

      </div>
    </section>
  );
};

export default FaqSection;