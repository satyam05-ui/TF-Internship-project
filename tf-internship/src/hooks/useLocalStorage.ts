import { useEffect, useState } from 'react'

/** Read a value from LocalStorage and keep it in sync when React state changes. */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const savedValue = window.localStorage.getItem(key)
      return savedValue === null ? initialValue : (JSON.parse(savedValue) as T)
    } catch {
      // Use the starter value if storage is blocked or contains invalid JSON.
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn('TF could not save changes to browser storage.', error)
    }
  }, [key, value])

  return [value, setValue] as const
}
