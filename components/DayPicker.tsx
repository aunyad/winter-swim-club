import { DAYS, DAY_NAMES, type Day } from "@/lib/types";

interface DayPickerProps {
  selected: Day[];
  onChange: (days: Day[]) => void;
}

export default function DayPicker({ selected, onChange }: DayPickerProps) {
  function toggle(day: Day) {
    onChange(
      selected.includes(day)
        ? selected.filter((d) => d !== day)
        : DAYS.filter((d) => d === day || selected.includes(d)),
    );
  }

  return (
    <fieldset className="field day-picker">
      <legend className="field__label">Days you want to swim</legend>
      <p className="field__hint" id="days-hint">
        Leave them all unticked to see any day.
      </p>
      <div className="day-picker__options">
        {DAYS.map((day) => (
          <label key={day} className="day-chip">
            <input
              type="checkbox"
              className="day-chip__input"
              checked={selected.includes(day)}
              onChange={() => toggle(day)}
              aria-describedby="days-hint"
            />
            <span className="day-chip__label">
              <span aria-hidden="true">{day}</span>
              <span className="visually-hidden">{DAY_NAMES[day]}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
