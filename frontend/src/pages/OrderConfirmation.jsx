import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'

export default function OrderConfirmation() {
    const { id } = useParams()

    return (
        <>
            <Helmet>
                <title>Order Confirmed — LUXE</title>
            </Helmet>

            <section className="pt-28 pb-24 min-h-screen flex items-center">
                <div className="max-w-2xl mx-auto px-6 text-center w-full">
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 180, damping: 16 }}
                        className="w-24 h-24 mx-auto bg-gold/10 border border-gold rounded-full flex items-center justify-center mb-8"
                    >
                        <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                        </svg>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <p className="text-gold text-xs tracking-[0.3em] uppercase font-body">Order Confirmed</p>
                        <h1 className="font-display text-3xl md:text-4xl mt-3">Thank You</h1>
                        <p className="mt-4 text-text-muted font-body text-lg leading-relaxed">
                            Your order has been confirmed and is being prepared with the utmost care.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-10 bg-card border border-border p-8"
                    >
                        <p className="text-text-muted text-[10px] font-body tracking-[0.3em] uppercase">Order Reference</p>
                        <p className="font-display text-2xl text-gold mt-2">{id}</p>
                        <div className="w-12 h-px bg-gold/30 mx-auto my-6" />
                        <div className="space-y-3 text-text-muted font-body text-sm">
                            <div className="flex items-center justify-center gap-2">
                                <svg className="w-4 h-4 text-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                Confirmation email sent shortly
                            </div>
                            <div className="flex items-center justify-center gap-2">
                                <svg className="w-4 h-4 text-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" />
                                </svg>
                                Shipped with signature luxury packaging
                            </div>
                            <div className="flex items-center justify-center gap-2">
                                <svg className="w-4 h-4 text-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                Certificate of authenticity included
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link
                            to="/orders"
                            className="px-8 py-3 border border-gold text-gold font-body text-sm tracking-caps uppercase hover:bg-gold hover:text-bg transition-all"
                        >
                            View Orders
                        </Link>
                        <Link
                            to="/"
                            className="px-8 py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-all"
                        >
                            Continue Shopping
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    )
}
