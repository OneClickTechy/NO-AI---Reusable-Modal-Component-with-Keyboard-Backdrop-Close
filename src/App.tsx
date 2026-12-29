import { useEffect, useState } from "react"

function App() {
  const [searchKey, setSearchKey] = useState<string | undefined>(undefined)

  const debouncedSearchKey = useDebouce(searchKey, 500)

  useEffect(() => {
    if (!debouncedSearchKey) return;
    console.log("API Call with: ", debouncedSearchKey)
  }, [debouncedSearchKey])

  return (
    <>
      <input type="search" value={searchKey} onChange={(event) => setSearchKey(event.target.value)} />
    </>
  )
}
export default App

function useDebouce<T>(value: T, delay: number = 500) {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useState

  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedValue(value)
    }, delay);
    return () => {
      clearTimeout(id)
    }
  }, [value, delay])

  return debouncedValue;
}
