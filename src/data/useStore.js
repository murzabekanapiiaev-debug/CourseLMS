import { useState } from 'react'

// useState that persists to localStorage
export const useStore = (key, initial) => {
  const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? initial)
  const update = (next) => {
    setValue(next)
    localStorage.setItem(key, JSON.stringify(next))
  }
  return [value, update]
}
