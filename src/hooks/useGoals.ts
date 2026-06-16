import { useState, useEffect } from 'react'
import { supabase } from '@/utils/supabase'
import type { FitnessGoal, FitnessGoalStatus } from '@/types'

export function useGoals(clientId?: string) {
  const [goals, setGoals] = useState<FitnessGoal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (clientId) {
      fetchGoals()
    }
  }, [clientId])

  const fetchGoals = async () => {
    if (!clientId) return

    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('fitness_goals')
        .select('*')
        .eq('client_id', clientId)
        .order('target_date')

      if (error) throw error
      setGoals(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch goals')
    } finally {
      setLoading(false)
    }
  }

  const createGoal = async (goal: Omit<FitnessGoal, 'goal_id' | 'created_at' | 'updated_at'>) => {
    if (!clientId) throw new Error('No client selected')

    try {
      const { data, error } = await supabase
        .from('fitness_goals')
        .insert([{ ...goal, client_id: clientId }])
        .select()
        .single()

      if (error) throw error
      setGoals([...goals, data])
      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create goal')
      throw err
    }
  }

  const updateGoalStatus = async (goalId: string, status: FitnessGoalStatus) => {
    try {
      const { data, error } = await supabase
        .from('fitness_goals')
        .update({ goal_status: status })
        .eq('goal_id', goalId)
        .select()
        .single()

      if (error) throw error
      setGoals(goals.map(g => g.goal_id === goalId ? data : g))
      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update goal')
      throw err
    }
  }

  return { goals, loading, error, createGoal, updateGoalStatus, refetch: fetchGoals }
}
