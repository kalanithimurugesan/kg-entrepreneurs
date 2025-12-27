import React from "react";

export function PricingInteraction ({
  starterMonth,
  starterAnnual,
  proMonth,
  proAnnual,
}:{
  starterMonth: number;
  starterAnnual: number;
  proMonth: number;
  proAnnual: number;
}) {
  const [active, setActive] = React.useState(1); // Default to Fresh Club
  const [period, setPeriod] = React.useState(0); // 0 = Monthly, 1 = Yearly
  
  const [starter, setStarter] = React.useState(starterMonth);
  const [pro, setPro] = React.useState(proMonth);

  const handleChangePlan = (index: number) => {
    setActive(index);
  };
  
  const handleChangePeriod = (index: number) => {
    setPeriod(index);
    if (index === 0) {
      setStarter(starterMonth);
      setPro(proMonth);
    } else {
      setStarter(starterAnnual);
      setPro(proAnnual);
    }
  };
  
  // Constants for layout
  const CARD_HEIGHT = 88;
  const GAP = 12;

  return (
    <div className="border border-emerald-100 rounded-[32px] p-3 shadow-xl shadow-emerald-900/5 max-w-sm w-full flex flex-col items-center gap-3 bg-white mx-auto font-sans">
        <div className="rounded-full relative w-full bg-emerald-50 p-1.5 flex items-center">
          <button
            className={`font-semibold rounded-full w-full p-1.5 z-20 transition-colors duration-300 text-sm sm:text-base ${period === 0 ? 'text-emerald-900' : 'text-emerald-600'}`}
            onClick={() => handleChangePeriod(0)}
          >
            Monthly
          </button>
          <button
            className={`font-semibold rounded-full w-full p-1.5 z-20 transition-colors duration-300 text-sm sm:text-base ${period === 1 ? 'text-emerald-900' : 'text-emerald-600'}`}
            onClick={() => handleChangePeriod(1)}
          >
            Yearly
          </button>
          <div
            className="p-1.5 flex items-center justify-center absolute inset-0 w-1/2 z-10"
            style={{
              transform: `translateX(${period * 100}%)`,
              transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div className="bg-white shadow-md rounded-full w-full h-full"></div>
          </div>
        </div>
        
        <div className="w-full relative flex flex-col items-center justify-center gap-3">
          {/* Member Plan (Free) */}
          <div
            className="w-full flex justify-between cursor-pointer border border-emerald-100 p-4 rounded-2xl relative z-10 h-[88px] items-center"
            onClick={() => handleChangePlan(0)}
          >
            <div className="flex flex-col items-start">
              <p className="font-semibold text-lg sm:text-xl text-emerald-950">Member</p>
              <p className="text-emerald-600/70 text-sm sm:text-base">
                <span className="text-emerald-900 font-medium">₹0</span>/month
              </p>
            </div>
            <div
              className="border-2 size-6 rounded-full p-1 flex items-center justify-center shrink-0"
              style={{
                borderColor: `${active === 0 ? "#059669" : "#e5e7eb"}`,
                transition: "border-color 0.3s",
              }}
            >
              <div
                className="size-3 bg-emerald-600 rounded-full"
                style={{
                  opacity: `${active === 0 ? 1 : 0}`,
                  transition: "opacity 0.3s",
                }}
              ></div>
            </div>
          </div>

          {/* Fresh Club (Starter) */}
          <div
            className="w-full flex justify-between cursor-pointer border border-emerald-100 p-4 rounded-2xl relative z-10 h-[88px] items-center"
            onClick={() => handleChangePlan(1)}
          >
            <div className="flex flex-col items-start">
              <p className="font-semibold text-lg sm:text-xl flex items-center gap-2 text-emerald-950">
                Fresh Club
                <span className="py-0.5 px-2 block rounded-full bg-amber-100 text-amber-800 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  Popular
                </span>
              </p>
              <p className="text-emerald-600/70 text-sm sm:text-base flex">
                <span className="text-emerald-900 font-medium flex items-center">
                  ₹ {starter}
                </span>
                /month
              </p>
            </div>
            <div
              className="border-2 size-6 rounded-full p-1 flex items-center justify-center shrink-0"
              style={{
                borderColor: `${active === 1 ? "#059669" : "#e5e7eb"}`,
                transition: "border-color 0.3s",
              }}
            >
              <div
                className="size-3 bg-emerald-600 rounded-full"
                style={{
                  opacity: `${active === 1 ? 1 : 0}`,
                  transition: "opacity 0.3s",
                }}
              ></div>
            </div>
          </div>

          {/* Business (Pro) */}
          <div
            className="w-full flex justify-between cursor-pointer border border-emerald-100 p-4 rounded-2xl relative z-10 h-[88px] items-center"
            onClick={() => handleChangePlan(2)}
          >
            <div className="flex flex-col items-start">
              <p className="font-semibold text-lg sm:text-xl text-emerald-950">Business</p>
              <p className="text-emerald-600/70 text-sm sm:text-base flex">
                <span className="text-emerald-900 font-medium flex items-center">
                  ₹ {pro}
                </span>
                /month
              </p>
            </div>
            <div
              className="border-2 size-6 rounded-full p-1 flex items-center justify-center shrink-0"
              style={{
                borderColor: `${active === 2 ? "#059669" : "#e5e7eb"}`,
                transition: "border-color 0.3s",
              }}
            >
              <div
                className="size-3 bg-emerald-600 rounded-full"
                style={{
                  opacity: `${active === 2 ? 1 : 0}`,
                  transition: "opacity 0.3s",
                }}
              ></div>
            </div>
          </div>

          {/* Sliding Border Indicator */}
          <div
            className={`w-full h-[88px] absolute top-0 border-[2px] border-emerald-500 rounded-2xl pointer-events-none z-0`}
            style={{
              transform: `translateY(${active * CARD_HEIGHT + GAP * active}px)`,
              transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          ></div>
        </div>
        
        <button className="rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-lg font-bold text-white w-full p-4 active:scale-95 transition-all duration-300 shadow-lg shadow-emerald-200 mt-2">
          Get Started
        </button>
      </div>
  );
};