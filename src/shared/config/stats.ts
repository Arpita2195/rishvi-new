export type StatIconName = 'projects' | 'specialists' | 'clients' | 'solutions' | 'industries'

export interface Stat {
  value: number
  suffix: string
  label: string
  icon: StatIconName
}

export const stats: Stat[] = [
  { value: 630, suffix: '', label: 'Projects Completed', icon: 'projects' },
  { value: 28, suffix: '', label: 'IT Specialists', icon: 'specialists' },
  { value: 550, suffix: '+', label: 'Happy Clients', icon: 'clients' },
  { value: 650, suffix: '+', label: 'Smart Solutions', icon: 'solutions' },
]
