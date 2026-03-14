import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function Wishlist() {
    const { items, removeItem } = useWishlist()
    const { addItem } = useCart()

    const handleMoveToCart = (item) => {
        addItem(item, 1)
        removeItem(item.id)
    }

    return (
        <>
            <Helmet>
                <title>Wishlist — LUXE</title>
            </Helmet>

            <section className="pt-24 sm:pt-28 pb-24">
                <div className="max-w-5xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center gap-3 sm:gap-4">
                        <h1 className="font-display text-2xl md:text-4xl">Wishlist</h1>
                        {items.length > 0 && (
                            <span className="bg-gold/10 text-gold text-xs font-body tracking-wide px-3 py-1 border border-gold/20">
                                {items.length} {items.length === 1 ? 'item' : 'items'}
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
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <p className="text-text font-display text-xl">Your wishlist is empty</p>
                            <p className="text-text-muted font-body text-sm mt-2">Save items you love for later.</p>
                            <Link
                                to="/"
                                className="mt-8 inline-block px-8 py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-colors"
                            >
                                Explore Collections
                            </Link>
                        </motion.div>
                    ) : (
                        <div className="mt-6 sm:mt-10 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                            <AnimatePresence>
                                {items.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                        className="bg-card border border-border overflow-hidden group hover:border-gold/20 transition-colors"
                                    >
                                        <Link to={`/product/${item.slug}`} className="block aspect-square overflow-hidden product-img-wrap relative">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-contain p-3 sm:p-4 group-hover:scale-105 transition-transform duration-700"
                                            />
                                            {item.tag && (
                                                <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-gold/90 text-bg text-[8px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.15em] uppercase font-body px-2 sm:px-3 py-0.5 sm:py-1">
                                                    {item.tag}
                                                </span>
                                            )}
                                        </Link>
                                        <div className="p-3 sm:p-5">
                                            <Link to={`/product/${item.slug}`}>
                                                <p className="text-text-muted text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase font-body">{item.brand}</p>
                                                <h3 className="font-display text-sm sm:text-lg mt-1 group-hover:text-gold transition-colors leading-tight">{item.name}</h3>
                                            </Link>
                                            <p className="text-gold font-body text-xs sm:text-sm mt-1.5 sm:mt-2">{formatPrice(item.price)}</p>
                                            <div className="mt-3 sm:mt-4 flex gap-1.5 sm:gap-2">
                                                <button
                                                    onClick={() => handleMoveToCart(item)}
                                                    className="flex-1 py-2 sm:py-2.5 bg-gold text-bg font-body text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.15em] uppercase hover:bg-gold-light transition-colors"
                                                >
                                                    Move to Bag
                                                </button>
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="px-2.5 sm:px-3 py-2 sm:py-2.5 border border-border text-text-muted hover:text-red-400 hover:border-red-400/30 hover:bg-red-400/5 transition-all"
                                                    title="Remove from wishlist"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}
