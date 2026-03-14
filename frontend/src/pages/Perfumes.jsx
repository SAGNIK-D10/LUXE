import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { perfumesMen, perfumesWomen, perfumesNiche, perfumes as allPerfumes, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    }),
}

const categories = [
    { key: 'all', label: 'All Fragrances', data: null },
    { key: 'men', label: 'For Him', data: perfumesMen },
    { key: 'women', label: 'For Her', data: perfumesWomen },
    { key: 'niche', label: 'Niche & Premium', data: perfumesNiche },
]

const sortOptions = [
    { label: 'Featured', fn: () => 0 },
    { label: 'Price: Low to High', fn: (a, b) => a.price - b.price },
    { label: 'Price: High to Low', fn: (a, b) => b.price - a.price },
    { label: 'Brand: A–Z', fn: (a, b) => a.brand.localeCompare(b.brand) },
]

export default function Perfumes() {
    const [activeCategory, setActiveCategory] = useState('all')
    const [sortIdx, setSortIdx] = useState(0)
    const { addItem } = useCart()
    const { isWishlisted, toggleWishlist } = useWishlist()

    const filtered = activeCategory === 'all'
        ? allPerfumes
        : categories.find(c => c.key === activeCategory)?.data || allPerfumes
    const sorted = [...filtered].sort(sortOptions[sortIdx].fn)

    return (
        <>
            <Helmet>
                <title>Perfumes — LUXE</title>
                <meta name="description" content="Discover iconic luxury fragrances from the world's finest houses — Dior, Chanel, Tom Ford, Creed, and more." />
            </Helmet>

            {/* Hero banner */}
            <section className="relative pt-20 overflow-hidden">
                <div className="h-72 md:h-80 bg-gradient-to-b from-surface to-bg flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.08),transparent_70%)]" />
                    <div className="relative z-10 text-center px-6">
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-gold text-xs tracking-[0.3em] uppercase font-body flex items-center justify-center gap-3"
                        >
                            <span className="w-8 h-px bg-gold" />
                            Haute Parfumerie
                            <span className="w-8 h-px bg-gold" />
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15, duration: 0.7 }}
                            className="font-display text-3xl md:text-6xl mt-4"
                        >
                            Iconic Fragrances
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="mt-3 text-text-muted font-body max-w-lg mx-auto text-sm leading-relaxed"
                        >
                            From Dior Sauvage to Baccarat Rouge 540 — the world's most coveted scents, curated for India.
                        </motion.p>
                    </div>
                </div>
            </section>

            <section className="pb-24 pt-4">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    {/* Category Tabs */}
                    <div className="flex flex-wrap items-center gap-2 mb-6 overflow-x-auto pb-1 -mx-1 px-1">
                        {categories.map(({ key, label }) => (
                            <button
                                key={key}
                                onClick={() => setActiveCategory(key)}
                                className={`px-4 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-xs font-body tracking-[0.12em] sm:tracking-[0.15em] uppercase transition-all duration-300 border whitespace-nowrap ${activeCategory === key
                                    ? 'bg-gold text-bg border-gold shadow-gold'
                                    : 'bg-transparent text-text-muted border-border hover:border-gold/40 hover:text-gold'
                                    }`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* Toolbar */}
                    <div className="flex items-center justify-between mb-10 border-b border-border pb-5">
                        <p className="text-text-muted text-sm font-body">
                            {sorted.length} {sorted.length === 1 ? 'fragrance' : 'fragrances'}
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="text-text-muted text-xs font-body tracking-wide hidden sm:inline">Sort:</span>
                            <select
                                value={sortIdx}
                                onChange={(e) => setSortIdx(Number(e.target.value))}
                                className="bg-surface border border-border text-text font-body text-xs px-3 py-2 focus:border-gold focus:outline-none transition-colors cursor-pointer appearance-none"
                            >
                                {sortOptions.map((opt, i) => (
                                    <option key={i} value={i}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Grid */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory + sortIdx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6"
                        >
                            {sorted.map((product, i) => (
                                <motion.div
                                    key={product.id}
                                    initial="hidden"
                                    animate="visible"
                                    custom={i}
                                    variants={fadeUp}
                                    className="group"
                                >
                                    <div className="relative bg-card border border-border hover:border-gold/30 transition-all duration-500 overflow-hidden">
                                        {product.tag && (
                                            <span className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 bg-gold/90 text-bg text-[8px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.15em] uppercase font-body px-2 sm:px-3 py-0.5 sm:py-1">
                                                {product.tag}
                                            </span>
                                        )}

                                        <button
                                            onClick={() => toggleWishlist(product)}
                                            className={`absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 ${isWishlisted(product.id)
                                                ? 'bg-gold text-bg'
                                                : 'bg-bg/60 backdrop-blur-sm text-text-muted hover:bg-gold/20 hover:text-gold opacity-0 group-hover:opacity-100'
                                                }`}
                                        >
                                            <svg className="w-3.5 h-3.5" fill={isWishlisted(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                        </button>

                                        <button
                                            onClick={() => addItem(product, 1)}
                                            className="absolute bottom-[100px] sm:bottom-[125px] left-2 right-2 sm:left-3 sm:right-3 z-10 py-2 sm:py-2.5 bg-gold/95 text-bg text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.15em] uppercase font-body hover:bg-gold-light transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 backdrop-blur-sm"
                                        >
                                            Add to Bag
                                        </button>

                                        <Link to={`/product/${product.slug}`}>
                                            <div className="aspect-square sm:aspect-[4/5] overflow-hidden product-img-wrap">
                                                <img src={product.image} alt={product.name} className="w-full h-full object-contain p-3 sm:p-4 group-hover:scale-105 transition-transform duration-700" />
                                            </div>
                                            <div className="p-3 sm:p-5">
                                                <div className="flex items-center gap-1 sm:gap-2">
                                                    <p className="text-text-muted text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase font-body">{product.brand}</p>
                                                    {product.subcategory && (
                                                        <>
                                                            <span className="text-border text-[7px] sm:text-[8px]">•</span>
                                                            <p className="text-text-muted/50 text-[8px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.15em] uppercase font-body">
                                                                {product.subcategory === 'men' ? 'Him' : product.subcategory === 'women' ? 'Her' : 'Unisex'}
                                                            </p>
                                                        </>
                                                    )}
                                                </div>
                                                <h3 className="font-display text-sm sm:text-lg mt-1 sm:mt-1.5 group-hover:text-gold transition-colors leading-tight">{product.name}</h3>
                                                <p className="text-text-muted font-body text-[10px] sm:text-xs mt-1 sm:mt-1.5 line-clamp-2 leading-relaxed hidden sm:block">{product.description}</p>
                                                <p className="text-gold font-body mt-2 sm:mt-3 text-xs sm:text-sm">{formatPrice(product.price)}</p>
                                            </div>
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>
        </>
    )
}
