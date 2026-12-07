import React from "react";
import { accentLastWords } from "@/lib/text";
import { QuoteButton } from "@/components/site/Buttons";

/** @param {{ plans: { name: string, features: string[], popular?: boolean }[] }} props */
export default function PricingPlans({ plans }) {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {plans.map((plan) => (
        <article key={plan.name} className="overflow-hidden rounded-lg shadow-lg">
          <div className="relative overflow-hidden bg-navy py-10 text-center text-white">
            {plan.popular && (
              <span className="absolute -right-12 top-6 w-44 rotate-40 bg-white py-[3px] text-center text-[15px] text-navy poppins-semibold">
                HOT
              </span>
            )}
            <h2 className="text-[30px]">{accentLastWords(plan.name)}</h2>
            <h3 className="mt-2 text-[30px] text-sage">Custom Quote</h3>
          </div>
          <div className="bg-gray-100 py-10 text-center">
            <ul>
              {plan.features.map((feature) => (
                <li key={feature} className="px-6 py-[5px] text-navy poppins-medium">
                  {feature}
                </li>
              ))}
            </ul>
            <QuoteButton label="Get a Quote" className="mt-8" />
          </div>
        </article>
      ))}
    </div>
  );
}
