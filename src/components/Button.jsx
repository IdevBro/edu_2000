import React, { useState } from "react";

const faqs = [
  {
    question: "Can I enroll in multiple courses at once?",
    answer:
      "Absolutely! You can enroll in multiple courses simultaneously and access them at your convenience.",
  },
  {
    question: "What kind of support can I expect from instructors?",
    answer:
      "Our instructors provide support via discussion forums and Q&A sessions to ensure your learning experience is smooth.",
  },
  {
    question:
      "Are the courses self-paced or do they have specific start and end dates?",
    answer:
      "Most of our courses are self-paced, so you can start and complete them on your own schedule.",
  },
  {
    question: "Are there any prerequisites for the courses?",
    answer:
      "Some advanced courses may have prerequisites, which are clearly mentioned in the course details.",
  },
  {
    question: "Can I download the course materials for offline access?",
    answer:
      "Yes, most course materials are downloadable so you can learn anytime, anywhere.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-20 rounded-[12px]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
        
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 mb-6">
            Still you have any questions? Contact our Team via{" "}
            <span className="font-semibold text-gray-800">
              support@skillbridge.com
            </span>
          </p>
          <button className="border border-gray-300 rounded-md px-5 py-2 font-medium text-gray-700 hover:bg-gray-50 w-fit">
            See All FAQ’s
          </button>
        </div>

        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-4 cursor-pointer hover:shadow-sm transition"
              onClick={() => toggle(index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-medium text-gray-900">{faq.question}</h3>
                <span className="text-gray-500 text-xl font-bold">
                  {openIndex === index ? "✖" : "＋"}
                </span>
              </div>
              {openIndex === index && (
                <p className="text-gray-600 mt-3">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
