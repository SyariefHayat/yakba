"use client";

import { TextInput, useField } from "@payloadcms/ui";
import type { NumberFieldClientComponent } from "payload";
import { useEffect, useRef, useState, type ChangeEvent } from "react";

function formatRupiahInput(value: number) {
  return new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(value);
}

export const RupiahPriceField: NumberFieldClientComponent = ({ field, path, readOnly }) => {
  const { setValue, showError, value } = useField<number | null>({ path });
  const [draft, setDraft] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null!);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    const handleFocus = () => setDraft(typeof value === "number" ? String(value) : "");
    const handleBlur = () => setDraft(null);

    input.addEventListener("focus", handleFocus);
    input.addEventListener("blur", handleBlur);
    return () => {
      input.removeEventListener("focus", handleFocus);
      input.removeEventListener("blur", handleBlur);
    };
  }, [value]);

  const formattedValue =
    draft ?? (typeof value === "number" ? formatRupiahInput(value) : "");

  return (
    <TextInput
      description={field.admin?.description}
      inputRef={inputRef}
      label={field.label}
      path={path}
      placeholder="216.000"
      readOnly={readOnly}
      required={field.required}
      showError={showError}
      value={formattedValue}
      onChange={(event: ChangeEvent<HTMLInputElement>) => {
        const inputValue = event.target.value;
        const digitsOnly = inputValue.replace(/\D/g, "");
        setDraft(inputValue);
        setValue(digitsOnly ? Number(digitsOnly) : null);
      }}
    />
  );
};
