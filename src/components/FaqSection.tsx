"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "What does a private chef cost?",
      a: "Our multi-course tasting menus start from €85 to €135 per guest, depending on the selected curation (such as Tapas, Mar i Muntanya, or an Iberian Feast). This transparent pricing covers all ingredient sourcing, on-site cooking, plating, and a pristine kitchen cleanup. Optional wine or sommelier pairings are available upon request."
    },
    {
      q: "How many guests do you cook for?",
      a: "We specialize in intimate gatherings starting from 2 guests (such as romantic anniversary dinners) up to 20+ guests for private celebrations, family milestones, or luxury villa gatherings."
    },
    {
      q: "Which areas do you cover?",
      a: "We primarily serve Barcelona city, the surrounding metropolitan area, and coastal regions (including Sitges, the Maresme coast, and the Costa Brava). Travel to further destinations can be arranged upon request."
    },
    {
      q: "How far ahead should I book, and how is the date confirmed?",
      a: "We recommend booking at least 1 to 2 weeks in advance to secure your preferred date, though last-minute availability can occasionally be accommodated. Your date is officially secured upon agreeing to the custom menu and settling a standard 30% deposit."
    },
    {
      q: "Can you cook for allergies, children or vegetarians?",
      a: "Absolutely. During our menu planning phase, we carefully account for all dietary restrictions, severe allergies (gluten-free, nut-free, dairy-free), vegetarian/vegan preferences, and can prepare tailored children's menus so every guest enjoys a flawless meal."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-stone-100/60 border-b border-stone-200/60 scroll-mt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl text-stone-900 mt-2">Good to know</h2>
          <span className="text-lg font-semibold uppercase tracking-widest text-stone-500">Hiring a private chef in Barcelona</span>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-stone-200/80 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="w-full text-left p-6 flex justify-between items-center gap-4 hover:bg-stone-50/50 transition-colors cursor-pointer"
              >
                <span className="font-heading text-lg text-stone-900 font-medium">{faq.q}</span>
                <ChevronDown
                  size={20}
                  className={`text-stone-500 transition-transform duration-300 shrink-0 ${openIndex === idx ? 'rotate-180' : ''}`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-6 text-stone-600 text-sm leading-relaxed border-t border-stone-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
