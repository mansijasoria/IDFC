import React, { useState } from 'react';
import {
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  FileText,
  Calculator,
  MessageSquare,
  CheckCircle2,
  Clock,
  ArrowRight,
} from 'lucide-react';

interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: 'f1',
    category: 'Eligibility',
    question: 'Who is eligible for IDFC FIRST UDAAN professional loans?',
    answer: 'Qualified and practicing medical doctors (MBBS, MD, MS, BDS, MDS), practicing Chartered Accountants with active ICAI Certificate of Practice, Company Secretaries, and architects with recognized council licensure.',
  },
  {
    id: 'f2',
    category: 'Loan Terms',
    question: 'What is the maximum loan amount and tenure available?',
    answer: 'Under the simplified digital journey, indicative pre-qualified loans are available from ₹5 Lakh up to ₹30 Lakh, with flexible repayment tenures spanning 12, 24, 36, 48, or 60 months.',
  },
  {
    id: 'f3',
    category: 'Interest & Fees',
    question: 'How is interest calculated and what are the processing charges?',
    answer: 'Interest is computed on a monthly reducing balance method. Processing fee is typically 1.00% of the sanctioned principal plus applicable 18% GST, transparently deducted from net disbursement as outlined in the Key Fact Statement.',
  },
  {
    id: 'f4',
    category: 'Repayment',
    question: 'How do monthly EMI repayments work?',
    answer: 'Monthly installments are debited automatically on your chosen cycle date (5th, 10th, or 15th) via an automated NACH e-mandate linked to your primary practice current account.',
  },
  {
    id: 'f5',
    category: 'Practice Line',
    question: 'What is UDAAN Practice Line?',
    answer: 'UDAAN Practice Line is a revolving credit facility that allows established practitioners to draw funds as needed for operational capex, paying interest only on the utilized amount.',
  },
  {
    id: 'f6',
    category: 'Disbursement',
    question: 'How quickly are loan funds disbursed after submission?',
    answer: 'Eligible pre-qualified professional loans target disbursement within 48 hours following digital mandate authorization and operational document verification.',
  },
];

export const SupportView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedFaq, setExpandedFaq] = useState<string | null>('f1');

  // Simulated in-app help message
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  const categories = ['All', 'Eligibility', 'Loan Terms', 'Interest & Fees', 'Repayment', 'Practice Line'];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCat = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticketSubject.trim() && ticketMessage.trim()) {
      setTicketSubmitted(true);
      setTicketSubject('');
      setTicketMessage('');
      setTimeout(() => setTicketSubmitted(false), 4000);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#A3172B]">
          Customer Support
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B30] tracking-tight">
          Help & Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-[#68777C]">
          Find answers about professional eligibility, loan customization, and repayment management.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search questions (e.g. EMI, interest rate, disbursement)..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm focus:ring-2 focus:ring-[#A3172B] focus:outline-none shadow-2xs"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeCategory === cat
                ? 'bg-[#A3172B] text-white shadow-2xs'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-2.5">
        {filteredFaqs.map((faq) => {
          const isOpen = expandedFaq === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs transition-all"
            >
              <button
                onClick={() => setExpandedFaq(isOpen ? null : faq.id)}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <span className="text-xs sm:text-sm font-bold text-slate-800 pr-2">
                  {faq.question}
                </span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="p-4 sm:p-5 bg-[#F7F8FA] border-t border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* In-App Simulated Help Center Contact Form */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <MessageSquare className="w-5 h-5 text-[#A3172B]" />
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#172B30]">
              Have a specific question about your practice loan?
            </h2>
            <p className="text-xs text-[#68777C]">
              Send a request to our professional banking support desk.
            </p>
          </div>
        </div>

        {ticketSubmitted ? (
          <div className="p-4 bg-[#E6F5F1] border border-[#00897B]/40 rounded-2xl flex items-center gap-2.5 text-xs font-semibold text-[#00897B]">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Thank you. Your message has been logged for our professional banking team.</span>
          </div>
        ) : (
          <form onSubmit={handleSendTicket} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Subject
              </label>
              <input
                type="text"
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                placeholder="e.g. Question regarding medical equipment dealer settlement"
                required
                className="w-full px-3.5 py-2 text-xs bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Message / Query Details
              </label>
              <textarea
                rows={3}
                value={ticketMessage}
                onChange={(e) => setTicketMessage(e.target.value)}
                placeholder="Describe your inquiry..."
                required
                className="w-full px-3.5 py-2 text-xs bg-[#F7F8FA] border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#A3172B]"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 bg-[#A3172B] hover:bg-[#850E20] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-2xs"
            >
              Submit Support Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
