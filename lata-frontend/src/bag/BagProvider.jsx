import { useEffect, useState } from 'react'
import { BagContext } from './useBag.js'

const STORAGE_KEY = 'lata-bag'

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function BagProvider({ children }) {
  const [items, setItems] = useState(loadBag)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  function addItem(item) {
    setItems((current) => {
      if (!current.some((i) => i.key === item.key)) {
        return [...current, { ...item, quantity: 1 }]
      }
      return current.map((i) =>
        i.key === item.key ? { ...i, quantity: Math.min(i.quantity + 1, 20) } : i,
      )
    })
  }

  const count = items.reduce((sum, i) => sum + i.quantity, 0)

  return <BagContext value={{ items, count, addItem }}>{children}</BagContext>
}

export default BagProvider