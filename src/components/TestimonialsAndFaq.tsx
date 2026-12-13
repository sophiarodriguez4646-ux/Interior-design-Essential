import React, {useState} from 'react';
import {Plus, Minus} from 'lucide-react';
import {FAQ_ITEMS, TESTIMONIALS} from '../data/studioData';

export const TestimonialsAndFaq: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      aria-label="Client Perspectives and Studio Questions"
      className="relative w-full surface-drapery border-t border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 space-y-20">
        {/* Client Testimonials */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#9b9da3] mb-2">
                Client Perspectives
              </p>
              <h2 className="font-serif text-[34px] sm:text-[42px] leading-none font-normal text-white">
                BUILT RELATIONSHIPS
              </h2>
            </div>
            <p className="text-[12.5px] text-[#9b9da3] max-w-[340px]">
              Verified reflections from homeowners and collectors across Chelsea, Belgravia, and
              Kensington.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between p-6 bg-[#1b1c1e]/85 border border-white/10"
              >
                <p className="text-[13px] leading-[1.75] text-[#d7d8dc] mb-6">“{item.quote}”</p>
                <footer className="pt-4 border-t border-white/10">
                  <div className="text-[13px] font-medium text-white">{item.clientName}</div>
                  <div className="text-[11.5px] text-[#9b9da3] mt-0.5">
                    {item.role} · {item.projectRef}
                  </div>
                  <div className="text-[11px] text-[#b4b6bb] mt-2">{item.outcome}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div id="faq" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
          <div className="lg:col-span-4">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#9b9da3] mb-2">
              Commission Notes
            </p>
            <h2 className="font-serif text-[34px] sm:text-[42px] leading-[1.05] font-normal text-white">
              FREQUENTLY ASKED
            </h2>
            <p className="mt-4 text-[13px] leading-[1.7] text-[#b8babf]">
              Practical guidance on project timelines, London residential commissions, and
              transparent fee stewardship.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                    className="w-full flex items-center justify-between gap-6 text-left py-1 text-white hover:text-white/85 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <span className="font-serif text-[20px] sm:text-[22px] leading-snug">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-[#b4b6bb]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-[13px] leading-[1.7] text-[#b8babf]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
