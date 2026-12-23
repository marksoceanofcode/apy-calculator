"use client"

import { SummarySection } from "./SummarySection";
import { CurrencyInput } from "./ui/CurrencyInput";
import { RadioInput } from "./ui/RadioInput";
import { RangeInput } from "./ui/RangeInput";
import { useState } from "react";

export const ApyCalculatorContainer = () => {

  const [formData, setFormData] = useState({
    initialDeposit: 0,
    monthlyContribution: 0,
    apy: 3.0,
    savingsTimePeriod: 3,
    compoundFrequency: "daily"
  });

  function handleFormChange(e: React.ChangeEvent<HTMLFormElement>){
    const data = new FormData(e.currentTarget);
    setFormData({
      initialDeposit: Number(data.get("initialDeposit") ?? 0),
      monthlyContribution: Number(data.get("monthlyContribution") ?? 0),
      apy: Number(data.get("apy") ?? 3.0),
      savingsTimePeriod: Number(data.get("savingsTimePeriod") ?? 3),
      compoundFrequency: String(data.get("compoundFrequency") ?? "daily")
    })
  }

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="font-semibold font-montserrat text-3xl text-center lg:text-5xl">
          APY Calculator
        </h2>
      </div>
      <div className="flex flex-col w-full lg:flex-row">
        <div className="flex-1 p-3">
          <form onChange={handleFormChange}>
            <CurrencyInput
              id="currencyInput"
              description="The amount you start with (principal)"
              name="initialDeposit"
              label="Initial Deposit"
            />
            <CurrencyInput
              id="monthlyContributionInput"
              description="Amount you add every month"
              name="monthlyContribution"
              label="Monthly Contribution"
            />
            <RangeInput
              id="apyInputId"
              label="APY"
              min="1"
              max="10"
              minLabel="1%"
              maxLabel="10%"
              name="apy"
              step="0.1"
              defaultValue="3.0"
              unit="%"
              inputClasses="irange-slider"
            />
            <RangeInput
              id="savingsTimePeriodInputId"
              label="Savings Time Period"
              min="1"
              max="10"
              minLabel="1 year"
              maxLabel="10 years"
              name="savingsTimePeriod"
              step="1"
              defaultValue="3"
              unit="years"
              inputClasses="irange-slider"
            />
            <RadioInput
              id="compoundFrequencyId"
              label="Compound Frequency"
              name="compoundFrequency"
            />
          </form>
        </div>
        <div className="flex-1 p-3 items-center justify-center">
          <SummarySection id="summarySectionId" formData={formData} futureBalance={0.00} />
        </div>
      </div>
    </div>
  );
};
