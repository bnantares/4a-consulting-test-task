// components/CheckboxWithLabel.tsx
"use client"

interface CheckboxWithLabelProps {
  id: string
  label: string
  checked: boolean
  onChange: (value: boolean) => void
  error?: boolean
}

export default function CheckboxWithLabel({
  id,
  label,
  checked,
  onChange,
  error = false,
}: CheckboxWithLabelProps) {
  return (
    <div className="inline-flex items-start">
      {/* Сам чекбокс */}
      <label
        htmlFor={id}
        className="flex items-center cursor-pointer relative"
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
          className={`
            peer h-8 w-8 cursor-pointer appearance-none rounded-[4px]
            border ${error ? 'border-red-500' : 'border-[#606566]'} 
            bg-transparent
          `}
        />

        {/* Галка */}
        <span
          className={`
            pointer-events-none absolute opacity-0 peer-checked:opacity-100 
            top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            text-orange-300
          `}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </label>

      {/* Текстовая метка */}
      <label
        htmlFor={id}
        className="cursor-pointer ml-3 text-neutral-400 text-sm"
      >
        {label}
      </label>
    </div>
  )
}
