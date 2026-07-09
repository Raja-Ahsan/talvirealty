"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/utils";

export function MortgageCalculator() {
  const [price, setPrice] = useState(1200000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);

  const loanAmount = price * (1 - down / 100);
  const monthlyRate = rate / 100 / 12;
  const payments = term * 12;
  const monthly =
    monthlyRate === 0
      ? loanAmount / payments
      : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, payments)) /
        (Math.pow(1 + monthlyRate, payments) - 1);

  return (
    <div className="rounded-2xl border border-border bg-white p-8 shadow-card">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label className="text-xs font-medium text-muted">
              Home Price: {formatCurrency(price)}
            </label>
            <input
              type="range"
              min={200000}
              max={5000000}
              step={50000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="mt-2 w-full accent-gold"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted">
              Down Payment: {down}%
            </label>
            <input
              type="range"
              min={0}
              max={50}
              step={5}
              value={down}
              onChange={(e) => setDown(Number(e.target.value))}
              className="mt-2 w-full accent-gold"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted">
              Interest Rate: {rate}%
            </label>
            <input
              type="range"
              min={3}
              max={10}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-2 w-full accent-gold"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted">Loan Term</label>
            <select
              value={term}
              onChange={(e) => setTerm(Number(e.target.value))}
              className="mt-2 w-full rounded-lg border border-border px-4 py-2.5 text-sm"
            >
              <option value={15}>15 years</option>
              <option value={20}>20 years</option>
              <option value={30}>30 years</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-xl bg-navy p-8 text-center text-white">
          <p className="text-sm text-white/60">Estimated Monthly Payment</p>
          <p className="mt-2 font-display text-4xl font-bold text-gold md:text-5xl">
            {formatCurrency(monthly)}
          </p>
          <div className="mt-6 space-y-2 text-sm text-white/60">
            <p>Loan Amount: {formatCurrency(loanAmount)}</p>
            <p>Down Payment: {formatCurrency(price * (down / 100))}</p>
          </div>
          <p className="mt-4 text-xs text-white/40">
            Estimate only. Does not include taxes, insurance, or HOA.
          </p>
        </div>
      </div>
    </div>
  );
}
