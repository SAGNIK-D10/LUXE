import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase, supabaseConfigured } from '../lib/supabase'
import { formatPrice } from '../data/products'

export default function Orders() {
    const { user, loading: authLoading } = useAuth()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!user || !supabaseConfigured || !supabase) {
            setLoading(false)
            return
        }

        const fetchOrders = async () => {
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false })

            if (!error && data) {
                setOrders(data)
            }
            setLoading(false)
        }

        fetchOrders()
    }, [user])

    if (authLoading || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
        )
    }

    if (!user) {
        return (
            <section className="pt-28 pb-24">
                <div className="max-w-md mx-auto px-6 text-center py-20">
                    <h1 className="font-display text-3xl">Sign In Required</h1>
                    <p className="mt-4 text-text-muted font-body">Please sign in to view your orders.</p>
                    <Link
                        to="/login"
                        className="mt-8 inline-block px-8 py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-colors"
                    >
                        Sign In
                    </Link>
                </div>
            </section>
        )
    }

    const statusColors = {
        pending: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
        confirmed: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
        shipped: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
        delivered: 'text-green-400 bg-green-400/10 border-green-400/20',
        cancelled: 'text-red-400 bg-red-400/10 border-red-400/20',
    }

    return (
        <>
            <Helmet>
                <title>Order History — LUXE</title>
            </Helmet>

            <section className="pt-24 sm:pt-28 pb-24">
                <div className="max-w-3xl mx-auto px-6 lg:px-8">
                    <h1 className="font-display text-2xl sm:text-3xl md:text-4xl">Order History</h1>

                    {orders.length === 0 ? (
                        <div className="mt-16 text-center py-20 border border-border bg-card">
                            <svg className="w-16 h-16 mx-auto text-text-muted mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            <p className="text-text-muted font-body text-lg">No orders yet</p>
                            <p className="mt-2 text-text-muted font-body text-sm">Your order history will appear here.</p>
                            <Link
                                to="/"
                                className="mt-8 inline-block px-8 py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-colors"
                            >
                                Start Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="mt-8 space-y-4">
                            {orders.map(order => (
                                <div key={order.id} className="bg-card border border-border p-5 sm:p-6">
                                    {/* Header */}
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                                        <div>
                                            <p className="font-display text-sm tracking-caps">{order.order_number}</p>
                                            <p className="text-text-muted font-body text-xs mt-1">
                                                {new Date(order.created_at).toLocaleDateString('en-IN', {
                                                    day: 'numeric', month: 'long', year: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className={`text-[10px] font-body tracking-[0.15em] uppercase px-2.5 py-1 border ${statusColors[order.status] || 'text-text-muted bg-card border-border'}`}>
                                                {order.status}
                                            </span>
                                            <span className="text-gold font-display text-base">{formatPrice(order.total)}</span>
                                        </div>
                                    </div>

                                    {/* Items */}
                                    <div className="border-t border-border pt-4 space-y-3">
                                        {(order.items || []).map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-3">
                                                <div className="w-10 h-10 sm:w-12 sm:h-12 product-img-wrap overflow-hidden flex-shrink-0 border border-border">
                                                    <img src={item.image} alt="" className="w-full h-full object-contain p-0.5" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-body text-xs truncate">{item.name}</p>
                                                    <p className="text-text-muted font-body text-[10px]">
                                                        {item.brand} · Qty: {item.qty}
                                                    </p>
                                                </div>
                                                <p className="text-gold font-body text-xs flex-shrink-0">
                                                    {formatPrice(item.price * item.qty)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Payment + Shipping */}
                                    <div className="border-t border-border mt-4 pt-3 flex flex-wrap gap-x-6 gap-y-1 text-[10px] font-body text-text-muted tracking-wide">
                                        <span>Payment: {order.payment_method?.toUpperCase()}</span>
                                        <span>Ship to: {order.shipping_city}, {order.shipping_state}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}
