import React, { useState } from 'react'
import { Button } from '@/components/Button'
import { WeightInput } from '@/components/WeightInput'
import { RepButtons } from '@/components/RepButtons'
import { Card } from '@/components/Card'
import type { Exercise, Set } from '@/types'

interface SetEntryProps {
  exercise: Exercise
  onAddSet: (set: Set) => void
  onDone: () => void
  sets: Set[]
}

export function SetEntry({ exercise, onAddSet, onDone, sets }: SetEntryProps) {
  const [weight, setWeight] = useState(135)
  const [reps, setReps] = useState(10)
  const [notes, setNotes] = useState('')

  const handleAddSet = () => {
    onAddSet({
      set: sets.length + 1,
      weight,
      reps,
    })
    // Reset for next set
    setWeight(weight)
    setReps(reps)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 bg-white z-10 p-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold">{exercise.exercise_name}</h1>
        <p className="text-sm text-gray-600 mt-1">Set {sets.length + 1}</p>
      </div>

      <div className="flex-1 overflow-auto p-4 pb-20 space-y-6">
        {/* Inputs */}
        <div className="space-y-6">
          <WeightInput value={weight} onChange={setWeight} />
          <RepButtons value={reps} onChange={setReps} />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Form cues, client feedback..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
            />
          </div>
        </div>

        {/* Sets Completed */}
        {sets.length > 0 && (
          <div>
            <h3 className="font-semibold mb-3">Sets Logged</h3>
            <div className="space-y-2">
              {sets.map((set) => (
                <Card key={set.set} className="flex items-center justify-between">
                  <span className="font-semibold">Set {set.set}</span>
                  <span className="text-sm text-gray-600">{set.weight} lbs × {set.reps} reps</span>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 bg-white space-y-2">
        <Button fullWidth size="lg" onClick={handleAddSet}>
          ✓ Add Set {sets.length + 1}
        </Button>
        <Button fullWidth size="lg" variant="secondary" onClick={onDone}>
          Done with Exercise
        </Button>
      </div>
    </div>
  )
}
