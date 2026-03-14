import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function Cart() {
    const { items, removeItem, updateQty, total, count } = useCart()

    return (
        <>
            <Helmet>
                <title>Shopping Bag — LUXE</title>
            </Helmet>

            <section className="pt-24 sm:pt-28 pb-24">
                <div className="max-w-5xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center gap-3 sm:gap-4">
                        <h1 className="font-display text-2xl md:text-4xl">Shopping Bag</h1>
                        {count > 0 && (
                            <span className="bg-gold/10 text-gold text-xs font-body tracking-wide px-3 py-1 border border-gold/20">
                                {count} {count === 1 ? 'item' : 'items'}
                            </span>
                        )}
                    </div>

                    {items.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-16 text-center py-20 border border-border bg-card"
                        >
                            <div className="w-20 h-20 mx-auto mb-6 border border-border rounded-full flex items-center justify-center">
                                <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                            </div>
                            <p className="text-text font-display text-xl">Your bag is empty</p>
                            <p className="text-text-muted font-body text-sm mt-2">Explore our collections to find something exquisite.</p>
                            <Link
                                to="/"
                                className="mt-8 inline-block px-8 py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-colors"
                            >
                                Continue Shopping
                            </Link>
                        </motion.div>
                    ) : (
                        <div className="mt-6 sm:mt-10 grid lg:grid-cols-3 gap-6 sm:gap-10">
                            {/* Items */}
                            <div className="lg:col-span-2 space-y-4">
                                <AnimatePresence>
                                    {items.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: -50, height: 0, marginBottom: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="flex gap-3 sm:gap-5 bg-card border border-border p-3 sm:p-4 hover:border-gold/20 transition-colors"
                                        >
                                            <Link to={`/product/${item.slug}`} className="w-20 h-20 sm:w-28 sm:h-28 flex-shrink-0 product-img-wrap overflow-hidden">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1.5 sm:p-2 hover:scale-105 transition-transform duration-500" />
                                            </Link>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between gap-4">
                                                    <div className="min-w-0">
                                                        <Link to={`/product/${item.slug}`} className="font-display text-sm sm:text-base hover:text-gold transition-colors block truncate">
                                                            {item.name}
                                                        </Link>
                                                        <p className="text-text-muted text-[10px] tracking-[0.15em] uppercase font-body mt-1">{item.brand}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => removeItem(item.id)}
                                                        className="flex-shrink-0 w-7 h-7 flex items-center justify-center text-text-muted hover:text-red-400 hover:bg-red-400/10 transition-all rounded-full"
                                                        title="Remove item"
                                                    >
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    </button>
                                                </div>
                                                <div className="flex items-end justify-between mt-4">
                                                    <div className="flex items-center border border-border">
                                                        <button
                                                            onClick={() => updateQty(item.id, item.qty - 1)}
                                                            className="px-3 py-1.5 text-text-muted hover:text-gold transition-colors text-sm"
                                                        >
                                                            −
                                                        </button>
                                                        <span className="px-3 py-1.5 font-body text-sm min-w-[30px] text-center border-x border-border">{item.qty}</span>
                                                        <button
                                                            onClick={() => updateQty(item.id, item.qty + 1)}
                                                            className="px-3 py-1.5 text-text-muted hover:text-gold transition-colors text-sm"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-gold font-display text-base sm:text-lg">{formatPrice(item.price * item.qty)}</p>
                                                        {item.qty > 1 && (
                                                            <p className="text-text-muted font-body text-[10px] mt-0.5">{formatPrice(item.price)} each</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            {/* Summary */}
                            <div className="lg:col-span-1">
                                <div className="bg-card border border-border p-6 sticky top-28">
                                    <h3 className="font-display text-base tracking-caps">Order Summary</h3>
                                    <div className="w-8 h-px bg-gold/30 mt-3 mb-5" />
                                    <div className="space-y-3 text-sm font-body">
                                        <div className="flex justify-between text-text-muted">
                                            <span>Subtotal ({count} items)</span>
                                            <span>{formatPrice(total)}</span>
                                        </div>
                                        <div className="flex justify-between text-text-muted">
                                            <span>Shipping</span>
                                            <span className="text-gold text-xs tracking-wide">COMPLIMENTARY</span>
                                        </div>
                                        <div className="flex justify-between text-text-muted">
                                            <span>Tax (included)</span>
                                            <span>—</span>
                                        </div>
                                        <div className="border-t border-border pt-4 flex justify-between items-baseline">
                                            <span className="font-display text-sm tracking-caps">Total</span>
                                            <span className="text-gold font-display text-xl">{formatPrice(total)}</span>
                                        </div>
                                    </div>
                                    <Link
                                        to="/checkout"
                                        className="mt-6 block text-center py-3.5 bg-gold text-bg font-body text-sm tracking-[0.2em] uppercase hover:bg-gold-light hover:shadow-gold transition-all"
                                    >
                                        Checkout
                                    </Link>
                                    <Link
                                        to="/"
                                        className="mt-3 block text-center py-3 text-text-muted font-body text-xs tracking-caps uppercase hover:text-gold transition-colors"
                                    >
                                        Continue Shopping
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}
