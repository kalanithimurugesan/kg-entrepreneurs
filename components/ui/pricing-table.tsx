"use client"

import * as React from "react"
import { Button } from "./button"
import { cn } from "../../lib/utils"
import { CheckIcon, ArrowRightIcon } from "@radix-ui/react-icons"
import NumberFlow from "@number-flow/react"

export type PlanLevel = "starter" | "pro" | "all" | string

export interface PricingFeature {
  name: string
  included: PlanLevel | null
}

export interface PricingPlan {
  name: string
  level: PlanLevel
  price: {
    monthly: number
    yearly: number
  }
  popular?: boolean
}

export interface PricingTableProps
  extends React.HTMLAttributes<HTMLDivElement> {
  features: PricingFeature[]
  plans: PricingPlan[]
  onPlanSelect?: (plan: PlanLevel) => void
  defaultPlan?: PlanLevel
  defaultInterval?: "monthly" | "yearly"
  containerClassName?: string
  buttonClassName?: string
  className?: string
}

export function PricingTable({
  features,
  plans,
  onPlanSelect,
  defaultPlan = "pro",
  defaultInterval = "monthly",
  className,
  containerClassName,
  buttonClassName,
  ...props
}: PricingTableProps) {
  const [isYearly, setIsYearly] = React.useState(defaultInterval === "yearly")
  const [selectedPlan, setSelectedPlan] = React.useState<PlanLevel>(defaultPlan)

  const handlePlanSelect = (plan: PlanLevel) => {
    setSelectedPlan(plan)
    onPlanSelect?.(plan)
  }

  return (
    <section
      className={cn(
        "text-gray-900",
        "py-12 px-4",
        "fade-bottom overflow-hidden pb-0",
        className
      )}
    >
      <div
        className={cn("w-full max-w-4xl mx-auto px-4", containerClassName)}
        {...props}
      >
        <div className="flex justify-end mb-4 sm:mb-8">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm bg-gray-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              className={cn(
                "px-3 py-1 rounded-md transition-colors",
                !isYearly ? "bg-white shadow-sm text-gray-900 font-medium" : "text-gray-500 hover:text-gray-900",
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              className={cn(
                "px-3 py-1 rounded-md transition-colors",
                isYearly ? "bg-white shadow-sm text-gray-900 font-medium" : "text-gray-500 hover:text-gray-900",
              )}
            >
              Yearly <span className="text-[10px] text-emerald-600 font-bold ml-1">-15%</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {plans.map((plan) => (
            <button
              key={plan.name}
              type="button"
              onClick={() => handlePlanSelect(plan.level)}
              className={cn(
                "flex-1 p-4 rounded-xl text-left transition-all bg-white relative",
                "border hover:border-emerald-300",
                selectedPlan === plan.level 
                  ? "border-emerald-500 ring-2 ring-emerald-500 ring-opacity-20 shadow-lg scale-[1.02]" 
                  : "border-gray-200 shadow-sm",
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">{plan.name}</span>
                {plan.popular && (
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-semibold">
                    Most Popular
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-gray-900">
                    ₹{isYearly ? plan.price.yearly : plan.price.monthly}
                </span>
                {/* NumberFlow commented out for simplicity if config issues arise, but kept if desired. 
                    Using simple text to ensure currency symbol alignment with INR 
                */}
                <span className="text-sm font-normal text-gray-500">
                  /{isYearly ? "year" : "month"}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
          <div className="overflow-x-auto">
            <div className="min-w-[640px] divide-y divide-gray-100">
              <div className="flex items-center p-4 bg-gray-50">
                <div className="flex-1 text-sm font-medium text-gray-700">Features</div>
                <div className="flex items-center gap-8 text-sm">
                  {plans.map((plan) => (
                    <div
                      key={plan.level}
                      className="w-20 text-center font-medium text-gray-700"
                    >
                      {plan.name}
                    </div>
                  ))}
                </div>
              </div>
              {features.map((feature) => (
                <div
                  key={feature.name}
                  className={cn(
                    "flex items-center p-4 transition-colors hover:bg-gray-50",
                    feature.included === selectedPlan &&
                      "bg-emerald-50/50",
                  )}
                >
                  <div className="flex-1 text-sm text-gray-700">{feature.name}</div>
                  <div className="flex items-center gap-8 text-sm">
                    {plans.map((plan) => (
                      <div
                        key={plan.level}
                        className={cn(
                          "w-20 flex justify-center",
                          plan.level === selectedPlan && "font-medium",
                        )}
                      >
                        {shouldShowCheck(feature.included, plan.level) ? (
                          <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                              <CheckIcon className="w-4 h-4 text-emerald-600" />
                          </div>
                        ) : (
                          <span className="text-gray-300">
                            -
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center pb-8">
          <Button
            className={cn(
              "w-full sm:w-auto px-8 py-2 rounded-xl text-md h-12",
              buttonClassName,
            )}
            onClick={() => onPlanSelect?.(selectedPlan)}
          >
            Join {plans.find((p) => p.level === selectedPlan)?.name}
            <ArrowRightIcon className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}

function shouldShowCheck(
  included: PricingFeature["included"],
  level: string,
): boolean {
  if (included === "all") return true
  if (included === "pro" && (level === "pro" || level === "all")) return true
  if (
    included === "starter" &&
    (level === "starter" || level === "pro" || level === "all")
  )
    return true
  return false
}