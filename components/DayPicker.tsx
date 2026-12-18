import { useId } from "react";
import { DAYS, DAY_NAMES, type Day } from "@/lib/types";

interface DayPickerProps {
  selected: Day[];
  onChange: (days: Day[]) => void;
  /** Form field name, so the form still works before JavaScript loads. */
  name?: string;
  legend?: string;
  hint?: string;
  /** Inline label and smaller chips, for the filter strip above results. */
  compact?: boolean;
}

export default function DayPicker({
  selected,
  onChange,
  name,
  legend = "Days you want to swim",
  hint,
  compact = false,
}: DayPickerProps) {
  const hintId = useId();

  function toggle(day: Day) {
    onChange(
      selected.includes(day)
        ? selected.filter((d) => d !== day)
        : DAYS.filter((d) => d === day || selected.includes(d)),
    );
  }

  return (
    <fieldset className={`field day-picker${compact ? " day-picker--compact" : ""}`}>
      <div className="day-picker__header">
        <legend className="field__label">{legend}</legend>
        {hint && (
          <p className="field__hint" id={hintId}>
            {hint}
          </p>
        )}
      </div>
      <div className="chips">
        {DAYS.map((day) => (
          <label key={day} className="chip">
            <input
              type="checkbox"
              name={name}
              value={day}
              className="chip__input"
              checked={selected.includes(day)}
              onChange={() => toggle(day)}
              aria-describedby={hint ? hintId : undefined}
            />
            <span className="chip__label">
              <span aria-hidden="true">{day}</span>
              <span className="visually-hidden">{DAY_NAMES[day]}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
