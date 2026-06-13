export interface ThemeConfig {
  id: string
  name: string
  desc: string
  primary: string
  cta: string
  vars: Record<string, string>
}

export const THEMES: ThemeConfig[] = [
  {
    id: 'navy-orange',
    name: 'Navy + Orange',
    desc: 'Current — trusted, energetic',
    primary: '#1B3F7A',
    cta: '#F97316',
    vars: {
      '--color-navy': '#1B3F7A',
      '--color-navy-dark': '#142d5a',
      '--color-navy-light': '#2a5aad',
      '--color-orange': '#F97316',
      '--color-orange-dark': '#ea6c0b',
      '--color-orange-light': '#fb923c',
    },
  },
  {
    id: 'navy-emerald',
    name: 'Navy + Emerald',
    desc: 'NZ green — fresh & local',
    primary: '#1B3F7A',
    cta: '#059669',
    vars: {
      '--color-navy': '#1B3F7A',
      '--color-navy-dark': '#142d5a',
      '--color-navy-light': '#2a5aad',
      '--color-orange': '#059669',
      '--color-orange-dark': '#047857',
      '--color-orange-light': '#10b981',
    },
  },
  {
    id: 'charcoal-orange',
    name: 'Charcoal + Orange',
    desc: 'Darker, more modern',
    primary: '#1C2B3A',
    cta: '#F97316',
    vars: {
      '--color-navy': '#1C2B3A',
      '--color-navy-dark': '#0f1c27',
      '--color-navy-light': '#2d4357',
      '--color-orange': '#F97316',
      '--color-orange-dark': '#ea6c0b',
      '--color-orange-light': '#fb923c',
    },
  },
  {
    id: 'navy-golden',
    name: 'Navy + Golden',
    desc: 'Warm yellow-orange — premium feel',
    primary: '#1B3F7A',
    cta: '#F59E0B',
    vars: {
      '--color-navy': '#1B3F7A',
      '--color-navy-dark': '#142d5a',
      '--color-navy-light': '#2a5aad',
      '--color-orange': '#F59E0B',
      '--color-orange-dark': '#d97706',
      '--color-orange-light': '#fbbf24',
    },
  },
  {
    id: 'teal-amber',
    name: 'Teal + Amber',
    desc: 'Sophisticated & unique',
    primary: '#0F4C5C',
    cta: '#D97706',
    vars: {
      '--color-navy': '#0F4C5C',
      '--color-navy-dark': '#093540',
      '--color-navy-light': '#186475',
      '--color-orange': '#D97706',
      '--color-orange-dark': '#b45309',
      '--color-orange-light': '#f59e0b',
    },
  },
]

export const STORAGE_KEY = 'nasl-theme'
