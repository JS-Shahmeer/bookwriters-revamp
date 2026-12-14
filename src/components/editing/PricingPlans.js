import React from "react";
import { BookOpen, Check, Layers, PenLine } from "lucide-react";
import { QuoteButton } from "@/components/site/Buttons";

const PLAN_ICONS = [PenLine, Layers, BookOpen];

/** @param {{ plans: { name: string, features: string[], popular?: boolean }[] }} props */
export default function PricingPlans({ plans }) {
  return (
    <div className="grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
      {plans.map((plan, index) => {
        const Icon = PLAN_ICONS[index % PLAN_ICONS.length];
        return (
          <article
            key={plan.name}
            className={`relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg ${
              plan.popular ? "border-2 border-sage" : "border border-navy/10"
            }`}
          >
            {plan.popular && (
              <span className="absolute -right-12 top-6 z-10 w-44 rotate-40 bg-sage py-[3px] text-center text-[12px] tracking-wider text-white poppins-semibold">
                MOST POPULAR
              </span>
            )}
            <div className="bg-navy px-6 py-8 text-center text-white">
              <Icon className="mx-auto h-6 w-6 text-sage" aria-hidden="true" />
              <h3 className="mt-3 text-2xl italic">{plan.name}</h3>
              <span className="mt-4 inline-block rounded-full border border-sage px-5 py-1 text-sm text-sage poppins-medium">
                Custom Quote
              </span>
            </div>
            <div className="flex flex-1 flex-col items-center px-8 py-8 text-center">
              <ul className="flex-1 space-y-3 text-left">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-navy poppins-medium">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <QuoteButton label="Get a Quote" arrow className={`mt-8 ${plan.popular ? "" : "!bg-navy"}`} />
            </div>
          </article>
        );
      })}
    </div>
  );
}
