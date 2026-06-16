export type MuscleGroup = 'Arms' | 'Chest' | 'Back' | 'Core' | 'Legs'
export type FitnessSessionStatus = 'scheduled' | 'in_progress' | 'completed' | 'missed'
export type FitnessGoalStatus = 'active' | 'achieved' | 'abandoned'

export interface Client {
  client_id: string
  first_name: string
  last_name: string
  phone?: string
  email?: string
  start_date: string
  height_inches: number
  starting_weight_lbs?: number
  starting_body_fat_percentage?: number
  active: boolean
  notes?: string
  created_at: string
  updated_at: string
}

export interface Exercise {
  exercise_id: string
  exercise_name: string
  muscle_group: MuscleGroup
  custom: boolean
  created_date?: string
  created_at: string
  updated_at: string
}

export interface Set {
  set: number
  weight: number
  reps: number
}

export interface FitnessSession {
  session_id: string
  client_id: string
  scheduled_datetime: string
  session_date?: string
  status: FitnessSessionStatus
  notes?: string
  created_at: string
  updated_at: string
}

export interface ExerciseLogEntry {
  entry_id: string
  session_id: string
  client_id: string
  exercise_id: string
  sets: Set[]
  notes?: string
  logged_at: string
  created_at: string
  updated_at: string
}

export interface FitnessGoal {
  goal_id: string
  client_id: string
  goal_text: string
  created_date: string
  target_date: string
  goal_status: FitnessGoalStatus
  notes?: string
  created_at: string
  updated_at: string
}

export interface ExerciseStats {
  last_session_date?: string
  last_session_weight?: number
  last_session_reps?: number
  all_time_max_weight?: number
  all_time_max_reps?: number
}
