import React from 'react'

const paths = {
  'Fútbol': 'M12 8l4 3-1.5 4.5h-5L8 11z M12 8V3m4 8 5-2m-6.5 6.5 3 4m-8-4-3 4M8 11 3 9',
  'Básquet': 'M3 12h18M12 3v18M5 6c7 1 7 11 0 12M19 6c-7 1-7 11 0 12',
  'Tenis': 'M5 6c1 5 5 5 7 6s5 3 5 7M7 4c0 4 4 5 7 6s5 3 6 6',
  'eSports': 'M7 7h10c2 0 3 2 4 5l1 4c0 2-2 3-4 1l-2-2H8l-2 2c-2 2-4 1-4-1l1-4c1-3 2-5 4-5z M6 11h4m-2-2v4m7-1h.01m3-2h.01',
  'UFC': 'M5 5h14l3 3v8l-3 3H5l-3-3V8z M8 8h8l1 2-2 2 2 2-1 2H8l-1-2 2-2-2-2z',
  'Rugby': 'M4 20C2 10 10 2 20 4c2 10-6 18-16 16zM4 20 20 4M9 12l3 3m0-6 3 3',
  'Boxeo': 'M8 21v-5l-4-4a2 2 0 0 1 3-3l2 2V7a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v5l-3 4v5zM8 17h9',
  'Automovilismo': 'M4 21V3m0 1h15v12H4m5-12v12m5-12v12M4 8h15M4 12h15',
  'Golf': 'M8 21h8m-4 0V3l8 4-8 4M4 17h.01',
  'Vóley': 'M12 12 7 5m5 7h9m-9 0-4 8M4 8l6 8m0-13 6 9m-2 8 4-8',
}
const ballSports = ['Fútbol', 'Básquet', 'Tenis', 'Vóley']

export function SportIcon({ sport }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ballSports.includes(sport) && <circle cx="12" cy="12" r="9" />}
      <path d={paths[sport]} />
    </svg>
  )
}
