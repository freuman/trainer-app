import React from 'react'
import { Card } from './Card'
import type { Exercise, ExerciseStats } from '@/types'

interface ExerciseCardProps {
  exercise: Exercise
  stats?: ExerciseStats
  onClick?: () => void
}

export function ExerciseCard({ exercise, stats, onClick }: ExerciseCardProps) {
  return (
    <Card onClick={onClick} className="hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-lg mb-3">{exercise.exercise_name}</h3>

      <div className="grid grid-cols-2 gap-4">
        {/* Last Session */}
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs font-medium text-gray-600 mb-2">Last Session</p>
          {stats?.last_session_date ? (
            <div>
              <p className="text-sm font-semibold">{stats.last_session_weight} lbs</p>
              <p className="text-xs text-gray-600">{stats.last_session_reps} reps</p>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(stats.last_session_date).toLocaleDateString()}
              </p>
            </div>
          ) : (
            <p className="text-xs text-gray-500">No history</p>
          )}
        </div>

        {/* All-Time Max */}
        <div className="bg-blue-50 rounded-lg p-3">
          <p className="text-xs font-medium text-blue-600 mb-2">All-Time Max</p>
          {stats?.all_time_max_weight ? (
            <div>
              <p className="text-sm font-semibold text-blue-900">{stats.all_time_max_weight} lbs</p>
              <p className="text-xs text-blue-700">{stats.all_time_max_reps} reps</p>
            </div>
          ) : (
            <p className="text-xs text-blue-600">No PRs yet</p>
          )}
        </div>
      </div>

      {exercise.custom && (
        <p className="text-xs text-orange-600 mt-2 font-medium">Custom Exercise</p>
      )}
    </Card>
  )
}
