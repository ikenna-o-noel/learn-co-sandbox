"use client";

import { useState } from "react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How quickly can I deploy an AI agent?",
      answer: "Most teams deploy their first AI agent within 24 hours using our quickstart templates and comprehensive documentation.",
    },
    {
      question: "What LLM providers do you support?",
      answer: "We support OpenAI, Anthropic, Google, Cohere, and all major open-source models. You can switch between providers without changing your code.",
    },
    {
      question: "Is my data secure?",
      answer: "Yes. We're SOC 2 Type II certified, GDPR compliant, and offer enterprise features like SSO, audit logs, and on-premise deployment.",
    },
    {
      question: "Can I use my own infrastructure?",
      answer: "Absolutely. We offer cloud, hybrid, and on-premise deployment options to meet your security and compliance requirements.",
    },
    {
      question: "What kind of support do you provide?",
      answer: "We offer documentation, community support, and dedicated enterprise support with custom SLAs for production deployments.",
    },
  ];

  return (
    <section className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-5xl">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg border border-gray-800 bg-gray-950"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-gray-900"
              >
                <span className="text-lg font-semibold">{faq.question}</span>
                <span className="text-2xl text-purple-400">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className="border-t border-gray-800 p-6 text-gray-400">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
