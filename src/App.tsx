import React, { useState } from 'react'
import { Sessions } from '@/pages/Sessions'
import { Clients } from '@/pages/Clients'
import { ExercisePicker } from '@/pages/ExercisePicker'
import { SetEntry } from '@/pages/SetEntry'
import { History } from '@/pages/History'
import { BottomNav } from '@/components/BottomNav'
import type { Set } from '@/types'

type Tab = 'sessions' | 'clients' | 'log' | 'history'
type Screen = 'tab' | 'exercisePicker' | 'setEntry'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('sessions')
  const [currentScreen, setCurrentScreen] = useState<Screen>('tab')
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null)
  const [sets, setSets] = useState<Set[]>([])

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab)
    setCurrentScreen('tab')
    setSets([])
  }

  const handleSelectExercise = (exerciseId: string) => {
    setSelectedExerciseId(exerciseId)
    setCurrentScreen('setEntry')
    setSets([])
  }

  const handleAddSet = (set: Set) => {
    setSets([...sets, set])
  }

  const handleDoneWithExercise = () => {
    // In a real app, save the exercise entry to Supabase here
    setCurrentScreen('tab')
    setSelectedExerciseId(null)
    setSets([])
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <div className="flex-1 flex overflow-hidden">
        {currentScreen === 'tab' && (
          <>
            {activeTab === 'sessions' && (
              <Sessions onSelectSession={(sessionId) => console.log('Selected session:', sessionId)} />
            )}
            {activeTab === 'clients' && (
              <Clients onSelectClient={(clientId) => console.log('Selected client:', clientId)} />
            )}
            {activeTab === 'log' && (
              <ExercisePicker onSelectExercise={handleSelectExercise} />
            )}
            {activeTab === 'history' && <History />}
          </>
        )}

        {currentScreen === 'setEntry' && selectedExerciseId && (
          <SetEntry
            exercise={{
              exercise_id: selectedExerciseId,
              exercise_name: 'Exercise',
              muscle_group: 'Chest',
              custom: false,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            }}
            sets={sets}
            onAddSet={handleAddSet}
            onDone={handleDoneWithExercise}
          />
        )}
      </div>

      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  )
}
