"use client";

import { useState } from "react";

export default function FAQ() {
  const faqs = [
    {
      q: "Do you offer in-person and telehealth therapy?",
      a: "Yes. I offer in-person therapy sessions at my Santa Monica office, as well as secure telehealth sessions for clients located anywhere in California."
    },
    {
      q: "Who is a good fit for your therapy practice?",
      a: "My practice is a good fit for adults who feel overwhelmed by anxiety, burnout, trauma, or chronic stress—especially high-achieving professionals and creatives."
    },
    {
      q: "What issues do you commonly work with?",
      a: "I frequently work with anxiety, panic, trauma, burnout, perfectionism, and the lingering effects of past experiences."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-28">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl mb-12">FAQs</h2>

        <div className="space-y-6">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="border-b border-[var(--border-soft)] pb-6"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex justify-between items-center text-left text-lg md:text-xl"
              >
                <span>{item.q}</span>
                <span className="text-2xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <p className="mt-4 max-w-3xl leading-relaxed opacity-80">
                  {item.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
