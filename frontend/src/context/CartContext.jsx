import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext(null)

const CART_KEY = 'luxe_cart'

function loadCart() {
    try {
        const raw = localStorage.getItem(CART_KEY)
        return raw ? JSON.parse(raw) : []
    } catch {
        return []
    }
}

export function CartProvider({ children }) {
    const [items, setItems] = useState(loadCart)

    useEffect(() => {
        localStorage.setItem(CART_KEY, JSON.stringify(items))
    }, [items])

    const addItem = (product, qty = 1) => {
        setItems(prev => {
            const idx = prev.findIndex(i => i.id === product.id)
            if (idx > -1) {
                const next = [...prev]
                next[idx] = { ...next[idx], qty: next[idx].qty + qty }
                return next
            }
            return [...prev, { ...product, qty }]
        })
    }

    const removeItem = (id) => {
        setItems(prev => prev.filter(i => i.id !== id))
    }

    const updateQty = (id, qty) => {
        if (qty < 1) return removeItem(id)
        setItems(prev => prev.map(i => (i.id === id ? { ...i, qty } : i)))
    }

    const clearCart = () => setItems([])

    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
    const count = items.reduce((sum, i) => sum + i.qty, 0)

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, total, count }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)
