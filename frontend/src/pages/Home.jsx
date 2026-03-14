import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { watches, perfumes, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

gsap.registerPlugin(ScrollTrigger)

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    }),
}

export default function Home() {
    const heroRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-title span', {
                y: 120,
                opacity: 0,
                duration: 1.2,
                stagger: 0.06,
                ease: 'power4.out',
                delay: 0.3,
            })
            gsap.from('.hero-sub', {
                opacity: 0,
                y: 30,
                duration: 1,
                delay: 1,
                ease: 'power3.out',
            })
            gsap.from('.hero-badge', {
                opacity: 0,
                y: -20,
                duration: 0.8,
                delay: 0.1,
                ease: 'power3.out',
            })
        }, heroRef)
        return () => ctx.revert()
    }, [])

    return (
        <>
            <Helmet>
                <title>LUXE — Luxury Watches & Perfumes</title>
                <meta name="description" content="Curating the finest luxury timepieces and fragrances for the discerning connoisseur." />
            </Helmet>

            {/* Hero */}
            <section
                ref={heroRef}
                className="relative min-h-screen flex items-center justify-center overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg to-surface" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.1),transparent_70%)]" />
                {/* Decorative line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

                <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                    <p className="hero-badge text-gold/70 text-xs tracking-[0.4em] uppercase font-body mb-8">
                        ✦ Est. 1872 ✦ Geneva ✦
                    </p>
                    <h1 className="hero-title font-display text-4xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight text-text overflow-hidden">
                        {'The Art of'.split('').map((char, i) => (
                            <span key={i} className="inline-block">{char === ' ' ? '\u00A0' : char}</span>
                        ))}
                        <br />
                        {'Refinement'.split('').map((char, i) => (
                            <span key={`b-${i}`} className="inline-block text-gold">{char}</span>
                        ))}
                    </h1>
                    <p className="hero-sub mt-6 md:mt-8 text-text-muted text-base md:text-xl font-body max-w-xl mx-auto leading-relaxed px-2">
                        Curating the finest luxury timepieces and fragrances for the discerning connoisseur.
                    </p>
                    <div className="hero-sub mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2">
                        <Link
                            to="/watches"
                            className="group px-10 py-4 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-all duration-300 hover:shadow-gold"
                        >
                            <span className="flex items-center justify-center gap-2">
                                Explore Watches
                                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </span>
                        </Link>
                        <Link
                            to="/perfumes"
                            className="group px-10 py-4 border border-gold/60 text-gold font-body text-sm tracking-caps uppercase hover:bg-gold hover:text-bg transition-all duration-300"
                        >
                            <span className="flex items-center justify-center gap-2">
                                Discover Perfumes
                                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted">
                    <span className="text-[10px] tracking-[0.3em] uppercase font-body">Scroll</span>
                    <div className="w-px h-8 bg-gradient-to-b from-gold/50 to-transparent animate-pulse" />
                </div>
            </section>

            {/* Featured Watches */}
            <section className="py-28 bg-surface relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex flex-col md:flex-row md:items-end md:justify-between mb-14"
                    >
                        <div>
                            <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.3em] uppercase font-body flex items-center gap-3">
                                <span className="w-8 h-px bg-gold" />
                                Haute Horlogerie
                            </motion.p>
                            <motion.h2 variants={fadeUp} custom={1} className="font-display text-4xl md:text-5xl mt-3">
                                Exquisite Timepieces
                            </motion.h2>
                        </div>
                        <motion.div variants={fadeUp} custom={2}>
                            <Link
                                to="/watches"
                                className="group mt-4 md:mt-0 inline-flex items-center gap-2 text-gold text-sm tracking-caps uppercase font-body hover:text-gold-light transition-colors"
                            >
                                View All
                                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </motion.div>
                    </motion.div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                        {watches.slice(0, 4).map((watch, i) => (
                            <ProductCard key={watch.id} product={watch} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Craftsmanship Banner */}
            <section className="py-28 bg-bg relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(201,168,76,0.06),transparent_60%)]" />
                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        className="grid md:grid-cols-2 gap-16 items-center"
                    >
                        <div>
                            <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.3em] uppercase font-body flex items-center gap-3">
                                <span className="w-8 h-px bg-gold" />
                                Our Philosophy
                            </motion.p>
                            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl md:text-5xl mt-3 leading-tight">
                                Craftsmanship <br />
                                <span className="text-gold">Beyond Compare</span>
                            </motion.h2>
                            <motion.p variants={fadeUp} custom={2} className="mt-6 text-text-muted font-body leading-relaxed text-lg">
                                Every piece in our collection is a testament to centuries of artisanal mastery. We partner exclusively
                                with ateliers who share our uncompromising commitment to excellence.
                            </motion.p>
                            <motion.div variants={fadeUp} custom={3} className="mt-10 grid grid-cols-3 gap-8">
                                {[
                                    { num: '150+', label: 'Master Artisans' },
                                    { num: '50+', label: 'Years of Heritage' },
                                    { num: '100%', label: 'Authenticity' },
                                ].map(({ num, label }) => (
                                    <div key={label} className="text-center md:text-left">
                                        <span className="font-display text-3xl text-gold">{num}</span>
                                        <p className="text-text-muted text-xs font-body mt-1 tracking-wide">{label}</p>
                                    </div>
                                ))}
                            </motion.div>
                        </div>
                        <motion.div
                            variants={fadeUp}
                            custom={2}
                            className="aspect-[4/5] bg-card border border-border overflow-hidden relative group"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=600&q=80"
                                alt="Luxury watch craftsmanship"
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Perfumes */}
            <section className="py-28 bg-surface relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex flex-col md:flex-row md:items-end md:justify-between mb-14"
                    >
                        <div>
                            <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.3em] uppercase font-body flex items-center gap-3">
                                <span className="w-8 h-px bg-gold" />
                                Haute Parfumerie
                            </motion.p>
                            <motion.h2 variants={fadeUp} custom={1} className="font-display text-4xl md:text-5xl mt-3">
                                Signature Fragrances
                            </motion.h2>
                        </div>
                        <motion.div variants={fadeUp} custom={2}>
                            <Link
                                to="/perfumes"
                                className="group mt-4 md:mt-0 inline-flex items-center gap-2 text-gold text-sm tracking-caps uppercase font-body hover:text-gold-light transition-colors"
                            >
                                View All
                                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </motion.div>
                    </motion.div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                        {perfumes.slice(0, 4).map((perfume, i) => (
                            <ProductCard key={perfume.id} product={perfume} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter / CTA */}
            <section className="py-28 bg-bg relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.06),transparent_70%)]" />
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto px-6 text-center relative z-10"
                >
                    <motion.p variants={fadeUp} className="text-gold text-xs tracking-[0.3em] uppercase font-body">
                        ✦ The LUXE Experience ✦
                    </motion.p>
                    <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl md:text-4xl mt-4">
                        Elevate Your Everyday
                    </motion.h2>
                    <motion.p variants={fadeUp} custom={2} className="mt-4 text-text-muted font-body leading-relaxed">
                        Join our inner circle for exclusive previews, private sales, and early access to limited editions.
                    </motion.p>
                    <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-1 bg-surface border border-border px-5 py-3 text-text font-body text-sm focus:border-gold focus:outline-none transition-colors"
                        />
                        <button className="px-8 py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-colors whitespace-nowrap">
                            Join Now
                        </button>
                    </motion.div>
                </motion.div>
            </section>
        </>
    )
}

