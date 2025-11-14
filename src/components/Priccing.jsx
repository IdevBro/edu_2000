import React from "react";

const plans = [
  {
    title: "Free Plan",
    price: "$0",
    period: "/month",
    features: [
      "Access to selected free courses.",
      "Limited course materials and resources.",
      "Basic community support.",
      "No certification upon completion.",
      "Ad-supported platform.",
    ],
    unavailable: [
      "Access to exclusive Pro Plan community forums.",
      "Early access to new courses and updates.",
    ],
  },
  {
    title: "Pro Plan",
    price: "$79",
    period: "/month",
    features: [
      "Unlimited access to all courses.",
      "Unlimited course materials and resources.",
      "Priority support from instructors.",
      "Course completion certificates.",
      "Ad-free experience.",
      "Access to exclusive Pro Plan community forums.",
      "Early access to new courses and updates.",
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="bg-white py-20 rounded-[12px] my-[100px]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="border rounded-2xl shadow-sm p-6 flex flex-col justify-between"
          >
            
            <div>
              <div className="text-center mb-6">
                <h3 className="text-lg font-medium text-gray-700 bg-[#FFF7EB] inline-block px-6 py-2 rounded-md">
                  {plan.title}
                </h3>
                <h2 className="text-5xl font-bold text-gray-900 mt-4">
                  {plan.price}
                  <span className="text-base font-normal text-gray-500">
                    {plan.period}
                  </span>
                </h2>
              </div>

              
              <div>
                <h4 className="text-gray-900 font-semibold mb-4">
                  Available Features
                </h4>
                <ul className="space-y-3">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <span className="text-green-500">✔</span> {f}
                    </li>
                  ))}
                  {plan.unavailable &&
                    plan.unavailable.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-400">
                        <span className="text-gray-400">✖</span> {f}
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            
            <button className="mt-8 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-md">
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
