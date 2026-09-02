import { useState } from "react";

interface TagInputProps {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}

function TagInput({
  label,
  values,
  onChange,
  placeholder = "Type and press Enter",
}: TagInputProps) {
  const [inputValue, setInputValue] = useState("");

  function addValue() {
    const value = inputValue.trim();

    if (!value) {
      return;
    }

    const alreadyExists = values.some(
      (item) =>
        item.toLowerCase() === value.toLowerCase()
    );

    if (alreadyExists) {
      setInputValue("");
      return;
    }

    onChange([...values, value]);

    setInputValue("");
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Enter") {
      event.preventDefault();
      addValue();
    }
  }

  function removeValue(valueToRemove: string) {
    onChange(
      values.filter(
        (value) => value !== valueToRemove
      )
    );
  }

  return (
    <div>
      <label>{label}</label>

      <div>
        {values.map((value) => (
          <span key={value}>
            {value}

            <button
              type="button"
              onClick={() => removeValue(value)}
              aria-label={`Remove ${value}`}
            >
              ×
            </button>
          </span>
        ))}
      </div>

      <div>
        <input
          type="text"
          value={inputValue}
          placeholder={placeholder}
          onChange={(event) =>
            setInputValue(event.target.value)
          }
          onKeyDown={handleKeyDown}
        />

        <button
          type="button"
          onClick={addValue}
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default TagInput;