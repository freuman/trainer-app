import { useState, useEffect } from 'react'
import { supabase } from '@/utils/supabase'
import type { Client } from '@/types'

export function useClients() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .eq('active', true)
        .order('first_name')

      if (error) throw error
      setClients(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch clients')
    } finally {
      setLoading(false)
    }
  }

  const createClient = async (client: Omit<Client, 'client_id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('clients')
        .insert([client])
        .select()
        .single()

      if (error) throw error
      setClients([...clients, data])
      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create client')
      throw err
    }
  }

  const updateClient = async (clientId: string, updates: Partial<Client>) => {
    try {
      const { data, error } = await supabase
        .from('clients')
        .update(updates)
        .eq('client_id', clientId)
        .select()
        .single()

      if (error) throw error
      setClients(clients.map(c => c.client_id === clientId ? data : c))
      return data
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update client')
      throw err
    }
  }

  return { clients, loading, error, createClient, updateClient, refetch: fetchClients }
}
