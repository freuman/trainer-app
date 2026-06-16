import React, { useState } from 'react'

interface WeightInputProps {
  value: number
  onChange: (value: number) => void
  label?: string
}

export function WeightInput({ value, onChange, label = 'Weight (lbs)' }: WeightInputProps) {
  const [showInput, setShowInput] = useState(false)
  const [inputValue, setInputValue] = useState(value.toString())

  const increment = () => {
    const increment = value < 25 ? 2.5 : 5
    onChange(Math.round((value + increment) * 2) / 2)
  }

  const decrement = () => {
    const decrement = value < 25 ? 2.5 : 5
    const newValue = value - decrement
    onChange(Math.max(0, Math.round(newValue * 2) / 2))
  }

  const handleInputSubmit = () => {
    const parsed = parseFloat(inputValue)
    if (!isNaN(parsed) && parsed >= 0) {
      onChange(parsed)
      setShowInput(false)
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>

      {!showInput ? (
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={decrement}
              className="flex-1 bg-red-500 text-white font-semibold py-3 rounded-lg active:bg-red-600 text-lg"
            >
              −
            </button>

            <button
              onClick={() => setShowInput(true)}
              className="flex-1 text-center font-bold text-4xl text-gray-900 py-2"
            >
              {value}
            </button>

            <button
              onClick={increment}
              className="flex-1 bg-green-500 text-white font-semibold py-3 rounded-lg active:bg-green-600 text-lg"
            >
              +
            </button>
          </div>

          <p className="text-xs text-center text-gray-600">
            {value < 25 ? '2.5 lb increments' : '5 lb increments'}
          </p>
        </div>
      ) : (
        <div className="flex gap-2">
          <input
            type="number"
            inputMode="decimal"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-lg"
            autoFocus
          />
          <button
            onClick={handleInputSubmit}
            className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg active:bg-blue-700"
          >
            OK
          </button>
          <button
            onClick={() => setShowInput(false)}
            className="bg-gray-300 text-gray-900 font-semibold px-4 py-2 rounded-lg active:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}
