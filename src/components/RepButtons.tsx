import React, { useState } from 'react'

interface RepButtonsProps {
  value: number
  onChange: (value: number) => void
  label?: string
}

const QUICK_OPTIONS = [10, 12, 15]

export function RepButtons({ value, onChange, label = 'Reps' }: RepButtonsProps) {
  const [showCustom, setShowCustom] = useState(!QUICK_OPTIONS.includes(value))
  const [customValue, setCustomValue] = useState(value.toString())

  const handleCustomSubmit = () => {
    const parsed = parseInt(customValue)
    if (!isNaN(parsed) && parsed > 0) {
      onChange(parsed)
      setShowCustom(false)
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>

      {!showCustom ? (
        <div className="grid grid-cols-4 gap-2">
          {QUICK_OPTIONS.map((option) => (
            <button
              key={option}
              onClick={() => onChange(option)}
              className={`py-3 rounded-lg font-semibold transition-colors ${
                value === option
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-900 active:bg-gray-300'
              }`}
            >
              {option}
            </button>
          ))}

          <button
            onClick={() => setShowCustom(true)}
            className="py-3 rounded-lg font-semibold bg-gray-100 text-gray-700 active:bg-gray-200 text-sm"
          >
            Other
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <input
            type="number"
            inputMode="numeric"
            value={customValue}
            onChange={(e) => setCustomValue(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-lg"
            autoFocus
          />
          <button
            onClick={handleCustomSubmit}
            className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg active:bg-blue-700"
          >
            OK
          </button>
          <button
            onClick={() => {
              setShowCustom(false)
              setCustomValue(value.toString())
            }}
            className="bg-gray-300 text-gray-900 font-semibold px-4 py-2 rounded-lg active:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}
