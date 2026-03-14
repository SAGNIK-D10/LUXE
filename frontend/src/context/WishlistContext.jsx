import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { supabase, supabaseConfigured } from '../lib/supabase'

const WishlistContext = createContext(null)

const WISH_KEY = 'luxe_wishlist'

function loadWishlist() {
    try {
        const raw = localStorage.getItem(WISH_KEY)
        return raw ? JSON.parse(raw) : []
    } catch {
        return []
    }
}

export function WishlistProvider({ children }) {
    const [items, setItems] = useState(loadWishlist)
    const [userId, setUserId] = useState(null)

    // Listen for auth changes
    useEffect(() => {
        if (!supabaseConfigured || !supabase) return

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUserId(session?.user?.id ?? null)
        })

        supabase.auth.getSession().then(({ data: { session } }) => {
            setUserId(session?.user?.id ?? null)
        })

        return () => subscription.unsubscribe()
    }, [])

    // When user logs in, sync wishlist from DB
    useEffect(() => {
        if (!userId || !supabaseConfigured || !supabase) return

        const fetchWishlist = async () => {
            const { data, error } = await supabase
                .from('wishlist')
                .select('product_slug, product_data')
                .eq('user_id', userId)

            if (!error && data) {
                const dbItems = data.map(row => row.product_data)
                if (dbItems.length > 0) {
                    setItems(dbItems)
                }
            }
        }

        fetchWishlist()
    }, [userId])

    // Persist to localStorage
    useEffect(() => {
        localStorage.setItem(WISH_KEY, JSON.stringify(items))
    }, [items])

    const addItem = useCallback((product) => {
        setItems(prev => {
            if (prev.some(i => i.id === product.id)) return prev
            return [...prev, product]
        })

        // Save to Supabase if logged in
        if (userId && supabaseConfigured && supabase) {
            supabase.from('wishlist').upsert({
                user_id: userId,
                product_slug: product.slug,
                product_data: {
                    id: product.id,
                    name: product.name,
                    slug: product.slug,
                    price: product.price,
                    image: product.image,
                    brand: product.brand,
                    category: product.category,
                },
            }, { onConflict: 'user_id,product_slug' }).then(() => { })
        }
    }, [userId])

    const removeItem = useCallback((id) => {
        const item = items.find(i => i.id === id)
        setItems(prev => prev.filter(i => i.id !== id))

        // Remove from Supabase if logged in
        if (userId && supabaseConfigured && supabase && item) {
            supabase.from('wishlist')
                .delete()
                .eq('user_id', userId)
                .eq('product_slug', item.slug)
                .then(() => { })
        }
    }, [userId, items])

    const isWishlisted = (id) => items.some(i => i.id === id)

    const toggleWishlist = useCallback((product) => {
        if (isWishlisted(product.id)) {
            removeItem(product.id)
        } else {
            addItem(product)
        }
    }, [addItem, removeItem, items])

    return (
        <WishlistContext.Provider value={{ items, addItem, removeItem, isWishlisted, toggleWishlist }}>
            {children}
        </WishlistContext.Provider>
    )
}

export const useWishlist = () => useContext(WishlistContext)
