"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";

interface CurrencyInputProps {
  id: string;
  label: string;
  name: string;
  containerClasses?: string;
  description?: string;
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
}

const CURRENCY_INPUT_REGEX = /^\d*\.?\d*$/;

export const CurrencyInput = ({
  id,
  label,
  name,
  containerClasses,
  description,
  defaultValue = "",
  onChange,
}: CurrencyInputProps) => {
  const [value, setValue] = useState(defaultValue);
  const containerClass = twMerge("mb-4", containerClasses);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value;
    if (CURRENCY_INPUT_REGEX.test(nextValue)) {
      setValue(nextValue);
      onChange?.(e);
    }
  };

  return (
    <div className={containerClass}>
      <label className="block mb-2 font-semibold" htmlFor={name}>
        {label}
      </label>
      <div className="inline-block relative">
        <span className="absolute left-[10px] pt-2 pointer-events-none text-accent-gray">
          $
        </span>
        <input
          id={id}
          className="border border-accent-gray placeholder-text-accent-gray pl-6 pr-4 py-2 rounded-md"
          inputMode="decimal"
          name={name}
          pattern="^[0-9]+(?:\.[0-9]+)?$"
          placeholder="0"
          type="text"
          value={value}
          onChange={handleChange}
        />
      </div>
      {description ? (
        <span className="block mt-0.5 text-xs text-accent-gray">{description}</span>
      ) : (
        <></>
      )}
    </div>
  );
};
