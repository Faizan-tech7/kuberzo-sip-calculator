"use client";
import { useState } from "react";
export default function SIPCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(5000);
  const [annualReturn, setAnnualReturn] = useState<number>(12);
  const [years, setYears] = useState<number>(10);

  const calculateSIP = () => {
    if (
      monthlyInvestment <= 0 ||
      annualReturn <= 0 ||
      years <= 0
    ) {
      return {
        invested: 0,
        returns: 0,
        maturity: 0,
      };
    }

    const P = monthlyInvestment;
    const r = annualReturn / 12 / 100;
    const n = years * 12;

    const maturity =
      P * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));

    const invested = P * n;
    const returns = maturity - invested;

    return {
      invested,
      returns,
      maturity,
    };
  };

  const result = calculateSIP();

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl shadow-2xl p-8 border border-slate-700">
      <h1 className="text-4xl font-bold text-center mb-2">
  Kuberzo SIP Calculator
</h1>

      <p className="text-center text-slate-400 mb-10">
        Calculate your future wealth through Systematic Investment Plans
      </p>

      <div className="space-y-8">
        {/* Monthly Investment */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="font-medium text-slate-300">
              Monthly Investment Amount
            </label>

            <span className="text-cyan-400 font-semibold">
              ₹{monthlyInvestment.toLocaleString("en-IN")}
            </span>
          </div>

          <input
            type="number"
            min="0"
            value={monthlyInvestment}
            onClick={(e) => e.currentTarget.select()}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) =>
              setMonthlyInvestment(Number(e.target.value))
            }
            className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 mb-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />

          <input
            type="range"
            min="0"
            max="100000"
            step="100"
            value={monthlyInvestment}
            onClick={(e) => e.currentTarget.select()}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) =>
              setMonthlyInvestment(Number(e.target.value))
            }
            className="w-full accent-cyan-500"
          />
        </div>

        {/* Annual Return */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="font-medium text-slate-300">
              Expected Annual Return (%)
            </label>

            <span className="text-cyan-400 font-semibold">
              {annualReturn}%
            </span>
          </div>

          <input
            type="number"
            min="0"
            step="0.1"
            value={annualReturn}
            onClick={(e) => e.currentTarget.select()}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) =>
              setAnnualReturn(Number(e.target.value))
            }
            className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 mb-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />

          <input
            type="range"
            min="0"
            max="30"
            step="0.1"
            value={annualReturn}
            onChange={(e) =>
              setAnnualReturn(Number(e.target.value))
            }
            className="w-full accent-cyan-500"
          />
        </div>

        {/* Years */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="font-medium text-slate-300">
              Investment Period (Years)
            </label>

            <span className="text-cyan-400 font-semibold">
              {years} Years
            </span>
          </div>

          <input
            type="number"
            min="0"
            value={years}
            onClick={(e) => e.currentTarget.select()}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) =>
              setYears(Number(e.target.value))
            }
            className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 mb-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />

          <input
            type="range"
            min="0"
            max="40"
            value={years}
            onClick={(e) => e.currentTarget.select()}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) =>
              setYears(Number(e.target.value))
            }
            className="w-full accent-cyan-500"
          />
        </div>
      </div>

      {(monthlyInvestment <= 0 ||
        annualReturn <= 0 ||
        years <= 0) && (
        <div className="mt-6 p-4 rounded-xl bg-red-500/20 border border-red-500 text-red-300">
          Please enter values greater than 0.
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-5 mt-10">
        <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
          <p className="text-slate-400 text-sm">
            Total Investment
          </p>

          <h2 className="text-xl font-bold mt-2">
            {formatCurrency(result.invested)}
          </h2>
        </div>

        <div className="bg-green-900/20 p-5 rounded-2xl border border-green-700">
          <p className="text-green-300 text-sm">
            Estimated Returns
          </p>

          <h2 className="text-xl font-bold mt-2 text-green-400">
            {formatCurrency(result.returns)}
          </h2>
        </div>

        <div className="bg-cyan-900/20 p-5 rounded-2xl border border-cyan-700">
          <p className="text-cyan-300 text-sm">
            Total Estimated Value
          </p>

          <h2 className="text-xl font-bold mt-2 text-cyan-400">
            {formatCurrency(result.maturity)}
          </h2>
        </div>
      </div>

      <div className="mt-10 text-center text-sm text-slate-500">
        Built with Next.js & TypeScript
      </div>
    </div>
  );
}