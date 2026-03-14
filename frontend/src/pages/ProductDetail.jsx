import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { getProductBySlug, formatPrice, allProducts } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function ProductDetail() {
    const { slug } = useParams()
    const product = getProductBySlug(slug)
    const { addItem } = useCart()
    const { isWishlisted, toggleWishlist } = useWishlist()
    const [qty, setQty] = useState(1)
    const [activeImg, setActiveImg] = useState(0)
    const [added, setAdded] = useState(false)

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="font-display text-6xl text-gold/20 mb-4">404</p>
                    <h1 className="font-display text-3xl text-text">Product Not Found</h1>
                    <Link to="/" className="mt-6 inline-block text-gold font-body hover:text-gold-light transition-colors text-sm tracking-caps uppercase">
                        Return Home
                    </Link>
                </div>
            </div>
        )
    }

    const handleAdd = () => {
        addItem(product, qty)
        setAdded(true)
        setTimeout(() => setAdded(false), 2000)
    }

    // Get related products (same category, exclude current)
    const related = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

    return (
        <>
            <Helmet>
                <title>{product.name} — LUXE</title>
                <meta name="description" content={product.description} />
            </Helmet>

            <section className="pt-24 sm:pt-28 pb-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    {/* Breadcrumb */}
                    <div className="mb-4 sm:mb-8 flex items-center gap-2 text-text-muted text-[10px] sm:text-xs font-body tracking-wide overflow-x-auto">
                        <Link to="/" className="hover:text-gold transition-colors whitespace-nowrap">Home</Link>
                        <span className="text-gold/40">◆</span>
                        <Link to={`/${product.category}`} className="hover:text-gold transition-colors capitalize whitespace-nowrap">{product.category}</Link>
                        <span className="text-gold/40">◆</span>
                        <span className="text-text truncate">{product.name}</span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-20">
                        {/* Images */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="aspect-square product-img-wrap border border-border overflow-hidden relative group">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={activeImg}
                                        src={product.images[activeImg]}
                                        alt={product.name}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="w-full h-full object-contain p-4 sm:p-6 group-hover:scale-105 transition-transform duration-700"
                                    />
                                </AnimatePresence>
                                {product.tag && (
                                    <span className="absolute top-4 left-4 bg-gold/90 text-bg text-[10px] tracking-[0.15em] uppercase font-body px-3 py-1">
                                        {product.tag}
                                    </span>
                                )}
                            </div>
                            {product.images.length > 1 && (
                                <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
                                    {product.images.map((img, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setActiveImg(i)}
                                            className={`w-16 h-16 sm:w-20 sm:h-20 border overflow-hidden product-img-wrap transition-all duration-300 ${i === activeImg ? 'border-gold shadow-gold' : 'border-border hover:border-gold/40 opacity-60 hover:opacity-100'
                                                }`}
                                        >
                                            <img src={img} alt="" className="w-full h-full object-contain p-1 sm:p-2" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </motion.div>

                        {/* Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <p className="text-gold text-xs tracking-[0.3em] uppercase font-body">{product.brand}</p>
                            <h1 className="font-display text-3xl md:text-4xl mt-3">{product.name}</h1>
                            <p className="font-display text-2xl text-gold mt-4">{formatPrice(product.price)}</p>
                            <p className="text-text-muted text-xs font-body mt-1 tracking-wide">Inclusive of all taxes</p>

                            <div className="w-12 h-px bg-gold/30 my-6" />

                            <p className="text-text-muted font-body leading-relaxed">{product.description}</p>

                            {/* Details */}
                            <div className="mt-8 border-t border-border pt-6">
                                <h3 className="font-display text-xs tracking-[0.2em] uppercase text-gold mb-4">Specifications</h3>
                                <ul className="space-y-3">
                                    {product.details.map((d, i) => (
                                        <li key={i} className="text-text-muted font-body text-sm flex items-start gap-3">
                                            <span className="text-gold text-[8px] mt-1.5">◆</span>
                                            {d}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Actions */}
                            <div className="mt-8 space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center border border-border">
                                        <button
                                            onClick={() => setQty(Math.max(1, qty - 1))}
                                            className="px-4 py-3 text-text-muted hover:text-gold transition-colors font-body text-lg"
                                        >
                                            −
                                        </button>
                                        <span className="px-5 py-3 font-body text-sm min-w-[40px] text-center">{qty}</span>
                                        <button
                                            onClick={() => setQty(qty + 1)}
                                            className="px-4 py-3 text-text-muted hover:text-gold transition-colors font-body text-lg"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => toggleWishlist(product)}
                                        className={`p-3.5 border transition-all duration-300 ${isWishlisted(product.id)
                                            ? 'border-gold bg-gold/10 text-gold'
                                            : 'border-border text-text-muted hover:text-gold hover:border-gold/50'
                                            }`}
                                        title={isWishlisted(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                    >
                                        <svg className="w-5 h-5" fill={isWishlisted(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </button>
                                </div>

                                <button
                                    onClick={handleAdd}
                                    className={`w-full py-4 font-body text-sm tracking-[0.2em] uppercase transition-all duration-300 ${added
                                        ? 'bg-emerald-800/80 text-white border border-emerald-700'
                                        : 'bg-gold text-bg hover:bg-gold-light hover:shadow-gold'
                                        }`}
                                >
                                    {added ? '✓ Added to Bag' : `Add to Bag — ${formatPrice(product.price * qty)}`}
                                </button>
                            </div>

                            {/* Trust signals */}
                            <div className="mt-8 grid grid-cols-2 gap-4">
                                {[
                                    { icon: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8', text: 'Luxury packaging' },
                                    { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', text: 'Authenticity certified' },
                                    { icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', text: '30-day returns' },
                                    { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', text: 'Free shipping India' },
                                ].map(({ icon, text }) => (
                                    <div key={text} className="flex items-center gap-2.5 text-text-muted">
                                        <svg className="w-4 h-4 text-gold/70 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={icon} />
                                        </svg>
                                        <span className="font-body text-xs">{text}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {related.length > 0 && (
                <section className="py-20 bg-surface border-t border-border">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body flex items-center gap-3">
                            <span className="w-8 h-px bg-gold" />
                            You May Also Like
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
                            {related.map((p) => (
                                <Link
                                    key={p.id}
                                    to={`/product/${p.slug}`}
                                    className="group bg-card border border-border hover:border-gold/30 transition-all duration-500 overflow-hidden"
                                >
                                    <div className="aspect-square overflow-hidden product-img-wrap">
                                        <img src={p.image} alt={p.name} className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-700" />
                                    </div>
                                    <div className="p-4">
                                        <h4 className="font-display text-sm group-hover:text-gold transition-colors">{p.name}</h4>
                                        <p className="text-gold font-body text-xs mt-1">{formatPrice(p.price)}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    )
}
