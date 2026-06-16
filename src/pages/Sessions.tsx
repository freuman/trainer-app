import React from 'react'
import { SessionCard } from '@/components/SessionCard'
import { Button } from '@/components/Button'
import { useSessions } from '@/hooks/useSessions'
import { useClients } from '@/hooks/useClients'

interface SessionsProps {
  onSelectSession: (sessionId: string) => void
}

export function Sessions({ onSelectSession }: SessionsProps) {
  const { sessions, loading } = useSessions()
  const { clients } = useClients()

  const getClientName = (clientId: string) => {
    const client = clients.find(c => c.client_id === clientId)
    return client ? `${client.first_name} ${client.last_name}` : 'Unknown'
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto p-4 pb-20">
        <h1 className="text-2xl font-bold mb-4">Active Sessions</h1>

        {loading ? (
          <p className="text-gray-600 text-center py-8">Loading sessions...</p>
        ) : sessions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No active sessions</p>
            <Button onClick={() => console.log('New session')} fullWidth>
              Start New Session
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {sessions.map((session) => (
              <SessionCard
                key={session.session_id}
                session={session}
                clientName={getClientName(session.client_id)}
                onClick={() => onSelectSession(session.session_id)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 bg-white">
        <Button fullWidth size="lg" onClick={() => console.log('New session')}>
          + New Session
        </Button>
      </div>
    </div>
  )
}
