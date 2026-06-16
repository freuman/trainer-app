import React, { useState } from 'react'
import { ExerciseCard } from '@/components/ExerciseCard'
import { useExercises } from '@/hooks/useExercises'
import type { MuscleGroup } from '@/types'
import { ChevronDown } from 'lucide-react'

interface ExercisePickerProps {
  onSelectExercise: (exerciseId: string) => void
}

const muscleGroups: MuscleGroup[] = ['Chest', 'Back', 'Legs', 'Arms', 'Core']

export function ExercisePicker({ onSelectExercise }: ExercisePickerProps) {
  const { exercises, loading } = useExercises()
  const [expandedGroups, setExpandedGroups] = useState<Record<MuscleGroup, boolean>>({
    Chest: true,
    Back: false,
    Legs: false,
    Arms: false,
    Core: false,
  })

  const toggleGroup = (group: MuscleGroup) => {
    setExpandedGroups(prev => ({
      ...prev,
      [group]: !prev[group],
    }))
  }

  if (loading) {
    return <div className="p-4 text-center text-gray-600">Loading exercises...</div>
  }

  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 bg-white z-10 p-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold">Exercise Picker</h1>
      </div>

      <div className="flex-1 overflow-auto p-4 pb-20">
        <div className="space-y-4">
          {muscleGroups.map((group) => {
            const groupExercises = exercises.filter(e => e.muscle_group === group)
            const isExpanded = expandedGroups[group]

            return (
              <div key={group} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleGroup(group)}
                  className="w-full bg-gray-50 p-4 flex items-center justify-between hover:bg-gray-100 active:bg-gray-200"
                >
                  <h2 className="font-semibold text-lg">{group}</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{groupExercises.length}</span>
                    <ChevronDown
                      size={20}
                      className={`text-gray-600 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="p-4 space-y-3 bg-white">
                    {groupExercises.map((exercise) => (
                      <button
                        key={exercise.exercise_id}
                        onClick={() => onSelectExercise(exercise.exercise_id)}
                        className="w-full text-left"
                      >
                        <ExerciseCard exercise={exercise} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
