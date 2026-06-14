import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

const makeKey = (item) =>
  `${item.productId}|${JSON.stringify(item.options || [])}|${item.observation || ''}`

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  // item: { productId, name, image, unitPrice (number), oldUnitPrice?, qty, options?, observation? }
  const addItem = (item) => {
    const key = makeKey(item)
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + item.qty } : i))
      }
      return [...prev, { ...item, key, options: item.options || [], observation: item.observation || '' }]
    })
  }

  const updateQty = (key, qty) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.key !== key))
    } else {
      setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)))
    }
  }

  const removeItem = (key) => setItems((prev) => prev.filter((i) => i.key !== key))

  const clear = () => setItems([])

  const total = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0)
  const count = items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clear, total, count }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be inside CartProvider')
  return ctx
}
