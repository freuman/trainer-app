import { useState, useEffect } from 'react'
import { supabase } from '@/utils/supabase'
import type { FitnessSession, ExerciseLogEntry } from '@/types'

export function useSessions() {
  const [sessions, setSessions] = useState<FitnessSession[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchSessions()
  }, [])

  const fetchSessions = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('fitness_sessions')
        .select('*')
        .in('status', ['scheduled', 'in_progress'])
        .order('scheduled_datetime')

      if (error) throw error
      setSessions(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sessions')
    } finally {
      setLoading(false)
    }
  }

  const createSession = async (clientId: string, scheduledDatetime: string) => {
    try {
      const { data, error } = await supabase
        .from('fitness_sessions')
        .insert([{
          client_id: clientId,
          scheduled_datetime: scheduledDatetime,
          status: 'in_progress'
        }])
        .select()
        .single()

      if (error) throw error
      setSessions([...sessions, data])
      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create session')
      throw err
    }
  }

  const updateSessionStatus = async (sessionId: string, status: string) => {
    try {
      const { data, error } = await supabase
        .from('fitness_sessions')
        .update({ status, session_date: status === 'completed' ? new Date().toISOString() : null })
        .eq('session_id', sessionId)
        .select()
        .single()

      if (error) throw error
      setSessions(sessions.map(s => s.session_id === sessionId ? data : s))
      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update session')
      throw err
    }
  }

  const getSessionEntries = async (sessionId: string) => {
    try {
      const { data, error } = await supabase
        .from('exercise_log_entries')
        .select('*')
        .eq('session_id', sessionId)

      if (error) throw error
      return data || []
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch entries')
      return []
    }
  }

  const logExercise = async (entry: Omit<ExerciseLogEntry, 'entry_id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('exercise_log_entries')
        .insert([entry])
        .select()
        .single()

      if (error) throw error
      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to log exercise')
      throw err
    }
  }

  return {
    sessions,
    loading,
    error,
    createSession,
    updateSessionStatus,
    getSessionEntries,
    logExercise,
    refetch: fetchSessions
  }
}
