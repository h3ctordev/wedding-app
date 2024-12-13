export interface Guest {
  id: string
  code: string
  name: string
  type: 'individual' | 'family' | 'friend'
  maxGuests: number
  hasCompanion: boolean
  status?: 'pending' | 'confirmed' | 'declined'
  companions?: string[]
  dietaryRestrictions?: string
  additionalNotes?: string
  createdAt: string
  updatedAt: string
}

export type GuestStatus = 'pending' | 'confirmed' | 'declined'
export type GuestType = 'individual' | 'family' | 'friend'