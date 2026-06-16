import { useState, useEffect } from 'react'
import { supabase } from '@/utils/supabase'
import type { Exercise, MuscleGroup } from '@/types'

export function useExercises() {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchExercises()
  }, [])

  const fetchExercises = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('exercise_library')
        .select('*')
        .order('muscle_group')
        .order('exercise_name')

      if (error) throw error
      setExercises(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch exercises')
    } finally {
      setLoading(false)
    }
  }

  const getByMuscleGroup = (muscleGroup: MuscleGroup) => {
    return exercises.filter(e => e.muscle_group === muscleGroup)
  }

  const addCustomExercise = async (exerciseName: string, muscleGroup: MuscleGroup) => {
    try {
      const { data, error } = await supabase
        .from('exercise_library')
        .insert([{ exercise_name: exerciseName, muscle_group: muscleGroup, custom: true }])
        .select()
        .single()

      if (error) throw error
      setExercises([...exercises, data])
      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add exercise')
      throw err
    }
  }

  return { exercises, loading, error, getByMuscleGroup, addCustomExercise, refetch: fetchExercises }
}
