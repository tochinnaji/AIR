"use client";

import { Select } from "@base-ui/react/select";
import { ChevronDown } from "lucide-react";

export type FormeSelectOption = { value: string; label: string; key?: string };

export function FormeSelect({
  id,
  value,
  onChange,
  options,
  ariaLabel,
  className = "",
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: FormeSelectOption[];
  ariaLabel?: string;
  className?: string;
}) {
  const selectedOption = options.find((option) => option.value === value);
  const selectedKey = selectedOption?.key ?? selectedOption?.value ?? value;
  const items = options.map((option) => ({ value:option.key ?? option.value, label:option.label }));

  return (
    <Select.Root
      value={selectedKey}
      items={items}
      onValueChange={(nextValue) => {
        if (typeof nextValue === "string") {
          const selected = options.find((option) => (option.key ?? option.value) === nextValue);
          if (selected) onChange(selected.value);
        }
      }}
    >
      <Select.Trigger id={id} className={`forme-select-trigger ${className}`} aria-label={ariaLabel}>
        <Select.Value />
        <Select.Icon className="forme-select-chevron" aria-hidden="true"><ChevronDown size={16} strokeWidth={1.8}/></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className="forme-select-positioner" sideOffset={4}>
          <Select.Popup className="forme-select-popup">
            <Select.List className="forme-select-list">
              {options.map((option) => (
                <Select.Item className="forme-select-item" key={option.key ?? option.value} value={option.key ?? option.value}>
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator className="forme-select-indicator" aria-hidden="true">✓</Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
