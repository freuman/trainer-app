import React from 'react'
import { SessionCard } from '@/components/SessionCard'
import { useClients } from '@/hooks/useClients'
import { supabase } from '@/utils/supabase'
import { useState, useEffect } from 'react'
import type { FitnessSession } from '@/types'

export function History() {
  const { clients } = useClients()
  const [sessions, setSessions] = useState<FitnessSession[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('fitness_sessions')
        .select('*')
        .eq('status', 'completed')
        .order('session_date', { ascending: false })
        .limit(50)

      if (error) throw error
      setSessions(data || [])
    } finally {
      setLoading(false)
    }
  }

  const getClientName = (clientId: string) => {
    const client = clients.find(c => c.client_id === clientId)
    return client ? `${client.first_name} ${client.last_name}` : 'Unknown'
  }

  return (
    <div className="flex flex-col h-full">
      <div className="sticky top-0 bg-white z-10 p-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold">History</h1>
        <p className="text-sm text-gray-600 mt-1">Recent completed sessions</p>
      </div>

      <div className="flex-1 overflow-auto p-4 pb-20">
        {loading ? (
          <p className="text-gray-600 text-center py-8">Loading history...</p>
        ) : sessions.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No completed sessions yet</p>
        ) : (
          <div className="space-y-3">
            {sessions.map((session) => (
              <SessionCard
                key={session.session_id}
                session={session}
                clientName={getClientName(session.client_id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
