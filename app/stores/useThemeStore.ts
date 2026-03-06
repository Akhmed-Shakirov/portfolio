export type Theme = 'default' | 'winter' | 'spring' | 'summer' | 'autumn' | 'scream'

export interface ThemeMeta {
  id: Theme
  label: string
  icon: string
  accent: string
}

export const THEMES: ThemeMeta[] = [
  { id: 'default', label: 'Space',   icon: 'Sparkles', accent: '#8b5cf6' },
  { id: 'winter',  label: 'Winter',  icon: 'Snowflake', accent: '#60a5fa' },
  { id: 'spring',  label: 'Spring',  icon: 'Sprout',    accent: '#ffb7d5' },
  { id: 'summer',  label: 'Summer',  icon: 'Sun',       accent: '#fbbf24' },
  { id: 'autumn',  label: 'Autumn',  icon: 'Leaf',      accent: '#f97316' },
  { id: 'scream',  label: 'Scream',  icon: 'Ghost',     accent: '#dc2626' },
]

export const useThemeStore = defineStore('theme', () => {
  const current = ref<Theme>('default')

  const setTheme = (theme: Theme) => {
    current.value = theme
    if (import.meta.client) {
      document.documentElement.setAttribute('data-theme', theme)
      localStorage.setItem('portfolio-theme', theme)
    }
  }

  const init = () => {
    if (!import.meta.client) return
    const saved = localStorage.getItem('portfolio-theme') as Theme | null
    const valid: Theme[] = ['default', 'winter', 'spring', 'summer', 'autumn', 'scream']
    if (saved && valid.includes(saved)) {
      setTheme(saved)
    } else {
      document.documentElement.setAttribute('data-theme', 'default')
    }
  }

  return { current, setTheme, init }
})