function ProductCard({ product, index }) {
    const { addItem } = useCart()
    const { isWishlisted, toggleWishlist } = useWishlist()

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            custom={index}
            variants={fadeUp}
            className="group"
        >
            <div className="relative bg-card border border-border hover:border-gold/30 transition-all duration-500 overflow-hidden">
                {/* Tag */}
                {product.tag && (
                    <span className="absolute top-3 left-3 z-10 bg-gold/90 text-bg text-[10px] tracking-[0.15em] uppercase font-body px-3 py-1">
                        {product.tag}
                    </span>
                )}

                {/* Wishlist button */}
                <button
                    onClick={(e) => { e.preventDefault(); toggleWishlist(product) }}
                    className={`absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 ${isWishlisted(product.id)
                        ? 'bg-gold text-bg'
                        : 'bg-bg/60 backdrop-blur-sm text-text-muted hover:bg-gold/20 hover:text-gold opacity-0 group-hover:opacity-100'
                        }`}
                >
                    <svg className="w-3.5 h-3.5" fill={isWishlisted(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>

                {/* Quick Add button */}
                <button
                    onClick={(e) => { e.preventDefault(); addItem(product, 1) }}
                    className="absolute bottom-[85px] sm:bottom-[105px] left-2 right-2 sm:left-3 sm:right-3 z-10 py-2 sm:py-2.5 bg-gold/95 text-bg text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.15em] uppercase font-body hover:bg-gold-light transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 backdrop-blur-sm"
                >
                    Add to Bag
                </button>

                <Link to={`/product/${product.slug}`}>
                    <div className="aspect-square overflow-hidden product-img-wrap">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-contain p-3 sm:p-4 group-hover:scale-110 transition-transform duration-700"
                        />
                    </div>
                    <div className="p-3 sm:p-5">
                        <p className="text-text-muted text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase font-body">{product.brand}</p>
                        <h3 className="font-display text-sm sm:text-lg mt-1 group-hover:text-gold transition-colors leading-tight">{product.name}</h3>
                        <p className="text-gold font-body mt-1.5 sm:mt-2 text-xs sm:text-sm">{formatPrice(product.price)}</p>
                    </div>
                </Link>
            </div>
        </motion.div>
    )
}
